# Guia rápido de validação: HU-19 Controlar o financeiro por obra

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco, API e app como na HU-01.
2. Carga de teste (dados fictícios): obras Aprovadas #0144 (Ana Paula Lima, R$ 3.150,00), #0147 (Construtora Alfa, R$ 12.400,00) e #0145 (Padaria Central, R$ 2.300,00). Lançamentos realizados no período: #0147 receita 12.400,00 e despesas 7.100,00; #0145 receita 2.300,00 e despesas 2.450,00; outras receitas e despesas para fechar receitas 38.450,00 e despesas 21.900,00.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Financeiro com o período do ano atual | Receitas R$ 38.450,00, despesas R$ 21.900,00, lucro R$ 16.550,00, margem 43,0% (CA-1) |
| 2 | Trocar para "Mês anterior" | Valores recalculados (FR-001) |
| 3 | Olhar o gráfico | 6 barras, do mês atual e 5 anteriores, mês sem receita com zero (CA-2) |
| 4 | Lançar receita de R$ 925,00 em #0144 e despesa de R$ 310,50 | Totais e lucro da obra mudam na hora (CA-3) |
| 5 | Tentar salvar valor 0, valor com 3 casas e data futura | Mensagens de erro; nada salvo (FR-004) |
| 6 | Ver "Lucro por obra" | #0147 +5.300,00; #0145 -150,00 em vermelho (CA-4) |
| 7 | Em #0144 sem receita, tocar em "Gerar parcelas" (50%, vencimentos informados) | Duas previstas de R$ 1.575,00 (FR-008) |
| 8 | Em "Saldo pendente das obras" | #0144 com saldo R$ 3.150,00 e próximo vencimento (CA-5) |
| 9 | Tocar em "Receber" na entrada com a data de hoje | Saldo passa a R$ 1.575,00; receita realizada sobe (FR-008) |
| 10 | Editar o valor de um lançamento e excluir outro com confirmação | Totais recalculados (CA-6) |
| 11 | Criar uma receita prevista com vencimento anterior a hoje | Aparece em "Saldo pendente das obras" como vencida, em destaque (FR-007) |
| 12 | Desligar a rede e salvar um lançamento | Aviso de falta de conexão; digitado mantido (FR-011) |
| 13 | Concluir a entrega de #0144 (HU-18) e lançar uma despesa | Situação "Concluída"; lançamento aceito (FR-010) |

## Conferir pela API

```text
curl -i "http://localhost:8080/api/financeiro/resumo?de=2026-01-01&ate=2026-12-31" -H "Authorization: Bearer <token de teste>"
```
Esperado: 200, `lucro` `"16550.00"`, `margemPercentual` `"43.0"`, 6 itens em `receitaMensal`; soma do `lucro` de `lucroPorObra` igual ao `lucro` total (SC-004). Sem token: 401.

## Conferir segurança e cálculo

- Rodar `ControllersProtegidosTest` e o teste de ausência de `double` e `float`.
- Procurar nome de cliente nos registros da API: não pode aparecer.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; a checagem de tipos (`tsc` sem emissão de arquivos) e o build antes do pull request.
