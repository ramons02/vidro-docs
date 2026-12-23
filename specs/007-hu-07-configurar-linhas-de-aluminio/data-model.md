# Modelo de dados: HU-07 Configurar linhas de alumínio

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`). Esta migração não tem chave estrangeira.

## Migração `V7_1__criar_linhas_aluminio.sql`

```sql
CREATE TABLE linhas_aluminio (
    id                      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao       TIMESTAMPTZ  NOT NULL DEFAULT now(),
    data_hora_atualizacao   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo                   BOOLEAN      NOT NULL DEFAULT true,
    nome                    VARCHAR(80)  NOT NULL,
    preco_metro             NUMERIC(7,2) NOT NULL,
    trespasse_cm            NUMERIC(4,1) NOT NULL,
    desconto_altura_cm      NUMERIC(4,1) NOT NULL,
    CONSTRAINT ck_linhas_nome_preenchido CHECK (length(btrim(nome)) > 0),
    CONSTRAINT ck_linhas_preco CHECK (preco_metro > 0),
    CONSTRAINT ck_linhas_trespasse CHECK (trespasse_cm >= 0 AND trespasse_cm <= 99.9),
    CONSTRAINT ck_linhas_desconto CHECK (desconto_altura_cm >= 0 AND desconto_altura_cm <= 99.9)
);
CREATE UNIQUE INDEX uk_linhas_aluminio_nome ON linhas_aluminio (lower(nome));
```

`NUMERIC(7,2)` limita o preço a 99.999,99. Não há carga de dados: os valores reais vêm da tela (FR-010).

## Entidade (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `LinhaAluminioModel` | `nome` (String), `precoMetro` (BigDecimal), `trespasseCm` (BigDecimal), `descontoAlturaCm` (BigDecimal), `dataHoraAtualizacao` (OffsetDateTime) |

## Regras de estado

- Cadastro: `ativo = true`, `data_hora_atualizacao = now()`.
- Edição: atualiza os quatro campos e `data_hora_atualizacao`; não cria versão (D5).
- Inativar e reativar: troca `ativo`; não altera os valores.
- Nunca há `DELETE` (FR-008).
- Escala: preço com no máximo 2 casas e medidas com no máximo 1; a validação rejeita escala maior antes de gravar.

## Uso por outras HU (referências futuras)

- A HU-09 grava `linha_aluminio_id` na tabela de tipologias (FK criada na migração `V8_1`, de número maior, apontando para esta tabela).
- A HU-12 grava a cópia dos parâmetros no item do orçamento no envio; não há FK obrigatória para a linha no cálculo de orçamentos fechados.
