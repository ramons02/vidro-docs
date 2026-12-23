# Guia rápido de validação: HU-03 Recuperar a senha

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco, a API e uma caixa de e-mail de teste (Mailpit) em `vidro-infra`, com `SMTP_HOST` apontando para ela e `APP_URL_PUBLICA=http://localhost:3000` no `.env` local, fora do git.
2. Criar um administrador ativo (`dono.teste@exemplo.com.br`), um desativado e um com a senha bloqueada por tentativas.
3. Subir o app: `npm run dev` em `vidro-app` (proxy de `/api` para a API).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | No login, tocar em "Esqueci minha senha" | Abre "Recuperar senha" com o campo de e-mail (CA-1) |
| 2 | Digitar `abc` e tocar em "Enviar link" | "Informe um e-mail válido." sem chamada de rede (CA-2) |
| 3 | Pedir o link com o e-mail do usuário ativo | "Se o e-mail estiver cadastrado, você receberá o link em instantes." e e-mail na caixa de teste (CA-3, CA-4) |
| 4 | Pedir com e-mail inexistente e com o desativado | Mesma mensagem; nenhum e-mail novo (CA-3) |
| 5 | Abrir o link do e-mail | Tela de nova senha com as quatro regras (menos a da provisória) em tempo real (CA-4) |
| 6 | Definir `Nova12345` nos dois campos | Volta ao login com "Senha alterada com sucesso. Entre com a nova senha."; entrar com ela funciona (CA-4) |
| 7 | Abrir o mesmo link de novo | "Este link não é mais válido. Peça um novo link." (CA-5) |
| 8 | Pedir dois links seguidos e abrir o primeiro | Link recusado; só o último vale (FR-005) |
| 9 | Abrir um link depois de 30 minutos (ajustar o relógio do teste) | Recusado (CA-5) |
| 10 | Tocar em "Voltar para o login" | Volta ao login (CA-6) |
| 11 | Pedir 4 links seguidos para a mesma conta | O 4º responde igual e não envia e-mail (FR-009) |
| 12 | Desligar a rede e pedir o link | "Sem conexão. Conecte-se para recuperar a senha." e e-mail preservado (FR-011) |
| 13 | Com a conta bloqueada, recuperar a senha | Depois da troca, entrar funciona sem esperar o bloqueio (FR-007) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/auth/recuperar-senha -H "Content-Type: application/json" -d "{\"email\":\"naoexiste@exemplo.com.br\"}"
```
Esperado: 200 e a mensagem padrão. Repetir com e-mail existente e comparar: status, corpo e tempo equivalentes (SC-002).

## Conferir segurança

- Procurar o e-mail, o link, o token e a senha nos registros da API: não podem aparecer (SC-004).
- Após a redefinição, usar o token de acesso e o cookie antigos: 401 (SC-005).
- Conferir `Cache-Control: no-store` nas três rotas.
- Rodar `ControllersProtegidosTest`: `RecuperacaoSenhaController` só aparece em `PUBLICOS`.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
