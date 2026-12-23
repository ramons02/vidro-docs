# Contrato da API: autenticação (HU-01)

Base: `/api/auth`. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso.

## POST /api/auth/login (público)

Request `LoginRequest`:
```json
{ "email": "dono@exemplo.com.br", "senha": "string", "manterConectado": false }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 200 | "Login realizado." | `LoginDTO` |
| Corpo ou e-mail inválido | 400 | "Informe um e-mail válido." | `erros` com o campo |
| E-mail inexistente ou senha errada | 401 | "E-mail ou senha inválidos." | nulo |
| Usuário desativado (senha correta) | 403 | "Usuário desativado. Fale com um administrador." | nulo |
| Conta bloqueada | 429 | "Muitas tentativas. Tente novamente em N minutos." | `{ "bloqueadoAte": "..." }` |

`LoginDTO`:
```json
{
  "tokenAcesso": "jwt",
  "expiraEm": "2026-12-23T10:15:00-03:00",
  "senhaProvisoria": false,
  "usuario": { "id": 1, "nome": "Nome", "email": "dono@exemplo.com.br", "perfil": "ADMIN" }
}
```

O token de renovação NÃO vai no corpo: é enviado em `Set-Cookie: av_renovacao=...; HttpOnly; Secure; SameSite=Strict; Path=/api/auth; Max-Age=...`.
Quando `senhaProvisoria` é verdadeiro, o `tokenAcesso` tem a claim `escopo = TROCA_SENHA`.

## POST /api/auth/renovar (público, exige o cookie)

Sem corpo. Sucesso 200 com `LoginDTO` novo e novo cookie (token girado). Cookie ausente, expirado ou revogado: 401 "Sessão expirada. Entre novamente." e cookie apagado. Usuário desativado: 403 igual ao login.

## POST /api/auth/sair (autenticado)

Sem corpo. Revoga a sessão do cookie e apaga o cookie. 200 "Sessão encerrada." É idempotente.

## GET /api/auth/eu (autenticado)

200 com `UsuarioDTO` do token. 401 se o token é inválido ou expirou.

## Regras de segurança

- `@PreAuthorize("hasRole('ADMIN')")` em todo controlador, exceto `login` e `renovar`.
- Token com `escopo = TROCA_SENHA` só acessa `/api/auth/sair` e o endpoint de troca da HU-02; qualquer outra rota responde 403.
- Nenhuma resposta de erro inclui senha, hash, token ou detalhe de pilha.
- Cabeçalho `Authorization: Bearer <tokenAcesso>` nas rotas autenticadas.

## Códigos e exceções

401 `AuthenticationException`; 403 `AccessDeniedException`; 422 `NegocioException`; 429 bloqueio. Todos tratados no `GlobalExceptionHandler`.
