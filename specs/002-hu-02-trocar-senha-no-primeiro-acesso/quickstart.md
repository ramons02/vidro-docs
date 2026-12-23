# Guia rápido de validação: HU-02 Trocar a senha no primeiro acesso

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Com o script de carga inicial, criar um administrador com senha provisória (`Provisoria123`, fictícia) e validade de 7 dias, e outro com a provisória vencida (data no passado).
3. Subir o app: `npm run dev` em `vidro-app` (proxy de `/api` para a API).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Entrar com a conta de senha provisória | Abre "Crie sua nova senha" e nenhuma outra tela (CA-1) |
| 2 | Tentar abrir `/sistema` direto pela barra de endereço | Volta para a tela de troca (FR-001) |
| 3 | Digitar `abc` na nova senha | "Salvar e entrar" desabilitado; regras pendentes (CA-2, CA-3) |
| 4 | Digitar `abcdefgh` (sem número) | Regra "Pelo menos 1 letra e 1 número" pendente; botão desabilitado (CA-2) |
| 5 | Digitar a própria provisória como nova senha | Regra "Diferente da senha provisória" pendente (CA-2) |
| 6 | Digitar confirmação diferente | Regra "Confirmação igual à nova senha" pendente (CA-2) |
| 7 | Tocar em Mostrar | Os dois campos exibem os caracteres; Ocultar esconde (CA-7) |
| 8 | Digitar `Nova12345` nos dois campos e tocar em "Salvar e entrar" | Abre o Início com "Senha alterada com sucesso" (CA-4) |
| 9 | Sair e tentar entrar com a provisória | "E-mail ou senha inválidos." (CA-5) |
| 10 | Com outra conta provisória, abrir a troca e tocar em "Cancelar e sair" | Volta ao login; entrar de novo com a provisória ainda leva à troca (CA-6) |
| 11 | Entrar com a conta de provisória vencida | "Senha provisória vencida. Peça a um administrador para redefinir a senha." (FR-008) |
| 12 | Desligar a rede e tocar em "Salvar e entrar" | "Sem conexão. Conecte-se para salvar a senha." e campos preservados (FR-011) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/auth/trocar-senha -H "Content-Type: application/json" -d "{\"senhaNova\":\"abc\",\"confirmacao\":\"abc\"}"
```
Esperado: 401 sem token. Com o token da sessão restrita: 400 com `erros` por campo. Com o token de sessão completa: 403.

## Conferir segurança

- Procurar a provisória e a nova senha nos registros da API: não podem aparecer (SC-004).
- Com o token restrito, chamar `GET /api/usuarios`: 403 (SC-005).
- Conferir o cabeçalho `Cache-Control: no-store` na resposta da troca.
- Após a troca, usar o token restrito antigo em `POST /api/auth/sair`: sessão revogada (FR-005).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
