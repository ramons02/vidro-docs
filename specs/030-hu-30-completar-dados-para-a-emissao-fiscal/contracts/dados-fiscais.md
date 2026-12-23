# Contrato da API: dados fiscais (HU-30)

Envelope `ApiResponse`; todas as rotas exigem Administrador.

## Clientes (rotas da HU-05)

`ClienteRequest` e o detalhe (`GET /api/clientes/{id}`) ganham `documento`, `numero`, `bairro`, `uf`, `cep`. A lista devolve `tipoDocumento` (`CPF`, `CNPJ` ou nulo) e não devolve `documento`. Campo ausente no `PUT` mantém o valor gravado; texto vazio apaga.

Erros por campo (400): "CPF ou CNPJ inválido.", "Informe uma UF válida.", "O CEP deve ter 8 números.".

## Dados da vidraçaria

- `GET /api/vidracaria`: 200 "Dados da vidraçaria." com o registro, ou `dados` nulo se não preenchido.
- `PUT /api/vidracaria`: cria ou altera o registro único. 200 "Dados salvos." ou 400 por campo.

## Orçamentos

`OrcamentoRequest` ganha `desconto` (texto decimal) e `formaPagamento`; campo ausente mantém o gravado. `OrcamentoDTO` ganha `desconto`, `formaPagamento`, `dataConclusao`. `PropostaDTO` ganha `desconto` e `formaPagamento`.

| Situação | Status | `mensagem` |
|---|---|---|
| Desconto fora da faixa | 400 | "O desconto deve ficar entre R$ 0,00 e o valor do orçamento." |
| Orçamento enviado | 409 | "Orçamento enviado não pode ser alterado." |

### PUT /api/orcamentos/{id}/conclusao

Request: `{ "dataConclusao": "2026-12-23" }` (nulo apaga). 200 "Data de conclusão salva."; 404 "Orçamento não encontrado."; 422 "A data de conclusão só vale para orçamento aprovado."; 400 "Informe uma data entre a aprovação e hoje.".
