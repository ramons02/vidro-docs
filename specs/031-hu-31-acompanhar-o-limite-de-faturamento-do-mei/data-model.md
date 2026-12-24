# Modelo de dados: HU-31

Versões indicativas: usar número maior que o da última migração aplicada.

## `V31_1__criar_limites_mei.sql`

```sql
CREATE TABLE limites_mei (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo             BOOLEAN       NOT NULL DEFAULT true,
    ano               INTEGER       NOT NULL,
    valor             NUMERIC(14,2) NOT NULL,
    CONSTRAINT uk_limites_mei_ano UNIQUE (ano),
    CONSTRAINT ck_limites_mei_valor CHECK (valor > 0)
);
INSERT INTO limites_mei (ano, valor) VALUES (2026, 81000.00), (2027, 110000.00), (2028, 140000.00);
```

## `V31_2__criar_vendas_externas.sql`

```sql
CREATE TABLE vendas_externas (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo             BOOLEAN       NOT NULL DEFAULT true,
    data_venda        DATE          NOT NULL,
    valor             NUMERIC(14,2) NOT NULL,
    descricao         VARCHAR(120)  NOT NULL,
    usuario_id        BIGINT        NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_vendas_externas_valor CHECK (valor > 0)
);
CREATE INDEX ix_vendas_externas_data ON vendas_externas (data_venda) WHERE ativo;
```

## `V33_1__parametros_mei_vigencia_e_abertura.sql` (decisões de 24/12/2026)

```sql
ALTER TABLE limites_mei ADD COLUMN vigencia_inicio DATE;
CREATE TABLE configuracao_mei (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo BOOLEAN NOT NULL DEFAULT true,
    unico BOOLEAN NOT NULL DEFAULT true,
    data_abertura DATE,
    CONSTRAINT uk_configuracao_mei_unico UNIQUE (unico),
    CONSTRAINT ck_configuracao_mei_unico CHECK (unico)
);
```

## Leitura

`FaturamentoDTO`: `ano`, `faturamento`, `limite` (efetivo), `limiteAnual`, `mesesProporcionais` (nulo com limite cheio), `percentual`, `restante`, `excedente`, `aviso` (`NENHUM`, `ATENCAO`, `ULTRAPASSADO`), `limiteHerdadoDe`, `vigenciaInicio`.

Faturamento: `SUM(valor)` de `lancamentos_financeiros` com `tipo = RECEITA`, `situacao = REALIZADO`, ativo e `data_lancamento` no ano, mais `vendas_externas` ativas com `data_venda` no ano.
