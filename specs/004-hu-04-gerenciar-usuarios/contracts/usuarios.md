# Contrato da API: usuários (HU-04)

Base: `/api/usuarios`. Controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. Todas as respostas enviam `Cache-Control: no-store`. Sem token: 401; token de escopo `TROCA_SENHA`: 403.

## GET /api/usuarios

200 com a lista `UsuarioListaDTO[]`, o próprio usuário primeiro:
```json
{ "sucesso": true, "mensagem": "Usuários listados.", "dados": [
  { "id": 1, "nome": "Dono Um", "email": "dono1@exemplo.com.br", "perfil": "ADMIN",
    "situacao": "ATIVO", "provisoriaVencida": false, "voce": true },
  { "id": 2, "nome": "Dona Dois", "email": "dona2@exemplo.com.br", "perfil": "ADMIN",
    "situacao": "AGUARDANDO_PRIMEIRO_ACESSO", "provisoriaVencida": false, "voce": false }
], "erros": [] }
```

## POST /api/usuarios

Request `UsuarioCriarRequest`:
```json
{ "nome": "Dona Dois", "email": "dona2@exemplo.com.br", "senhaProvisoria": "Provisoria123" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 201 | "Administrador Dona Dois criado." | `UsuarioListaDTO` (sem senha) |
| Nome vazio | 400 | "Informe o nome." | `erros` com o campo `nome` |
| Nome com mais de 120 caracteres | 400 | "O nome deve ter no máximo 120 caracteres." | `erros` |
| E-mail inválido | 400 | "Informe um e-mail válido." | `erros` |
| Senha provisória com menos de 8 ou mais de 128 caracteres | 400 | "A senha provisória deve ter pelo menos 8 caracteres." ou "A senha provisória deve ter no máximo 128 caracteres." | `erros` |
| E-mail já existe | 422 | "Já existe um usuário com esse e-mail." | `erros` |

O e-mail é normalizado (`trim` e minúsculas). O perfil é sempre `ADMIN`; campo `perfil` enviado é ignorado. A resposta NÃO repete a senha.

## POST /api/usuarios/{id}/redefinir-senha

Sem corpo.

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 200 | "Nova senha provisória gerada para Dona Dois." | `{ "senhaProvisoria": "Ab3dEf7hJk" }` (única vez) |
| Usuário é o próprio | 422 | "Para trocar a sua própria senha, use Esqueci minha senha no login." | nulo |
| Usuário não existe | 404 | "Usuário não encontrado." | nulo |

Efeitos: senha provisória nova com validade de 7 dias, sessões revogadas, tentativas e bloqueio zerados.

## POST /api/usuarios/{id}/desativar

Sem corpo.

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 200 | "Usuário desativado." | `UsuarioListaDTO` |
| Usuário é o próprio | 422 | "Você não pode desativar a si mesmo." | nulo |
| Usuário não existe | 404 | "Usuário não encontrado." | nulo |

Efeitos: `ativo = false`, sessões revogadas; o token de acesso do usuário passa a receber 401. Idempotente para quem já está desativado.

## POST /api/usuarios/{id}/reativar

Sem corpo. 200 "Usuário reativado." com `UsuarioListaDTO`; 404 "Usuário não encontrado.". Zera tentativas e bloqueio. Idempotente.

## Rotas herdadas do controlador genérico

- `GET /api/usuarios/{id}`: 200 com `UsuarioListaDTO` (nunca o hash); 404 se não existe.
- Rota herdada de alteração de situação (`toggle-status`): passa pela mesma regra de "não desativar a si mesmo" (422) e pelas mesmas revogações.
- Qualquer rota de exclusão herdada: 405, nenhum usuário é apagado.
- `PUT` e `PATCH` de edição: fora do escopo, respondem 405.

## Regras de segurança

- Classe com `@PreAuthorize("hasRole('ADMIN')")`; `PerfilHerdadoConfig` cobre as rotas herdadas; `ControllersProtegidosTest` confere.
- Nenhuma resposta ou log inclui hash, senha (exceto a da redefinição, uma vez), token ou detalhe de pilha; e-mail não vai para log.
- Filtro JWT consulta `ativo` e `senha_provisoria` a cada requisição: conta desativada, ou conta com provisória usando token de sessão completa, recebe 401.
- Cabeçalho `Authorization: Bearer <tokenAcesso>`.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 405 método não permitido; 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
