# Contrato da API: troca de senha no primeiro acesso (HU-02)

Base: `/api/auth`. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. Todas as respostas desta rota enviam `Cache-Control: no-store`.

## POST /api/auth/trocar-senha (sessão restrita)

Autorização: cabeçalho `Authorization: Bearer <tokenAcesso>` com escopo `TROCA_SENHA`. `@PreAuthorize("hasRole('TROCA_SENHA')")` no método.

Request `TrocarSenhaRequest`:
```json
{ "senhaNova": "string", "confirmacao": "string" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 200 | "Senha alterada com sucesso." | `LoginDTO` (sessão completa, `senhaProvisoria = false`) |
| Regra violada | 400 | "Corrija os campos indicados." | `erros` por campo (abaixo) |
| Token ausente, inválido ou expirado | 401 | "Sessão expirada. Entre novamente." | nulo |
| Token de sessão completa (sem o escopo) | 403 | "Acesso negado." | nulo |
| Conta já sem senha provisória (corrida) | 422 | "Esta conta não está aguardando a troca de senha." | nulo |

Em caso de sucesso, `Set-Cookie: av_renovacao=...; HttpOnly; Secure; SameSite=Strict; Path=/api/auth` com o novo token de renovação; o anterior e as demais sessões da conta são revogados.

### Erros por campo (`erros`)

| Campo | Regra | Mensagem |
|---|---|---|
| `senhaNova` | menos de 8 caracteres | "A senha deve ter pelo menos 8 caracteres." |
| `senhaNova` | mais de 128 caracteres | "A senha deve ter no máximo 128 caracteres." |
| `senhaNova` | sem letra ou sem número | "A senha deve ter ao menos 1 letra e 1 número." |
| `senhaNova` | igual à provisória | "A nova senha deve ser diferente da senha provisória." |
| `confirmacao` | diferente da nova senha | "A confirmação deve ser igual à nova senha." |

Exemplo de 400:
```json
{ "sucesso": false, "mensagem": "Corrija os campos indicados.", "dados": null,
  "erros": [ { "campo": "senhaNova", "mensagem": "A senha deve ter ao menos 1 letra e 1 número." } ] }
```

## Alterações em rotas da HU-01

- `POST /api/auth/login`: conta com `senha_provisoria = true` e validade vencida responde 403 "Senha provisória vencida. Peça a um administrador para redefinir a senha." somente com a senha correta; com senha errada, 401 "E-mail ou senha inválidos.".
- `POST /api/auth/sair`: continua aceita pelo token de escopo `TROCA_SENHA` (usada por "Cancelar e sair").

## Regras de segurança

- O token de escopo `TROCA_SENHA` recebe só `ROLE_TROCA_SENHA`; as demais rotas, protegidas por `hasRole('ADMIN')`, respondem 403.
- Nenhuma resposta ou log inclui a senha nova, a provisória, o hash ou o token.
- Nenhum `GET` expõe a validade ou o estado da senha de outra conta.
- Sem rota pública de troca: sempre exige o token do login recém-feito.

## Códigos e exceções

400 `MethodArgumentNotValidException` ou `NegocioException` de validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
