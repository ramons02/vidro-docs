# Modelo de dados: HU-03 Recuperar a senha

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

## Migração `V3_1__criar_recuperacoes_senha.sql`

```sql
CREATE TABLE recuperacoes_senha (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    usuario_id         BIGINT      NOT NULL REFERENCES usuarios (id),
    token_hash         CHAR(64)    NOT NULL,
    expira_em          TIMESTAMPTZ NOT NULL,
    usado_em           TIMESTAMPTZ,
    CONSTRAINT uk_recuperacoes_token UNIQUE (token_hash)
);
CREATE INDEX ix_recuperacoes_usuario ON recuperacoes_senha (usuario_id, data_hora_criacao DESC);
```

A chave estrangeira aponta para `usuarios` (V1, HU-01), de número menor. `token_hash` guarda o SHA-256 do token do link; o token em si nunca é gravado.

## Entidade (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `RecuperacaoSenhaModel` | `usuarioId`, `tokenHash`, `expiraEm`, `usadoEm` |

## Regras de estado

- Um pedido é **válido** quando `ativo = true`, `usado_em IS NULL` e `expira_em > now()`.
- Pedido novo (conta ativa): `UPDATE recuperacoes_senha SET ativo = false WHERE usuario_id = ? AND usado_em IS NULL`, depois insere o novo com `expira_em = now() + 30 min`.
- Limite: contar pedidos do `usuario_id` com `data_hora_criacao > now() - 1 hora`; com 3 ou mais, não cria pedido nem envia e-mail (resposta igual).
- Redefinição válida: transação única que (1) grava `senha_hash` novo em `usuarios`, `senha_provisoria = false`, `senha_provisoria_expira_em = NULL`, `tentativas_falhas = 0`, `bloqueado_ate = NULL`; (2) marca `usado_em = now()` e invalida os demais pedidos do usuário; (3) revoga todas as sessões (`sessoes.revogada_em = now()`).
- Conta desativada ou inexistente: nenhum registro é criado.
- Pedidos antigos (usados ou vencidos há mais de 7 dias) podem ser removidos por rotina de limpeza simples na própria consulta de pedido novo; não é requisito.

## Carga e dados

Sem carga inicial. Nenhum dado pessoal além do vínculo ao usuário: o e-mail vem de `usuarios` e não é copiado para esta tabela.
