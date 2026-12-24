# Contrato da API: faturamento do MEI (HU-31)

Base `/api/faturamento`, só Administrador, envelope `ApiResponse`. Valores como texto decimal com ponto.

| Rota | Efeito |
|---|---|
| `GET /api/faturamento?ano=2027` | `FaturamentoDTO`; sem `ano`, o corrente |
| `PUT /api/faturamento/limites/{ano}` | `{ "valor": "110000.00", "vigenciaInicio": "2027-06-01" }` (vigência opcional, dentro do ano); 200 "Limite salvo." |
| `GET /api/faturamento/configuracao` | `{ "dataAbertura": "2026-05-10" }` ou nulo |
| `PUT /api/faturamento/configuracao` | `{ "dataAbertura": "2026-05-10" }` ou nulo para limpar; 200 "Configuração salva." |
| `GET /api/faturamento/vendas-externas?ano=2027` | lista |
| `POST /api/faturamento/vendas-externas` | `{ "data", "valor", "descricao" }`; 201 "Venda registrada." |
| `PUT /api/faturamento/vendas-externas/{id}` | 200 "Venda salva." |
| `DELETE /api/faturamento/vendas-externas/{id}` | exclusão lógica; 200 "Venda excluída." |

Erros 400 por campo: "A vigência deve estar dentro do ano do limite.", "Informe uma data de abertura válida.", "Informe um valor maior que zero.", "A data não pode ser futura.", "Informe a descrição (até 120 caracteres)."; 404 "Venda não encontrada.".
