# Modelo de dados: HU-30

Os números de versão são indicativos: usar um número maior que o da última migração aplicada (research.md, D7).

## `V30_1__acrescentar_dados_fiscais_ao_cliente.sql`

```sql
ALTER TABLE clientes
    ADD COLUMN documento VARCHAR(14),
    ADD COLUMN numero    VARCHAR(10),
    ADD COLUMN bairro    VARCHAR(80),
    ADD COLUMN uf        CHAR(2),
    ADD COLUMN cep       CHAR(8),
    ADD CONSTRAINT ck_clientes_documento CHECK (documento IS NULL OR documento ~ '^([0-9]{11}|[0-9A-Z]{12}[0-9]{2})$'),
    ADD CONSTRAINT ck_clientes_cep CHECK (cep IS NULL OR cep ~ '^[0-9]{8}$');
```

## `V30_2__criar_dados_vidracaria.sql`

```sql
CREATE TABLE dados_vidracaria (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo             BOOLEAN      NOT NULL DEFAULT true,
    unico             BOOLEAN      NOT NULL DEFAULT true,
    nome              VARCHAR(120) NOT NULL,
    cnpj              CHAR(14)     NOT NULL,
    logradouro        VARCHAR(200) NOT NULL,
    numero            VARCHAR(10)  NOT NULL,
    bairro            VARCHAR(80)  NOT NULL,
    cidade            VARCHAR(80)  NOT NULL,
    uf                CHAR(2)      NOT NULL,
    cep               CHAR(8)      NOT NULL,
    telefone          VARCHAR(11)  NOT NULL,
    email             VARCHAR(254),
    atualizado_em     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uk_dados_vidracaria_unico UNIQUE (unico),
    CONSTRAINT ck_dados_vidracaria_unico CHECK (unico)
);
```

Sem carga inicial: dados reais nunca entram no repositório.

## `V30_3__acrescentar_dados_fiscais_ao_orcamento.sql`

```sql
ALTER TABLE orcamentos
    ADD COLUMN desconto        NUMERIC(14,2) NOT NULL DEFAULT 0,
    ADD COLUMN forma_pagamento VARCHAR(20),
    ADD COLUMN data_conclusao  DATE,
    ADD CONSTRAINT ck_orcamentos_desconto CHECK (desconto >= 0 AND desconto <= valor_itens + valor_instalacao),
    ADD CONSTRAINT ck_orcamentos_pagamento CHECK (forma_pagamento IS NULL OR forma_pagamento IN
        ('PIX','DINHEIRO','CARTAO_DEBITO','CARTAO_CREDITO','BOLETO','TRANSFERENCIA')),
    ADD CONSTRAINT ck_orcamentos_conclusao CHECK (data_conclusao IS NULL OR status = 'APROVADO');
```

## Entidades

| Classe | Campos acrescentados |
|---|---|
| `ClienteModel` | `documento`, `numero`, `bairro`, `uf`, `cep` |
| `DadosVidracariaModel` (nova, `BaseModel`) | colunas acima |
| `OrcamentoModel` | `desconto` (`BigDecimal`), `formaPagamento` (enum `FormaPagamento`), `dataConclusao` (`LocalDate`) |
