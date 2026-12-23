# Modelo de dados: HU-18 Guia do instalador e do cliente

Banco PostgreSQL, `JdbcTemplate`, Flyway. Padrão das tabelas como na HU-01. Chaves estrangeiras apenas para `orcamentos` (HU-11) e `usuarios` (HU-01).

## Migração `V18_1__criar_guia_etapas.sql`

```sql
CREATE TABLE guia_etapas (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    orcamento_id       BIGINT       NOT NULL REFERENCES orcamentos (id),
    lista              VARCHAR(10)  NOT NULL,
    ordem              SMALLINT     NOT NULL,
    descricao          VARCHAR(200) NOT NULL,
    concluida          BOOLEAN      NOT NULL DEFAULT false,
    concluida_em       TIMESTAMPTZ,
    CONSTRAINT uk_guia_etapas UNIQUE (orcamento_id, lista, ordem),
    CONSTRAINT ck_guia_etapas_lista CHECK (lista IN ('INSTALADOR','CLIENTE')),
    CONSTRAINT ck_guia_etapas_conclusao CHECK ((concluida AND concluida_em IS NOT NULL) OR (NOT concluida AND concluida_em IS NULL))
);
CREATE INDEX ix_guia_etapas_orcamento ON guia_etapas (orcamento_id);
```

## Migração `V18_2__criar_entregas_obra.sql`

```sql
CREATE TABLE entregas_obra (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    orcamento_id       BIGINT      NOT NULL REFERENCES orcamentos (id),
    assinatura_png     BYTEA       NOT NULL,
    assinado_em        TIMESTAMPTZ NOT NULL DEFAULT now(),
    usuario_id         BIGINT      NOT NULL REFERENCES usuarios (id),
    CONSTRAINT uk_entregas_obra_orcamento UNIQUE (orcamento_id),
    CONSTRAINT ck_entregas_obra_tamanho CHECK (octet_length(assinatura_png) BETWEEN 1 AND 204800)
);
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `GuiaEtapaModel` | `orcamentoId`, `lista` (enum `ListaGuia`: `INSTALADOR`, `CLIENTE`), `ordem`, `descricao`, `concluida`, `concluidaEm` |
| `EntregaObraModel` | `orcamentoId`, `assinaturaPng` (byte[]), `assinadoEm`, `usuarioId` |

## Modelos de etapas (código, não banco)

`ModeloGuia` define os textos de FR-004 e FR-005 em três listas: `INSTALADOR_ESQUADRIA` (7), `INSTALADOR_VIDRO` (4) e `CLIENTE` (5).

## Regras de estado

- Só orçamento `APROVADO` tem guia.
- `concluida = true` exige `concluida_em`; desmarcar zera os dois.
- Existindo `entregas_obra` do orçamento, nenhuma etapa pode ser alterada (409).
- A assinatura só é aceita se todas as etapas (12 ou 9) estiverem concluídas.
- `entregas_obra` é lida pela HU-19 para a situação "Concluída" da obra e pela HU-23 para "obras em andamento".
