# Modelo de dados: HU-04 Gerenciar usuários

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Esta HU não cria tabela nem migração: usa `usuarios` (`V1`, HU-01), `sessoes` (`V2`, HU-01) e a coluna `senha_provisoria_expira_em` (`V2_1`, HU-02). Nenhuma estrutura nova é necessária para gerenciar usuários.

## Campos usados de `usuarios`

| Coluna | Uso na HU-04 |
|---|---|
| `id` | identifica o usuário nas rotas |
| `nome` | `VARCHAR(120)`, obrigatório na criação |
| `email` | único e em minúsculas (restrições `uk_usuarios_email` e `ck_usuarios_email_minusculo`) |
| `senha_hash` | recebe o hash Argon2id da provisória; nunca devolvido |
| `senha_provisoria` | `true` na criação e na redefinição |
| `senha_provisoria_expira_em` | `now() + 7 dias` na criação e na redefinição |
| `perfil` | sempre `ADMIN` (`ck_usuarios_perfil`) |
| `tentativas_falhas`, `bloqueado_ate` | zerados na redefinição e na reativação |
| `ativo` | `false` = Desativado; usuário nunca é apagado |

## Entidades (`BaseModel`) e DTOs

| Classe | Campos |
|---|---|
| `UsuarioModel` | já definida (HU-01 e HU-02); sem campo novo |
| `UsuarioListaDTO` | `id`, `nome`, `email`, `perfil`, `situacao` (`ATIVO`, `DESATIVADO`, `AGUARDANDO_PRIMEIRO_ACESSO`), `provisoriaVencida`, `voce` |
| `UsuarioCriarRequest` | `nome`, `email`, `senhaProvisoria` (o campo `perfil`, se vier, é ignorado) |
| `SenhaProvisoriaDTO` | `senhaProvisoria` (só na resposta da redefinição) |

Nenhum DTO contém `senha_hash`, tentativas ou bloqueio.

## Regras de estado

- **Criar**: `ativo = true`, `perfil = 'ADMIN'`, `senha_hash` = Argon2id da provisória, `senha_provisoria = true`, `senha_provisoria_expira_em = now() + 7 dias`, `tentativas_falhas = 0`, `bloqueado_ate = NULL`.
- **Redefinir** (outro usuário): nova senha de 10 caracteres gerada; grava hash, `senha_provisoria = true`, validade `now() + 7 dias`, zera tentativas e bloqueio; `UPDATE sessoes SET revogada_em = now() WHERE usuario_id = ? AND revogada_em IS NULL`.
- **Desativar** (outro usuário): `ativo = false` e revogação das sessões; o filtro JWT recusa o token de acesso na próxima requisição.
- **Reativar**: `ativo = true`, zera `tentativas_falhas` e `bloqueado_ate`.
- **Situação**: `ativo = false` leva a Desativado; senão `senha_provisoria = true` leva a Aguardando 1º acesso; senão Ativo. `provisoriaVencida = senha_provisoria AND senha_provisoria_expira_em < now()`.
- **Voce**: `id` do token igual ao `id` da linha.
- **Ordem da lista**: o próprio usuário primeiro, depois por `data_hora_criacao`.

## Segurança dos dados

- A senha provisória nunca é gravada em claro, nem em log, nem em tabela; só viaja na resposta da redefinição e na entrada da criação.
- O e-mail é dado pessoal (LGPD): não vai para log.
- Restrição de e-mail único trata a corrida entre dois administradores.
