# Modelo de dados: HU-20 Agenda de medições e instalações

Banco PostgreSQL, `JdbcTemplate`, Flyway. Padrão das tabelas como na HU-01. Chaves estrangeiras apenas para `clientes` (HU-05), `orcamentos` (HU-11) e `usuarios` (HU-01), todas de HUs de número menor.

## Migração `V20_1__criar_agendamentos.sql`

```sql
CREATE TABLE agendamentos (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    tipo               VARCHAR(10)  NOT NULL,
    cliente_id         BIGINT       NOT NULL REFERENCES clientes (id),
    orcamento_id       BIGINT       REFERENCES orcamentos (id),
    data               DATE         NOT NULL,
    hora               TIME         NOT NULL,
    endereco           VARCHAR(200) NOT NULL,
    observacao         VARCHAR(200),
    situacao           VARCHAR(10)  NOT NULL DEFAULT 'AGENDADO',
    cancelado_em       TIMESTAMPTZ,
    usuario_id         BIGINT       NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_agend_tipo      CHECK (tipo IN ('MEDICAO','INSTALACAO')),
    CONSTRAINT ck_agend_situacao  CHECK (situacao IN ('AGENDADO','CANCELADO')),
    CONSTRAINT ck_agend_cancelado CHECK ((situacao = 'CANCELADO') = (cancelado_em IS NOT NULL)),
    CONSTRAINT ck_agend_endereco  CHECK (length(btrim(endereco)) > 0)
);
CREATE INDEX ix_agend_data_hora ON agendamentos (data, hora, id) WHERE ativo;
CREATE INDEX ix_agend_orcamento ON agendamentos (orcamento_id) WHERE ativo AND orcamento_id IS NOT NULL;
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `AgendamentoModel` | `tipo` (enum `TipoAgendamento`), `clienteId`, `orcamentoId`, `data` (`LocalDate`), `hora` (`LocalTime`), `endereco`, `observacao`, `situacao` (enum `SituacaoAgendamento`), `canceladoEm`, `usuarioId` |

## Regras de estado

- `AGENDADO` pode ser editado e cancelado; `CANCELADO` é final (sem edição e sem reativação).
- `orcamento_id` nulo ou de orçamento do mesmo `cliente_id`; para `INSTALACAO`, orçamento `APROVADO`.
- Data anterior a hoje só é aceita se a data não mudou em relação ao registro existente.
- Listagem padrão: `situacao = 'AGENDADO'`, `ativo`, `data >= hoje`, ordem `(data, hora, id)`.
- "Próximos" (Início): `AGENDADO` com `(data, hora) >= agora`, limite configurável (padrão 3).
- Cliente ou orçamento desativado não altera o compromisso.

## Dados lidos de outras HUs

- `clientes`: `nome`, `endereco`, `cidade`, `ativo` (HU-05).
- `orcamentos`: `numero`, `cliente_id`, `status` (HU-11 e HU-15).
