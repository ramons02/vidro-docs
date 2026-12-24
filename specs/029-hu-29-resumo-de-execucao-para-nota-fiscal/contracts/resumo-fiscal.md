# Contrato da API: resumo fiscal (HU-29)

Todas as rotas exigem Administrador.

## Rascunho

`OrcamentoRequest` ganha `solicitarNf` (opcional). `OrcamentoDTO` ganha `solicitarNf`.

## PUT /api/orcamentos/{id}/nota

Request `{ "solicitarNf": false }`. 200 "Solicitação de nota salva."; 404 "Orçamento não encontrado."; 409 "Orçamento recusado não pode ser alterado."; 422 "Para clientes PJ (CNPJ), a emissão de nota fiscal é obrigatória para MEI.".

## GET /api/orcamentos/{id}/resumo-fiscal

200 `application/pdf`, `Content-Disposition: attachment; filename="resumo-fiscal-0001.pdf"`, `Cache-Control: no-store`.

| Situação | Status | `mensagem` |
|---|---|---|
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Não aprovado | 422 | "O resumo só pode ser gerado para orçamento aprovado." |
| Dados faltando | 422 | "Complete os dados antes de gerar o resumo." e `erros` com um item por campo |
