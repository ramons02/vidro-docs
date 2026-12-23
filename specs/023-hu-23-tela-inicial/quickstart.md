# Guia rápido de validação: HU-23 Ver a tela Início

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API em `vidro-infra` (`docker compose up -d banco api`).
2. Ter um administrador de teste (nome "Paulo Exemplo") e dados fictícios: 5 orçamentos (1 Rascunho, 2 Enviados, 1 Aprovado neste mês, 1 Recusado), obras com saldo a receber e 3 compromissos futuros (hoje, amanhã e sexta).
3. Subir o app: `npm run dev` em `vidro-app` (ou build de produção para a conferência offline).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Entrar e ver o Início | "Olá, Paulo" e os quatro indicadores com rótulos corretos (CA-1) |
| 2 | Comparar os indicadores com os dados de teste | Aprovado no mês, 3 abertos, a receber e obras iguais à soma e contagem (SC-002) |
| 3 | Ver os atalhos e tocar em cada um | Orçamento, Calculadora, Cliente e Agenda abrem as telas certas (CA-2) |
| 4 | Ver os últimos orçamentos | 4 itens com número, cliente, descrição, status e valor, mais recentes primeiro (CA-3) |
| 5 | Tocar em um orçamento | Abre o orçamento (CA-3) |
| 6 | Ver as próximas medições e instalações | Até 3, em ordem, com tipo, cliente e "Hoje"/"Amanhã" (CA-4) |
| 7 | Abrir em 390 px | Uma coluna e navegação inferior (CA-5) |
| 8 | Abrir em 820 px | Duas colunas e menu lateral (CA-5) |
| 9 | Em 320 px | Sem rolagem horizontal; valores longos não cortam |
| 10 | Tocar em "+" no Início e em Clientes, Materiais e Financeiro | Abre novo orçamento em todas; não aparece na tela de novo orçamento (CA-6) |
| 11 | Banco sem dados | Indicadores "R$ 0,00" e "0"; "Nenhum orçamento ainda." e "Nenhum compromisso marcado." |
| 12 | Derrubar a API e abrir o Início | "Não foi possível carregar o resumo. Tente novamente." e botão "Tentar de novo" |
| 13 | Desligar a rede com o app instalado e abrir | Último resumo com "Atualizado em" e aviso "Sem conexão" (FR-012) |
| 14 | Offline, criar um rascunho e voltar ao Início | Rascunho no topo com "Aguardando sincronização"; atalho Agenda avisa que precisa de conexão |

## Conferir pela API

```text
curl -i http://localhost:8080/api/inicio -H "Authorization: Bearer <token>"
```
Esperado: 200 e `InicioDTO`. Sem token: 401. Com token de sessão restrita: 403.

## Conferir segurança

- Procurar nomes de clientes e valores nos registros da API: não podem aparecer (SC-007).
- Rodar `ControllersProtegidosTest`: `InicioController` protegido.
- Sair e conferir que o armazém `resumoInicio` foi esvaziado.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e build antes do pull request.
