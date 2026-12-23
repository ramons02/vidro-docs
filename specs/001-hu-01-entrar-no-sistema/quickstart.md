# Guia rápido de validação: HU-01 Entrar no sistema

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Iniciar a API com `ADMIN_INICIAL_SENHA` definida (valor fictício de teste): ela cria o administrador padrão `admin@artevidros.com` com senha provisória. Para o administrador de teste com senha definitiva, ajustar `senha_provisoria = false` no banco local e criar um segundo usuário com senha provisória. Na implantação real, os donos criam os seus logins pela tela de usuários (HU-04) e, depois que os donos criarem os seus logins, desativem o `admin@artevidros.com` na tela de usuários, porque o e-mail é previsível.
3. Subir o app: `npm run dev` em `vidro-app` (proxy de `/api` para a API).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir `/sistema`, entrar com e-mail e senha corretos | Abre o Início (CA-1) |
| 2 | Entrar com senha errada | "E-mail ou senha inválidos." (CA-2) |
| 3 | Entrar com e-mail inexistente | Mesma mensagem do passo 2 (CA-2) |
| 4 | Digitar `abc` no e-mail e tocar em Entrar | "Informe um e-mail válido." sem chamada de rede (CA-3) |
| 5 | Desativar o usuário e entrar com a senha correta | "Usuário desativado. Fale com um administrador." (CA-4) |
| 6 | Entrar com a conta de senha provisória | Vai para a troca de senha (CA-5) |
| 7 | Tocar em Mostrar e Ocultar | Alterna a exibição da senha (CA-6) |
| 8 | Menu da conta, Sair | Volta ao login; botão Voltar do navegador não reabre o sistema (CA-7) |
| 9 | Tocar em "Esqueci minha senha" e em "Voltar ao site" | Abrem a recuperação e o site (CA-8) |
| 10 | Errar a senha 5 vezes | Bloqueio com tempo restante (FR-009) |
| 11 | Desligar a rede e abrir o login | "Sem conexão. Conecte-se para entrar." (FR-015) |
| 12 | Logado, desligar a rede e usar a calculadora | Continua funcionando (FR-015) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"x@y.com\",\"senha\":\"errada\"}"
```
Esperado: 401 e `"mensagem": "E-mail ou senha inválidos."`. Repetir com e-mail inexistente e comparar: corpo e tempo de resposta equivalentes.

## Conferir segurança

- Procurar a senha, o e-mail e o token nos registros da API: não podem aparecer (SC-004).
- Chamar uma rota protegida sem token e com token de saída antiga: 401 (SC-005).
- Rodar `ControllersProtegidosTest`: todos os controladores protegidos.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
