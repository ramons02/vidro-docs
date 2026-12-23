# Modelo de dados: HU-11 Montar orçamento com itens de vidro

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Colunas padrão herdadas do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

Dependências de schema (tabelas de HUs de número menor): `clientes` (HU-05) e `materiais` (HU-06). Conferido com as specs 005 e 006: `clientes.id` e `materiais.id` são `BIGINT`; `materiais` tem `categoria` (`VIDRO`), `unidade` (`M2`), `preco NUMERIC(12,2)` e `ativo`. A FK de `orcamentos` para `clientes` nasce aqui, pois a HU-05 não a cria (número maior para o lado do orçamento).

## Migração `V11_1__criar_orcamentos.sql`

```sql
CREATE SEQUENCE orcamento_numero_seq START 1;

CREATE TABLE orcamentos (
    id                     BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao      TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo                  BOOLEAN      NOT NULL DEFAULT true,
    id_local               UUID         NOT NULL,
    numero                 INTEGER      NOT NULL DEFAULT nextval('orcamento_numero_seq'),
    cliente_id             BIGINT       NOT NULL REFERENCES clientes (id),
    descricao              VARCHAR(200) NOT NULL,
    status                 VARCHAR(10)  NOT NULL DEFAULT 'RASCUNHO',
    percentual_instalacao  NUMERIC(5,2) NOT NULL DEFAULT 15.00,
    validade_dias          INTEGER      NOT NULL DEFAULT 15,
    area_total_m2          NUMERIC(14,4) NOT NULL DEFAULT 0,
    valor_itens            NUMERIC(14,2) NOT NULL DEFAULT 0,
    valor_instalacao       NUMERIC(14,2) NOT NULL DEFAULT 0,
    valor_total            NUMERIC(14,2) NOT NULL DEFAULT 0,
    versao                 INTEGER      NOT NULL DEFAULT 1,
    atualizado_em          TIMESTAMPTZ  NOT NULL DEFAULT now(),
    congelado_em           TIMESTAMPTZ,
    CONSTRAINT uk_orcamentos_numero   UNIQUE (numero),
    CONSTRAINT uk_orcamentos_id_local UNIQUE (id_local),
    CONSTRAINT ck_orcamentos_status   CHECK (status IN ('RASCUNHO','ENVIADO','APROVADO','RECUSADO')),
    CONSTRAINT ck_orcamentos_perc     CHECK (percentual_instalacao >= 0 AND percentual_instalacao <= 100),
    CONSTRAINT ck_orcamentos_validade CHECK (validade_dias BETWEEN 1 AND 90),
    CONSTRAINT ck_orcamentos_congelado CHECK (status = 'RASCUNHO' OR congelado_em IS NOT NULL)
);
CREATE INDEX ix_orcamentos_cliente ON orcamentos (cliente_id);
CREATE INDEX ix_orcamentos_status  ON orcamentos (status);
```

## Migração `V11_2__criar_orcamento_itens.sql`

```sql
CREATE TABLE orcamento_itens (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    orcamento_id       BIGINT       NOT NULL REFERENCES orcamentos (id),
    posicao            SMALLINT     NOT NULL,
    tipo               VARCHAR(10)  NOT NULL DEFAULT 'VIDRO',
    material_id        BIGINT       NOT NULL REFERENCES materiais (id),
    vidro_nome         VARCHAR(120) NOT NULL,
    vidro_preco_m2     NUMERIC(12,2) NOT NULL,
    largura_cm         NUMERIC(7,1) NOT NULL,
    altura_cm          NUMERIC(7,1) NOT NULL,
    quantidade         INTEGER      NOT NULL,
    area_m2            NUMERIC(14,4) NOT NULL,
    valor_vidro        NUMERIC(14,2) NOT NULL,
    valor_item         NUMERIC(14,2) NOT NULL,
    CONSTRAINT ck_itens_tipo  CHECK (tipo IN ('VIDRO','ESQUADRIA')),
    CONSTRAINT ck_itens_medidas CHECK (largura_cm > 0 AND largura_cm <= 1000 AND altura_cm > 0 AND altura_cm <= 1000),
    CONSTRAINT ck_itens_qtd   CHECK (quantidade BETWEEN 1 AND 999)
);
CREATE INDEX ix_itens_orcamento ON orcamento_itens (orcamento_id) WHERE ativo;
```

Para item de vidro, `valor_item = valor_vidro`. A HU-12 acrescenta o perfil em tabela própria e soma em `valor_item`.

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `OrcamentoModel` | `idLocal`, `numero`, `clienteId`, `descricao`, `status` (enum), `percentualInstalacao`, `validadeDias`, `areaTotalM2`, `valorItens`, `valorInstalacao`, `valorTotal`, `versao`, `atualizadoEm`, `congeladoEm` |
| `OrcamentoItemModel` | `orcamentoId`, `posicao`, `tipo` (enum), `materialId`, `vidroNome`, `vidroPrecoM2`, `larguraCm`, `alturaCm`, `quantidade`, `areaM2`, `valorVidro`, `valorItem` |

Todos os campos monetários e medidas são `BigDecimal`.

## Regras de estado

- Novo orçamento: `status = RASCUNHO`, `versao = 1`, `numero` pela sequência, `congelado_em` nulo.
- Salvar rascunho: valida, recalcula os itens com preço vigente (grava `vidro_nome` e `vidro_preco_m2`), recalcula totais, `versao + 1`, `atualizado_em = now()`.
- Item removido: `ativo = false`; um orçamento ativo sempre tem ao menos 1 item ativo.
- Fora de `RASCUNHO`: nenhuma gravação nos itens nem nos campos de valor; as transições de status são das HUs 13 e 15.
- O orçamento não é excluído; o campo `ativo` existe pela convenção do core, sem tela de exclusão nesta HU.

## Armazenamento local (app)

Registro `OrcamentoLocal` em IndexedDB: `idLocal`, `idServidor?`, `versao?`, dados editáveis, `sincronizado` (booleano) e `ultimaAlteracao`. Sem tokens e sem senha. Estrutura de fila pertence à HU-22.
