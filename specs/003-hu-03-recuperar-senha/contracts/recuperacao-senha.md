# Contrato da API: recuperação de senha (HU-03)

Base: `/api/auth`. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. As três rotas são públicas, ficam no `RecuperacaoSenhaController` e enviam `Cache-Control: no-store`.

## POST /api/auth/recuperar-senha (público)

Request `RecuperarSenhaRequest`:
```json
{ "email": "dono@exemplo.com.br" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| E-mail válido (existente, inexistente, desativado ou acima do limite) | 200 | "Se o e-mail estiver cadastrado, você receberá o link em instantes." | nulo |
| Corpo ou e-mail inválido | 400 | "Informe um e-mail válido." | `erros` com o campo `email` |

O e-mail é normalizado (`trim` e minúsculas). Para conta ativa e dentro do limite (3 por hora), cria o pedido, invalida os anteriores e envia o e-mail; esse processamento ocorre de forma assíncrona, depois de a resposta ser devolvida. O status, o corpo e o formato da resposta são os mesmos em todos os casos de 200.

### E-mail enviado

- Assunto: "Recuperação de senha - Arte Vidros".
- Corpo (texto e HTML simples): saudação com o nome, link `{APP_URL_PUBLICA}/sistema/redefinir-senha?token=<token>`, "O link vale por 30 minutos e só pode ser usado uma vez.", "Se você não pediu a recuperação, ignore esta mensagem; sua senha não muda."
- Sem emoji, sem a senha atual, sem dado além do nome.

## POST /api/auth/redefinir-senha/validar (público)

Request `TokenRequest`:
```json
{ "token": "string" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Link válido | 200 | "Link válido." | `{ "valido": true }` |
| Link usado, vencido, substituído ou inexistente | 410 | "Este link não é mais válido. Peça um novo link." | nulo |

Não devolve e-mail nem nome do usuário.

## POST /api/auth/redefinir-senha (público)

Request `RedefinirSenhaRequest`:
```json
{ "token": "string", "senhaNova": "string", "confirmacao": "string" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 200 | "Senha alterada com sucesso. Entre com a nova senha." | nulo |
| Regra violada | 400 | "Corrija os campos indicados." | `erros` por campo |
| Link usado, vencido, substituído ou inexistente | 410 | "Este link não é mais válido. Peça um novo link." | nulo |

Erros por campo (mesmas regras da HU-02, sem a regra de diferença da provisória):

| Campo | Regra | Mensagem |
|---|---|---|
| `senhaNova` | menos de 8 caracteres | "A senha deve ter pelo menos 8 caracteres." |
| `senhaNova` | mais de 128 caracteres | "A senha deve ter no máximo 128 caracteres." |
| `senhaNova` | sem letra ou sem número | "A senha deve ter ao menos 1 letra e 1 número." |
| `confirmacao` | diferente da nova senha | "A confirmação deve ser igual à nova senha." |

Efeitos do sucesso: senha atualizada, pedido marcado como usado, demais pedidos invalidados, sessões revogadas, bloqueio e provisória zerados. Não emite sessão nem cookie.

## Regras de segurança

- Rotas públicas somente estas três, incluídas em `PUBLICOS` do `ControllersProtegidosTest`.
- Nenhuma resposta ou log inclui o e-mail, o token, o link, a senha ou o hash; o e-mail do usuário não é devolvido em nenhuma rota.
- Todas as respostas enviam `Cache-Control: no-store`; a página do app usa `Referrer-Policy: no-referrer`.
- O token tem 256 bits; só o hash SHA-256 fica no banco; a comparação é por hash.
- O envio do e-mail é assíncrono para que o tempo de resposta não revele se a conta existe.

## Códigos e exceções

400 validação; 410 link inválido (`NegocioException` mapeada); 422 `NegocioException`; 429 não usado (o limite responde igual, sem erro). Todos tratados no `GlobalExceptionHandler`.
