# Modelo de dados: HU-27 Gerar contratos e recibos

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

Dependências de schema: `usuarios` (HU-01, `V1`) e `orcamentos` (HU-11, `V11_*`). Nenhuma chave estrangeira aponta para tabela de HU de número maior. Dados de cliente e do orçamento são lidos por interface de consulta, não por chave estrangeira própria.

## Migração `V27_1__criar_modelos_contrato.sql`

```sql
CREATE TABLE modelos_contrato (
    id                    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo                 BOOLEAN      NOT NULL DEFAULT true,
    versao                INTEGER      NOT NULL,
    titulo                VARCHAR(120) NOT NULL,
    texto                 TEXT         NOT NULL,
    entrada_percentual    NUMERIC(5,2) NOT NULL DEFAULT 50,
    prazo_dias_uteis      INTEGER      NOT NULL DEFAULT 15,
    garantia_meses        INTEGER      NOT NULL DEFAULT 12,
    exemplo               BOOLEAN      NOT NULL DEFAULT false,
    usuario_id            BIGINT REFERENCES usuarios (id),
    CONSTRAINT uk_modelos_contrato_versao UNIQUE (versao),
    CONSTRAINT ck_modelos_texto CHECK (char_length(texto) BETWEEN 1 AND 20000),
    CONSTRAINT ck_modelos_entrada CHECK (entrada_percentual BETWEEN 0 AND 100),
    CONSTRAINT ck_modelos_prazo CHECK (prazo_dias_uteis BETWEEN 1 AND 365),
    CONSTRAINT ck_modelos_garantia CHECK (garantia_meses BETWEEN 0 AND 120)
);
CREATE UNIQUE INDEX ux_modelos_contrato_vigente ON modelos_contrato ((true)) WHERE ativo;

INSERT INTO modelos_contrato (versao, titulo, texto, exemplo) VALUES (
  1, 'Contrato de prestação de serviços',
  '1. Objeto: {{objeto}}.' || E'\n' ||
  '2. Valor: {{valor}}, sendo {{entrada_percentual}}% de entrada ({{entrada}}) e o restante ({{restante}}) na entrega.' || E'\n' ||
  '3. Prazo: {{prazo_dias_uteis}} dias úteis após a medição final.' || E'\n' ||
  '4. Garantia: {{garantia_meses}} meses contra defeitos de instalação.',
  true);
```

O registro inicial é exemplo (`exemplo = true`) e não traz dado jurídico algum além das quatro cláusulas do protótipo.

## Migração `V27_2__criar_contratos.sql`

```sql
CREATE TABLE contratos (
    id                       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao        TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo                    BOOLEAN       NOT NULL DEFAULT true,
    orcamento_id             BIGINT        NOT NULL REFERENCES orcamentos (id),
    modelo_id                BIGINT        NOT NULL REFERENCES modelos_contrato (id),
    numero_orcamento         VARCHAR(20)   NOT NULL,
    contratante_nome         VARCHAR(200)  NOT NULL,
    contratante_complemento  VARCHAR(300),
    titulo                   VARCHAR(120)  NOT NULL,
    texto                    TEXT          NOT NULL,
    valor_total              NUMERIC(14,2) NOT NULL,
    entrada_percentual       NUMERIC(5,2)  NOT NULL,
    valor_entrada            NUMERIC(14,2) NOT NULL,
    prazo_dias_uteis         INTEGER       NOT NULL,
    garantia_meses           INTEGER       NOT NULL,
    emitido_em               DATE          NOT NULL DEFAULT current_date,
    usuario_id               BIGINT        NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_contratos_valor CHECK (valor_total >= 0 AND valor_entrada >= 0 AND valor_entrada <= valor_total),
    CONSTRAINT ck_contratos_entrada CHECK (entrada_percentual BETWEEN 0 AND 100)
);
CREATE UNIQUE INDEX ux_contratos_orcamento_vigente ON contratos (orcamento_id) WHERE ativo;
```

## Migração `V27_3__criar_recibos.sql`

```sql
CREATE SEQUENCE recibos_numero_seq START 1;

CREATE TABLE recibos (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo              BOOLEAN       NOT NULL DEFAULT true,
    numero             INTEGER       NOT NULL DEFAULT nextval('recibos_numero_seq'),
    orcamento_id       BIGINT        NOT NULL REFERENCES orcamentos (id),
    numero_orcamento   VARCHAR(20)   NOT NULL,
    cliente_nome       VARCHAR(200)  NOT NULL,
    valor              NUMERIC(14,2) NOT NULL,
    referencia         VARCHAR(200)  NOT NULL,
    data_recebimento   DATE          NOT NULL,
    usuario_id         BIGINT        NOT NULL REFERENCES usuarios (id),
    CONSTRAINT uk_recibos_numero UNIQUE (numero),
    CONSTRAINT ck_recibos_valor CHECK (valor > 0)
);
CREATE INDEX ix_recibos_orcamento ON recibos (orcamento_id) WHERE ativo;
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `ModeloContratoModel` | `versao`, `titulo`, `texto`, `entradaPercentual`, `prazoDiasUteis`, `garantiaMeses`, `exemplo`, `usuarioId` |
| `ContratoModel` | `orcamentoId`, `modeloId`, `numeroOrcamento`, `contratanteNome`, `contratanteComplemento`, `titulo`, `texto`, `valorTotal`, `entradaPercentual`, `valorEntrada`, `prazoDiasUteis`, `garantiaMeses`, `emitidoEm`, `usuarioId` |
| `ReciboModel` | `numero`, `orcamentoId`, `numeroOrcamento`, `clienteNome`, `valor`, `referencia`, `dataRecebimento`, `usuarioId` |

Valores monetários e percentuais são `BigDecimal`. O telefone do cliente NÃO é gravado em nenhuma tabela desta HU.

## Regras de estado

- Modelo: salvar uma edição insere `versao = máxima + 1`, `exemplo = false`, e inativa a versão anterior na mesma transação. Existe sempre exatamente uma versão vigente.
- Contrato: `texto` é o resultado da substituição dos campos no momento da geração. Gerar de novo inativa o contrato vigente do orçamento e insere outro. `valor_entrada = valor_total * entrada_percentual / 100` (`HALF_UP`, 2 casas); restante = `valor_total - valor_entrada`.
- Recibo: `soma(valor)` dos recibos ativos do orçamento mais o novo valor não pode passar do `valor_total` do orçamento; a verificação e a inserção ocorrem na mesma transação, após `pg_advisory_xact_lock(orcamento_id)`. Cancelar = `ativo = false`; `numero` não é reaproveitado.
- Orçamento deve estar Aprovado para gerar contrato e recibo (verificado no serviço pela consulta de orçamento).

## Carga inicial

Apenas o modelo de contrato de exemplo, na migração `V27_1`.
