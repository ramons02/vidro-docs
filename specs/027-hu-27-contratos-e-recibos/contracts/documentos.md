# Contrato da API: contratos e recibos (HU-27)

Bases: `/api/contratos`, `/api/contratos/modelo` e `/api/recibos`. As respostas JSON usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Os controladores `ModeloContratoController`, `ContratoController` e `ReciboController` têm `@PreAuthorize("hasRole('ADMIN')")` na classe. Valores monetários e percentuais trafegam como número decimal JSON (`BigDecimal` na API). Datas `AAAA-MM-DD`.

## Modelo de contrato

`ModeloContratoDTO`:
```json
{
  "id": 1, "versao": 1, "titulo": "Contrato de prestação de serviços",
  "texto": "1. Objeto: {{objeto}}.\n2. Valor: {{valor}} ...",
  "entradaPercentual": 50, "prazoDiasUteis": 15, "garantiaMeses": 12,
  "exemplo": true,
  "camposPermitidos": ["contratada", "contratante", "objeto", "valor", "entrada", "restante", "entrada_percentual", "prazo_dias_uteis", "garantia_meses", "numero_orcamento", "data"]
}
```

### GET /api/contratos/modelo
200 com o `ModeloContratoDTO` vigente.

### PUT /api/contratos/modelo
Request: `{ "titulo": "...", "texto": "...", "entradaPercentual": 50, "prazoDiasUteis": 15, "garantiaMeses": 12 }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso (nova versão vigente) | 200 | "Modelo salvo. Os próximos contratos usarão o texto novo." |
| Texto vazio ou acima de 20.000 caracteres | 400 | "O texto do modelo deve ter de 1 a 20000 caracteres." |
| Campo desconhecido | 400 | "Campo desconhecido: {{xyz}}." |
| Entrada, prazo ou garantia fora da faixa | 400 | mensagem do campo (por exemplo "A entrada deve ficar entre 0 e 100.") |

## Contrato

`ContratoDTO`:
```json
{
  "id": 5, "orcamentoId": 144, "numeroOrcamento": "0144",
  "contratada": "Arte Vidros", "contratante": "Cliente Exemplo", "contratanteComplemento": null,
  "titulo": "Contrato de prestação de serviços",
  "texto": "1. Objeto: ...", "valorTotal": 4600.00, "entradaPercentual": 50, "valorEntrada": 2300.00,
  "valorRestante": 2300.00, "prazoDiasUteis": 15, "garantiaMeses": 12, "emitidoEm": "2026-12-23",
  "whatsappCliente": "5531999990000"
}
```
`whatsappCliente` traz só dígitos, lido do cadastro do cliente na hora (nulo se não houver), e não é gravado.

### POST /api/contratos
Request: `{ "orcamentoId": 144, "entradaPercentual": 50, "prazoDiasUteis": 15, "garantiaMeses": 12, "contratanteComplemento": "texto opcional" }`. Campos de parâmetro omitidos usam os padrões do modelo vigente.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso (substitui o contrato vigente, se houver) | 201 | "Contrato gerado." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Orçamento não Aprovado | 422 | "Contrato e recibo só podem ser gerados para orçamento aprovado." |
| Parâmetro fora da faixa | 400 | mensagem do campo |
| Complemento acima de 300 caracteres | 400 | "O complemento deve ter até 300 caracteres." |

### GET /api/contratos/orcamento/{orcamentoId}
200 com o `ContratoDTO` vigente; 404 "Ainda não há contrato para este orçamento." se não houver.

### GET /api/contratos/{id}/pdf
200 com `application/pdf`, `Content-Disposition: attachment; filename="contrato-orcamento-0144.pdf"` e `Cache-Control: no-store`. Resposta binária sem envelope; erros em `ApiResponse`. O PDF traz a logo, o título, contratada, contratante, o texto do contrato, local e data e linhas de assinatura em papel.

## Recibo

`ReciboDTO`:
```json
{
  "id": 9, "numero": 1, "orcamentoId": 144, "numeroOrcamento": "0144",
  "clienteNome": "Cliente Exemplo", "valor": 2300.00, "referencia": "Entrada de 50%",
  "dataRecebimento": "2026-12-23", "ativo": true, "whatsappCliente": "5531999990000"
}
```

### GET /api/recibos/orcamento/{orcamentoId}
200 com `{ "recibos": [ReciboDTO], "valorTotal": 4600.00, "somaRecibos": 2300.00, "saldoSemRecibo": 2300.00, "valorSugerido": 2300.00 }`. O `valorSugerido` segue FR-006.

### POST /api/recibos
Request: `{ "orcamentoId": 144, "valor": 2300.00, "referencia": "Entrada de 50%", "dataRecebimento": "2026-12-23" }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Recibo gerado." |
| Orçamento não Aprovado | 422 | "Contrato e recibo só podem ser gerados para orçamento aprovado." |
| Valor zero, negativo ou vazio | 400 | "Informe um valor maior que zero." |
| Referência vazia ou acima de 200 caracteres | 400 | "Informe a referência do pagamento (até 200 caracteres)." |
| Data futura | 400 | "A data não pode ser futura." |
| Soma acima do valor do orçamento | 422 | "A soma dos recibos não pode passar do valor do orçamento." |

### PATCH /api/recibos/{id}/toggle-status (herdada)
Cancela (`ativo = false`) ou reativa o recibo; reativar também respeita o limite da soma (422 se estourar). 200 com mensagem.

### GET /api/recibos/{id}/pdf
200 com `application/pdf`, nome `recibo-0001.pdf`. Traz a logo, "Recibo nº", "Recebi de <cliente> a importância de R$ ... referente a <referência> do orçamento nº ...", data e "Arte Vidros". Recibo cancelado: 422 "Recibo cancelado não gera PDF."

## Regras de segurança

- Sem sessão válida: 401. Sessão com escopo `TROCA_SENHA`: 403.
- Nenhuma rota é pública; `ControllersProtegidosTest` cobre os três controladores e as rotas herdadas.
- Nenhum log com nome, telefone, complemento ou texto dos documentos.
- Nenhum link público para documentos.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
