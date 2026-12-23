# Contrato da API: faturamento do MEI (HU-31)

Base `/api/faturamento`, só Administrador, envelope `ApiResponse`. Valores como texto decimal com ponto.

| Rota | Efeito |
|---|---|
| `GET /api/faturamento?ano=2027` | `FaturamentoDTO`; sem `ano`, o corrente |
| `PUT /api/faturamento/limites/{ano}` | `{ "valor": "110000.00" }`; 200 "Limite salvo." |
| `GET /api/faturamento/vendas-externas?ano=2027` | lista |
| `POST /api/faturamento/vendas-externas` | `{ "data", "valor", "descricao" }`; 201 "Venda registrada." |
| `PUT /api/faturamento/vendas-externas/{id}` | 200 "Venda salva." |
| `DELETE /api/faturamento/vendas-externas/{id}` | exclusão lógica; 200 "Venda excluída." |

Erros 400 por campo: "Informe um valor maior que zero.", "A data não pode ser futura.", "Informe a descrição (até 120 caracteres)."; 404 "Venda não encontrada.".
