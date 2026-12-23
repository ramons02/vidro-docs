# Guia rápido de validação: HU-22 Usar o app offline na visita técnica

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API em `vidro-infra` (`docker compose up -d banco api`) e o app em build de produção (`npm run build` e `npm start` em `vidro-app`), pois o service worker só atua em produção, em HTTPS ou `localhost`.
2. Ter um administrador de teste, clientes fictícios, materiais, linhas e tipologias cadastrados.
3. Abrir o app no Chrome (celular ou emulação), entrar e deixar a base baixar; instalar o app ("Adicionar à tela inicial").

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Com o app instalado, desligar a rede, fechar e abrir o app | Abre na tela Início (CA-1) |
| 2 | Limpar os dados do navegador, desligar a rede e abrir | "Conecte-se para entrar pela primeira vez." |
| 3 | Sem rede, observar qualquer tela | Aviso "Sem conexão" visível, sem rolagem horizontal (CA-3) |
| 4 | Usar a calculadora | Mesmo resultado de quando há rede (CA-2) |
| 5 | Abrir Clientes | Lista e dados de leitura (CA-2) |
| 6 | Criar um rascunho de orçamento e salvar | Mostra "Sem número" e "Aguardando sincronização" (CA-2, CA-6) |
| 7 | Editar um rascunho existente | Marca "Aguardando sincronização" (CA-6) |
| 8 | Tentar entrar, abrir Usuários ou enviar proposta | "Esta ação precisa de conexão." e campos mantidos (CA-5) |
| 9 | Religar a rede | "Sincronizando...", depois "Tudo sincronizado."; o aviso some (CA-4) |
| 10 | Abrir o orçamento criado offline | Tem número oficial e não tem a marca (CA-4, CA-6) |
| 11 | Desligar a rede no meio da sincronização de vários itens | Itens restantes seguem na fila e saem depois, sem duplicar (CA-4) |
| 12 | Em dois aparelhos, editar o mesmo rascunho offline e sincronizar | Vale a última alteração; aviso nos dois; "Ver minha versão" no que perdeu |
| 13 | Enviar o rascunho em um aparelho e editar no outro offline | Edição rejeitada com aviso; cópia mantida |
| 14 | Sair com pendências | Pede confirmação antes de limpar |

## Conferir pela API

```text
curl -i http://localhost:8080/api/sincronizacao/base -H "Authorization: Bearer <token>"
```
Esperado: 200 sem usuários, hash ou token. Sem token: 401. Reenviar o mesmo lote em `POST /api/sincronizacao/operacoes`: mesma resposta, sem novo orçamento.

## Conferir segurança

- No DevTools, Application, Cache Storage: nenhuma resposta de `/api/auth`, usuários ou financeiro (SC-005).
- No IndexedDB: nenhum hash, senha ou token de renovação.
- Procurar nomes e telefones de clientes nos registros da API: não podem aparecer.
- Rodar `ControllersProtegidosTest`.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e build antes do pull request.
