# Modelo de dados: HU-19 Financeiro por obra

Banco PostgreSQL, `JdbcTemplate`, Flyway. Padrão das tabelas como na HU-01. Chaves estrangeiras apenas para `orcamentos` (HU-11), `usuarios` (HU-01); a leitura de `entregas_obra` (HU-18) é por consulta, sem chave.

## Migração `V19_1__criar_lancamentos_financeiros.sql`

```sql
CREATE TABLE lancamentos_financeiros (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo              BOOLEAN       NOT NULL DEFAULT true,
    orcamento_id       BIGINT        NOT NULL REFERENCES orcamentos (id),
    tipo               VARCHAR(10)   NOT NULL,
    situacao           VARCHAR(10)   NOT NULL,
    data_lancamento    DATE,
    vencimento         DATE,
    valor              NUMERIC(14,2) NOT NULL,
    descricao          VARCHAR(120),
    usuario_id         BIGINT        NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_lanc_tipo      CHECK (tipo IN ('RECEITA','DESPESA')),
    CONSTRAINT ck_lanc_situacao  CHECK (situacao IN ('PREVISTO','REALIZADO')),
    CONSTRAINT ck_lanc_valor     CHECK (valor > 0),
    CONSTRAINT ck_lanc_previsto  CHECK (situacao <> 'PREVISTO' OR (tipo = 'RECEITA' AND vencimento IS NOT NULL AND data_lancamento IS NULL)),
    CONSTRAINT ck_lanc_realizado CHECK (situacao <> 'REALIZADO' OR data_lancamento IS NOT NULL)
);
CREATE INDEX ix_lanc_orcamento ON lancamentos_financeiros (orcamento_id) WHERE ativo;
CREATE INDEX ix_lanc_data ON lancamentos_financeiros (data_lancamento) WHERE ativo AND situacao = 'REALIZADO';
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `LancamentoFinanceiroModel` | `orcamentoId`, `tipo` (enum `TipoLancamento`), `situacao` (enum `SituacaoLancamento`), `dataLancamento`, `vencimento`, `valor` (`BigDecimal`), `descricao`, `usuarioId` |

## Objetos calculados (sem tabela)

- `ResumoFinanceiro`: `receitas`, `despesas`, `lucro`, `margemPercentual` (nula se receitas zero), `receitaMensal` (6 itens), `lucroPorObra`, `saldoPendente`.
- `LucroObra`: `orcamentoId`, `numero`, `cliente`, `descricao`, `receita`, `custo`, `lucro`, `prejuizo`.
- `SaldoObra`: `orcamentoId`, `numero`, `cliente`, `descricao`, `valorObra`, `recebido`, `saldo`, `proximoVencimento`, `vencido`.
- `Obra`: `orcamentoId`, `numero`, `cliente`, `descricao`, `valorTotal`, `situacao` (`EM_ANDAMENTO` ou `CONCLUIDA`).

Fonte: `orcamentos` (número, cliente, descrição, status, `valor_total`) e `entregas_obra` (HU-18) para a situação.

## Regras de estado

- Lançamento só em orçamento `APROVADO`.
- `PREVISTO`: apenas receita, com `vencimento` e sem `data_lancamento`. `REALIZADO`: com `data_lancamento` (não futura, validada na API).
- "Receber": `PREVISTO` passa a `REALIZADO`, grava `data_lancamento` e mantém o `vencimento` original.
- Exclusão lógica: `ativo = false`; lançamentos inativos não entram em nenhuma soma.
- Gerar parcelas só se a obra não tem receita ativa (prevista ou realizada).
- Margem: lucro / receitas x 100, escala 1, `HALF_UP`; receitas zero resulta em nula.
