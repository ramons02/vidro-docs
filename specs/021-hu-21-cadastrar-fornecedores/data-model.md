# Modelo de dados: HU-21 Cadastrar fornecedores

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão herdado do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

## Migração `V21_1__criar_fornecedores.sql`

```sql
CREATE TABLE fornecedores (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    nome               VARCHAR(120) NOT NULL,
    telefone           VARCHAR(11),
    whatsapp           VARCHAR(11),
    descricao          VARCHAR(200),
    prazo_medio_dias   INTEGER      NOT NULL DEFAULT 0,
    CONSTRAINT ck_fornecedores_prazo CHECK (prazo_medio_dias BETWEEN 0 AND 365),
    CONSTRAINT ck_fornecedores_contato CHECK (telefone IS NOT NULL OR whatsapp IS NOT NULL),
    CONSTRAINT ck_fornecedores_telefone CHECK (telefone IS NULL OR telefone ~ '^[0-9]{10,11}$'),
    CONSTRAINT ck_fornecedores_whatsapp CHECK (whatsapp IS NULL OR whatsapp ~ '^[0-9]{10,11}$')
);
CREATE UNIQUE INDEX uk_fornecedores_nome_ativo ON fornecedores (lower(btrim(nome))) WHERE ativo;

CREATE TABLE fornecedor_categorias (
    fornecedor_id BIGINT      NOT NULL REFERENCES fornecedores (id),
    categoria     VARCHAR(20) NOT NULL,
    PRIMARY KEY (fornecedor_id, categoria),
    CONSTRAINT ck_fornecedor_categoria CHECK (categoria IN ('VIDRO','ALUMINIO','FERRAGEM','ACESSORIO'))
);
```

## Migração `V21_2__vincular_fornecedor_aos_materiais.sql`

A tabela `materiais` nasce na HU-06 e `envios_tempera` na HU-16 (números menores). Como `fornecedores` nasce aqui (HU maior), as chaves estrangeiras entram nesta migração:

```sql
ALTER TABLE materiais ADD COLUMN fornecedor_id BIGINT REFERENCES fornecedores (id);
CREATE INDEX ix_materiais_fornecedor ON materiais (fornecedor_id) WHERE fornecedor_id IS NOT NULL;

ALTER TABLE envios_tempera
    ADD CONSTRAINT fk_envios_tempera_fornecedor FOREIGN KEY (fornecedor_id) REFERENCES fornecedores (id);
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `FornecedorModel` | `nome`, `telefone`, `whatsapp`, `descricao`, `prazoMedioDias`, `categorias` (conjunto do enum `CategoriaFornecedor`) |
| `MaterialModel` (HU-06, estendido) | `fornecedorId` |

`CategoriaFornecedor`: `VIDRO`, `ALUMINIO`, `FERRAGEM`, `ACESSORIO` (rótulos "Vidro", "Alumínio", "Ferragem", "Acessório").

## Regras de estado

- Em uso: `EXISTS (SELECT 1 FROM materiais m WHERE m.fornecedor_id = f.id AND m.ativo) OR EXISTS (SELECT 1 FROM envios_tempera e WHERE e.fornecedor_id = f.id)`. A HU-26 somará seu uso em `FornecedorUsoService`, se houver.
- Remover sem uso ou inativar: `ativo = false`; reativar: `ativo = true` (o índice único impede reativar se já existe outro ativo com o mesmo nome).
- Vínculos de material com fornecedor inativo permanecem; só novos vínculos exigem fornecedor ativo.
- Telefone e WhatsApp gravados só com dígitos; a formatação é da interface.
