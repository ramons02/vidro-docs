# Guia rápido de validação: HU-04 Gerenciar usuários

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Criar dois administradores ativos de teste (`dono1@exemplo.com.br` e `dona2@exemplo.com.br`, senhas fictícias): entrar com o administrador padrão da carga inicial (`admin@artevidros.com`, `ADMIN_INICIAL_SENHA` fictícia), criar os dois pela tela e ajustar `senha_provisoria = false` no banco local.
3. Subir o app: `npm run dev` em `vidro-app` (proxy de `/api` para a API).

## Conferir pela interface (320, 390 e 820 px)

Entrar como `dono1@exemplo.com.br` e abrir Mais, Usuários.

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir a tela Usuários | Lista com nome, e-mail, perfil Administrador, situação e "(você)" no próprio usuário, que vem primeiro (CA-1) |
| 2 | Tocar em "+ Novo administrador" e deixar o nome vazio | "Informe o nome." e nada é criado (CA-3) |
| 3 | Informar e-mail `abc` | "Informe um e-mail válido." (CA-3) |
| 4 | Informar e-mail já existente | "Já existe um usuário com esse e-mail." (CA-3) |
| 5 | Informar senha provisória `abc123` | "A senha provisória deve ter pelo menos 8 caracteres." (CA-3) |
| 6 | Tocar em "Gerar" | Preenche 10 caracteres, com letra e número (CA-4) |
| 7 | Preencher nome e e-mail novos e tocar em "Criar" | Usuário aparece como Aguardando 1º acesso; a senha provisória é mostrada uma vez com o aviso da troca (CA-2, CA-5) |
| 8 | Tocar em "Entendi" e recarregar a tela | A senha não aparece mais em lugar nenhum (CA-5, SC-004) |
| 9 | Entrar com o novo usuário e a provisória | Vai à troca de senha (HU-02) |
| 10 | Em "Redefinir senha" de outro usuário | Nova provisória mostrada uma vez; ele volta a Aguardando 1º acesso (CA-6) |
| 11 | Em "Desativar" de outro usuário, com ele logado em outro aparelho | Situação Desativado; a próxima ação dele no outro aparelho falha e ele volta ao login (CA-7, SC-005) |
| 12 | Em "Reativar" | Ele volta a entrar (CA-7) |
| 13 | Olhar as ações da própria linha | Não existe "Desativar" nem "Redefinir senha" (CA-8, SC-002) |
| 14 | Desligar a rede e abrir a tela | "Sem conexão. A gestão de usuários exige conexão." sem dados antigos (FR-014) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/usuarios/1/desativar -H "Authorization: Bearer <token de dono1>"
```
Esperado, sendo 1 o id do próprio usuário: 422 "Você não pode desativar a si mesmo.". Com o id de outro usuário: 200. Sem token: 401. Com `DELETE /api/usuarios/2`: 405.

## Conferir segurança

- Procurar senha provisória, senha e e-mail nos registros da API: não podem aparecer (SC-004).
- Conferir que nenhuma resposta traz `senha_hash` e que todas têm `Cache-Control: no-store`.
- Desativar um usuário logado e repetir uma chamada com o token antigo: 401 (SC-005).
- Rodar `ControllersProtegidosTest`: `UsuarioController` protegido, sem rota pública.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.

## Passo final de implantação

Depois que os donos criarem os seus logins, desativar o `admin@artevidros.com` na tela de usuários, porque o e-mail é previsível. A HU-04 já permite desativar qualquer usuário que não seja o próprio, então a desativação deve ser feita por um dos donos já logado com o login pessoal.
