# Guia rápido de validação: HU-15 Acompanhar os orçamentos

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API (`docker compose up -d banco api` em `vidro-infra`) e o app (`npm run dev` em `vidro-app`).
2. Criar orçamentos fictícios: #0001 Rascunho (Maria Fernandes), #0002 Enviado (Construtora Alfa), #0003 Enviado e assinado (João Batista), #0004 Aprovado (Ana Paula Lima) e #0005 Recusado (Padaria Central).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Orçamentos | Lista do #0005 ao #0001 com número, cliente, descrição, valor e status em texto e cor (CA-1, FR-001, FR-013) |
| 2 | Tocar no filtro Enviado | Só #0002 e #0003 (CA-2, FR-002) |
| 3 | Buscar "maria", depois "María" | Encontra #0001 nos dois casos (CA-3, SC-006) |
| 4 | Buscar "2", "0002" e "#0002" | Encontra #0002 nos três (FR-003) |
| 5 | Buscar algo inexistente | "Nenhum orçamento encontrado." (FR-012) |
| 6 | Tocar no #0001 Rascunho | Abre o editor (CA-4, FR-004) |
| 7 | Tocar no #0002 Enviado | Abre a proposta com Reenviar, Assinar, Aprovar e Recusar (CA-4) |
| 8 | No #0002, tocar em Aprovar e Cancelar na confirmação | Nada muda (FR-005) |
| 9 | No #0002, tocar em Aprovar e Confirmar | Status Aprovado com a data de hoje (CA-5, FR-005, SC-005) |
| 10 | No #0003 assinado, tocar em Recusar | "Orçamento assinado não pode ser recusado." (FR-009) |
| 11 | Tocar no #0004 Aprovado | Relatório com as abas Proposta, Projeto para têmpera, Plano de corte e Guia instalador/cliente (CA-6, FR-007) |
| 12 | Tocar no #0005 Recusado | Proposta somente para leitura (FR-004, FR-006) |
| 13 | Desligar a rede, abrir Orçamentos, filtrar e buscar | Funciona com os dados guardados; Aprovar mostra "Aprovar ou recusar exige conexão." (FR-008) |
| 14 | Criar um rascunho offline | Aparece no topo com "Sem número" e "Aguardando sincronização" (FR-016) |
| 15 | Conferir 320, 390 e 820 px e desktop | Sem rolagem horizontal (SC-003) |

## Conferir pela API

```text
curl -i "http://localhost:8080/api/orcamentos?status=ENVIADO&busca=maria&pagina=0&tamanho=20" -H "Authorization: Bearer TOKEN"
curl -i -X POST http://localhost:8080/api/orcamentos/ID/aprovar -H "Authorization: Bearer TOKEN"
```
Esperado: 200 com `itens`, `pagina`, `tamanho` e `total`; aprovar duas vezes devolve 200 nas duas sem alterar a data. `POST /recusar` em um Aprovado devolve 409. `PATCH` em `toggle-status` de orçamento devolve 404 ou 405 (FR-010).

## Testes automatizados

`mvn test` em `vidro-api` (matriz de estados, busca com acentos e rotas herdadas bloqueadas); `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
