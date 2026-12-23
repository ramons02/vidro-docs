# Guia rápido de validação: HU-05 Cadastrar clientes

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Criar um administrador ativo e cadastrar 5 clientes fictícios, incluindo "João Batista" (com acento no nome) e dois com a mesma cidade.
3. Subir o app: `npm run dev` em `vidro-app` (proxy de `/api` para a API). Entrar ao menos uma vez para formar a base local.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Clientes | Lista em ordem alfabética com nome, telefone formatado e cidade, e campo de busca (CA-1) |
| 2 | Buscar `joao` | Aparece "João Batista" (sem acento e sem caixa) (CA-2) |
| 3 | Buscar `9877` (parte do telefone) | Aparecem só os clientes que combinam (CA-2) |
| 4 | Buscar `zzz` | "Nenhum cliente encontrado." |
| 5 | Tocar em "+ Novo cliente", salvar só com o nome | Cliente criado e visível na lista; ícone do WhatsApp desabilitado com "Sem telefone" (CA-3, FR-005) |
| 6 | Cadastrar com telefone `(31) 9 8822-1010`, e-mail `ABC@Exemplo.com.br` | Salva; telefone exibido `(31) 98822-1010`; e-mail em minúsculas (FR-004) |
| 7 | Cadastrar com telefone `123` ou e-mail `abc` | Mensagens de erro e nada é criado (FR-004) |
| 8 | Tocar no ícone do WhatsApp de um cliente com telefone | Abre `https://wa.me/55...` em nova aba (CA-4) |
| 9 | Abrir um cliente | Dados e histórico; "Nenhum orçamento ou obra ainda." se vazio (CA-5) |
| 10 | Tocar em "Remover" em cliente sem vínculo | Removido definitivamente (FR-009) |
| 11 | Com um cliente que tem orçamento (HU-11), tocar em "Remover" | Recusado com a oferta de "Desativar" (CA-6) |
| 12 | Desativar e ligar "Mostrar desativados" | Some da lista padrão; aparece com a opção; "Reativar" o devolve (FR-008) |
| 13 | Desligar a rede, abrir Clientes e buscar | Lista e busca funcionam com a base local (CA-1, CA-2) |
| 14 | Sem rede, cadastrar um cliente novo | Aparece na hora com "Aguardando sincronização" (CA-3, FR-011) |
| 15 | Sem rede, tentar editar ou remover | "Sem conexão. Conecte-se para alterar este cliente." (FR-011) |
| 16 | Religar a rede | O cliente é enviado, a marca some e há um único cadastro (SC-005) |
| 17 | Sair do sistema e inspecionar o armazenamento do navegador | Base local de clientes apagada (FR-013) |

## Conferir pela API

```text
curl -i "http://localhost:8080/api/clientes?busca=joao" -H "Authorization: Bearer <token>"
```
Esperado: 200 com o cliente. Repetir `POST /api/clientes` com o mesmo `idLocal`: 201 na primeira vez, 200 "Cliente já cadastrado." nas seguintes, sem duplicar.

## Conferir segurança

- Procurar nomes, telefones, e-mails e endereços de clientes nos registros da API: não podem aparecer (SC-004).
- Chamar `/api/clientes` sem token: 401; com token de troca de senha: 403.
- Conferir `Cache-Control: no-store` e que o service worker não guarda `/api/clientes`.
- Rodar `ControllersProtegidosTest`: `ClienteController` protegido.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
