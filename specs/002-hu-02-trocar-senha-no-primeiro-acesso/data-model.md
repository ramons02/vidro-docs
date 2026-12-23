# Modelo de dados: HU-02 Trocar a senha no primeiro acesso

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Esta HU não cria tabela: altera `usuarios` (criada na HU-01, `V1`).

## Migração `V2_1__senha_provisoria_validade.sql`

```sql
ALTER TABLE usuarios
    ADD COLUMN senha_provisoria_expira_em TIMESTAMPTZ;

ALTER TABLE usuarios
    ADD CONSTRAINT ck_usuarios_validade_provisoria
    CHECK (senha_provisoria OR senha_provisoria_expira_em IS NULL);
```

A restrição garante que conta sem senha provisória não tenha data de validade. Conta com provisória e data `NULL` não vence (carga legada).

## Entidade (`BaseModel`)

| Classe | Campo novo |
|---|---|
| `UsuarioModel` | `senhaProvisoriaExpiraEm` (`OffsetDateTime`, anulável) |

`SessaoModel` não muda.

## Regras de estado

- Troca válida: `senha_hash` = hash Argon2id da nova senha; `senha_provisoria = false`; `senha_provisoria_expira_em = NULL`; `tentativas_falhas = 0`; `bloqueado_ate = NULL`.
- Na mesma transação: `UPDATE sessoes SET revogada_em = now() WHERE usuario_id = ? AND revogada_em IS NULL`, e emissão de uma sessão nova.
- Login com `senha_provisoria = true` e `senha_provisoria_expira_em < now()`: recusado (403) somente com a senha correta; com senha errada continua 401 genérico e conta como falha.
- Cancelar e sair: só revoga a sessão do cookie (rota `sair` da HU-01); `senha_hash`, `senha_provisoria` e a validade não mudam.
- A senha provisória e a nova senha nunca são gravadas em claro, nem em tabela de auditoria, nem em log.

## Política da senha (`SenhaPolitica`)

| Regra | Valor |
|---|---|
| Tamanho | 8 a 128 caracteres |
| Composição | ao menos 1 letra e 1 número |
| Diferença | diferente da senha atual (provisória) |
| Confirmação | igual à nova senha (validada na rota de troca) |
