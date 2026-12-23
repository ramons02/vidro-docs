# Contrato da API: financeiro por obra (HU-19)

Bases: `/api/financeiro` e `/api/lancamentos`. Todo controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas em `ApiResponse`. Valores monetários como texto decimal com ponto (`"1850.50"`), nunca `float`; datas `AAAA-MM-DD`.

## GET /api/financeiro/resumo?de=2026-01-01&ate=2026-12-31

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Resumo financeiro calculado." |
| `de` depois de `ate` ou datas inválidas | 400 | "Período inválido." |

`dados` (`ResumoFinanceiroDTO`), caso de referência:
```json
{
  "periodo": { "de": "2026-01-01", "ate": "2026-12-31" },
  "receitas": "38450.00",
  "despesas": "21900.00",
  "lucro": "16550.00",
  "margemPercentual": "43.0",
  "receitaMensal": [
    { "mes": "2026-07", "receita": "4000.00" }, { "mes": "2026-08", "receita": "5500.00" },
    { "mes": "2026-09", "receita": "4800.00" }, { "mes": "2026-10", "receita": "7000.00" },
    { "mes": "2026-11", "receita": "6200.00" }, { "mes": "2026-12", "receita": "9000.00" }
  ],
  "lucroPorObra": [
    { "orcamentoId": 147, "numero": "#0147", "cliente": "Construtora Alfa", "descricao": "Sacada",
      "receita": "12400.00", "custo": "7100.00", "lucro": "5300.00", "prejuizo": false },
    { "orcamentoId": 145, "numero": "#0145", "cliente": "Padaria Central", "descricao": "Porta de vidro temperado",
      "receita": "2300.00", "custo": "2450.00", "lucro": "-150.00", "prejuizo": true }
  ],
  "saldoPendente": [
    { "orcamentoId": 144, "numero": "#0144", "cliente": "Ana Paula Lima", "descricao": "Janela 4 folhas",
      "valorObra": "3150.00", "recebido": "1575.00", "saldo": "1575.00",
      "proximoVencimento": "2027-01-05", "vencido": false }
  ]
}
```
(As listas `lucroPorObra` e `saldoPendente` estão abreviadas no exemplo; o período é o ano atual.) `receitaMensal` sempre tem 6 itens (mês atual e 5 anteriores, em ordem cronológica), independentemente do período. `margemPercentual` é `null` quando as receitas são zero.

## GET /api/financeiro/obras

Obras (orçamentos Aprovados) para escolher no lançamento: `[{ "orcamentoId", "numero", "cliente", "descricao", "valorTotal", "situacao": "EM_ANDAMENTO" | "CONCLUIDA" }]`.

## GET /api/financeiro/obras/{orcamentoId}

Obra, totais (`receita`, `custo`, `lucro`, `recebido`, `saldo`) e lista de lançamentos ativos ordenados por data. 404 "Obra não encontrada." se o orçamento não existe ou não está Aprovado.

## POST /api/lancamentos

Request `LancamentoRequest`:
```json
{ "orcamentoId": 144, "tipo": "RECEITA", "situacao": "REALIZADO", "dataLancamento": "2026-12-23",
  "vencimento": null, "valor": "925.00", "descricao": "Entrada" }
```

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Lançamento salvo." |
| Valor menor ou igual a zero, acima do limite ou com mais de 2 casas | 400 | "Informe um valor válido, com até 2 casas decimais." |
| Obra ausente | 400 | "Informe a obra." |
| Data realizada futura | 422 | "A data não pode ser futura. Use uma parcela prevista." |
| Previsto sem vencimento ou despesa prevista | 422 | "Parcela prevista exige vencimento e só vale para receita." |
| Orçamento não Aprovado | 422 | "O lançamento só vale para obra com orçamento Aprovado." |

`dados`: `LancamentoDTO` e, se as receitas realizadas passarem do valor da obra, `avisos: ["Receitas acima do valor da obra."]`.

## PUT /api/lancamentos/{id}

Mesmo corpo e mesmas validações. Para receber uma parcela: `situacao: "REALIZADO"` e `dataLancamento`. 200 "Lançamento atualizado."; 404 "Lançamento não encontrado."

## DELETE /api/lancamentos/{id}

Exclusão lógica. 200 "Lançamento excluído."; repetir é idempotente (200).

## POST /api/lancamentos/parcelas-padrao

Request: `{ "orcamentoId": 144, "percentualEntrada": 50, "vencimentoEntrada": "2026-12-23", "vencimentoSaldo": "2027-01-05" }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Parcelas geradas." |
| Percentual fora de 1 a 99 | 400 | "O percentual da entrada deve ficar entre 1 e 99." |
| Obra já tem receita lançada | 422 | "Esta obra já tem receitas lançadas." |

`dados`: as duas receitas previstas (`1575.00` e `1575.00` para obra de `3150.00`).

## Rotas herdadas

`GET /api/lancamentos` e `GET /api/lancamentos/{id}` do `GenericController`, protegidas pelo mesmo `@PreAuthorize` (e pelo `PerfilHerdadoConfig`).

## Regras de segurança

- Todas as rotas exigem token de Administrador; sem token, 401.
- Nenhum log com nome ou dados do cliente.
- Erros sem detalhe de pilha.
