# Modelo de dados: HU-15 Acompanhar os orçamentos

Banco PostgreSQL, `JdbcTemplate`, Flyway. Colunas padrão do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

Dependências de schema (HUs de número menor): `orcamentos` (HU-11, com colunas de envio da HU-13), `clientes` (HU-05, coluna `nome_busca`) e `usuarios` (HU-01). Nenhuma FK para tabela de HU maior.

## Migração `V15_1__acrescentar_decisao_ao_orcamento.sql`

```sql
ALTER TABLE orcamentos
    ADD COLUMN decidido_em  TIMESTAMPTZ,
    ADD COLUMN decidido_por BIGINT REFERENCES usuarios (id),
    ADD CONSTRAINT ck_orcamentos_decisao CHECK (
        (status IN ('APROVADO', 'RECUSADO')) = (decidido_em IS NOT NULL AND decidido_por IS NOT NULL)
    );

CREATE INDEX ix_orcamentos_decidido_em ON orcamentos (decidido_em) WHERE decidido_em IS NOT NULL;
```

Os índices por `status` e `cliente_id` e a unicidade de `numero` já vêm da HU-11.

## Consulta da lista (referência)

```sql
SELECT o.id, o.id_local, o.numero, o.descricao, o.status, o.valor_total,
       o.enviado_em, o.decidido_em, o.atualizado_em,
       c.nome AS cliente_nome,
       EXISTS (SELECT 1 FROM assinaturas_proposta a WHERE a.orcamento_id = o.id) AS assinado
  FROM orcamentos o
  JOIN clientes c ON c.id = o.cliente_id
 WHERE o.ativo
   AND (:status IS NULL OR o.status = :status)
   AND (:busca IS NULL OR c.nome_busca LIKE :padrao ESCAPE '\' OR o.numero = :numero)
 ORDER BY o.numero DESC
 LIMIT :tamanho OFFSET :deslocamento;
```

A tabela `assinaturas_proposta` pertence à HU-14 (número menor que 15), portanto a consulta é permitida. Parâmetros sempre ligados (sem concatenar texto), com escape de `%` e `_` no termo.

## Entidades (`BaseModel`)

| Classe | Campos |
|---|---|
| `OrcamentoModel` (acrescenta) | `decididoEm`, `decididoPor` |
| `OrcamentoResumoDTO` | `id`, `idLocal`, `numero`, `numeroFormatado`, `clienteNome`, `descricao`, `valorTotal`, `status`, `enviadoEm`, `decididoEm`, `assinado`, `atualizadoEm` |

## Regras de estado

- `ENVIADO` para `APROVADO` ou `RECUSADO`: grava `decidido_em = now()` e `decidido_por` do usuário da sessão, `versao + 1`, em transação.
- Mesma decisão repetida: sem alteração (idempotente).
- Decisão oposta, ou a partir de Rascunho: 409.
- Recusar com assinatura gravada: 409.
- Nenhuma transição a partir de `APROVADO` ou `RECUSADO`.
- Rotas genéricas de inativação e exclusão não existem para orçamento; o campo `ativo` permanece `true`.

## Armazenamento local (app)

A lista guarda em IndexedDB o último resumo carregado (`OrcamentoResumo`) e usa os rascunhos locais da HU-11. Sem dados de login e sem tokens.
