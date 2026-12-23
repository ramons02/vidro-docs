# Modelo de dados: HU-25 Controlar o estoque

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

Dependências de schema: `materiais` (HU-06, `V6_*`), `fornecedores` (HU-21, usada só em leitura) e `usuarios` (HU-01, `V1`). Nenhuma chave estrangeira aponta para tabela de HU de número maior.

## Migração `V25_1__criar_estoque_itens.sql`

```sql
CREATE TABLE estoque_itens (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo              BOOLEAN       NOT NULL DEFAULT true,
    material_id        BIGINT        NOT NULL REFERENCES materiais (id),
    quantidade         NUMERIC(14,3) NOT NULL DEFAULT 0,
    quantidade_minima  NUMERIC(14,3) NOT NULL DEFAULT 0,
    CONSTRAINT uk_estoque_itens_material UNIQUE (material_id),
    CONSTRAINT ck_estoque_itens_quantidade CHECK (quantidade >= 0),
    CONSTRAINT ck_estoque_itens_minima CHECK (quantidade_minima >= 0)
);
```

## Migração `V25_2__criar_estoque_movimentos.sql`

```sql
CREATE TABLE estoque_movimentos (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo              BOOLEAN       NOT NULL DEFAULT true,
    estoque_item_id    BIGINT        NOT NULL REFERENCES estoque_itens (id),
    tipo               VARCHAR(10)   NOT NULL,
    quantidade         NUMERIC(14,3) NOT NULL,
    saldo_apos         NUMERIC(14,3) NOT NULL,
    data_movimento     DATE          NOT NULL,
    observacao         VARCHAR(200),
    usuario_id         BIGINT        NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_estoque_mov_tipo CHECK (tipo IN ('ENTRADA', 'SAIDA')),
    CONSTRAINT ck_estoque_mov_quantidade CHECK (quantidade > 0),
    CONSTRAINT ck_estoque_mov_saldo CHECK (saldo_apos >= 0)
);
CREATE INDEX ix_estoque_mov_item ON estoque_movimentos (estoque_item_id, data_movimento DESC, id DESC);
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `EstoqueItemModel` | `materialId`, `quantidade` (`BigDecimal`), `quantidadeMinima` (`BigDecimal`) |
| `EstoqueMovimentoModel` | `estoqueItemId`, `tipo` (enum `ENTRADA`, `SAIDA`), `quantidade`, `saldoApos`, `dataMovimento` (`LocalDate`), `observacao`, `usuarioId` |

Campos de leitura (não são colunas de `estoque_itens`): `nome`, `unidade`, `fornecedorNome`, `materialAtivo` (junção com `materiais` e `fornecedores`) e `baixo` (calculado).

## Regras de estado

- Entrada: `quantidade = quantidade + q`. Saída: `quantidade = quantidade - q` somente se `quantidade >= q` (instrução única, ver D4 da pesquisa).
- `saldo_apos` grava a quantidade resultante do próprio `UPDATE ... RETURNING`.
- `baixo = quantidade_minima > 0 AND quantidade <= quantidade_minima`.
- Item inativo (`ativo = false`) sai da lista e do aviso; seus movimentos permanecem. Reativar devolve o item com o saldo.
- Movimentos nunca são atualizados nem apagados.
- Consistência: `quantidade = soma(entradas) - soma(saídas)` por item (SC-004).
- Unidade vem de `materiais.unidade`: `m²` até 3 casas decimais; `un`, `kit` e `barra` só inteiros (validação na camada de serviço, não no banco).

## Carga inicial

Nenhuma. Os itens são adicionados pela tela; os do protótipo (perfis, vidro, roldana, fecho, silicone) são só exemplos.
