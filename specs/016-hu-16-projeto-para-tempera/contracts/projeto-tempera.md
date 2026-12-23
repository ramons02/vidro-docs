# Contrato da API: projeto para têmpera (HU-16)

Base: `/api/projeto-tempera`. Controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas em `ApiResponse` (`sucesso`, `mensagem`, `dados`, `erros`), exceto o PDF, que é binário. Mensagens em português do Brasil. Medidas em cm e áreas em m² como números decimais em texto JSON (`"47.0"`), nunca `float`.

## GET /api/projeto-tempera/{orcamentoId}

Calcula e devolve a lista de vidros do orçamento Aprovado.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Projeto para têmpera calculado." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Status diferente de Aprovado | 422 | "O projeto para têmpera só é gerado para orçamento Aprovado." |

`dados` (`ProjetoTemperaDTO`):
```json
{
  "orcamentoId": 144,
  "numero": "#0144",
  "cliente": "Ana Paula Lima",
  "grupos": [
    {
      "fornecedor": { "id": 3, "nome": "Vidros BH Têmpera", "whatsapp": "(31) 90000-0000" },
      "pecas": [
        { "itemId": 901, "peca": "Folha da esquadria", "quantidade": 4, "larguraCm": "47.0",
          "alturaCm": "109.0", "espessuraMm": 8, "tipoVidro": "Temperado incolor 8mm",
          "lapidacao": "RETA", "furosQuantidade": 0, "furoDiametroMm": null,
          "observacao": null, "areaM2": "2.0492", "erro": null,
          "descontoVidroLarguraCm": "6.0", "descontoVidroAlturaCm": "7.0" }
      ],
      "areaTotalM2": "2.05"
    }
  ],
  "areaTotalM2": "2.05",
  "itensForaDaTempera": 1,
  "avisos": ["Informe as folgas de vidro da linha Gold 30."],
  "podeEnviar": true,
  "envios": [ { "id": 7, "canal": "PDF", "fornecedor": "Vidros BH Têmpera", "enviadoEm": "2026-12-23T10:15:00-03:00" } ]
}
```
`podeEnviar` é falso se houver `erro` em alguma peça, aviso de folga ausente ou lista vazia.

## PUT /api/projeto-tempera/{orcamentoId}/itens/{itemId}

Request `ProjetoTemperaItemRequest`:
```json
{ "lapidacao": "POLIDA", "furosQuantidade": 2, "furoDiametroMm": "12.0", "observacao": "Furos a 10 cm da borda" }
```

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Dados do vidro salvos." |
| Lapidação inválida | 400 | "Lapidação inválida." |
| Furos sem diâmetro | 400 | "Informe o diâmetro dos furos." |
| Furos fora de 0 a 50 | 400 | "Quantidade de furos inválida." |
| Item não pertence ao orçamento ou não é vidro temperado | 422 | "Este item não faz parte do projeto para têmpera." |

Resposta: `dados` com a peça atualizada.

## POST /api/projeto-tempera/{orcamentoId}/atualizar-folgas

Sem corpo. Copia, para os itens de esquadria, as folgas de vidro atuais das linhas.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Folgas atualizadas." |
| Há envio registrado | 409 | "Há envio registrado; as folgas não podem mais ser atualizadas." |
| Linha sem folgas informadas | 422 | "Informe as folgas de vidro da linha X." |

`dados`: o `ProjetoTemperaDTO` recalculado.

## POST /api/projeto-tempera/{orcamentoId}/pdf

Request: `{ "fornecedorId": 3 }` (nulo para o grupo "Sem fornecedor"). Resposta 200 `application/pdf`, cabeçalho `Content-Disposition: attachment; filename="tempera-0144.pdf"`. Erros 404, 422 (status, `podeEnviar` falso, fornecedor sem peças) usam `ApiResponse`.

## POST /api/projeto-tempera/{orcamentoId}/envios

Registra o envio depois de concluído no aparelho. Request: `{ "fornecedorId": 3, "canal": "WHATSAPP" }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Envio registrado." |
| Canal WhatsApp sem fornecedor ou sem WhatsApp | 422 | "O fornecedor não tem WhatsApp cadastrado." |
| `podeEnviar` falso | 422 | "Há pendências no projeto para têmpera." |

## Rotas alteradas de outras HUs

- Linhas de alumínio (HU-07, `/api/linhas-aluminio`): cadastro, edição e consulta passam a aceitar e devolver `descontoVidroLarguraCm` e `descontoVidroAlturaCm` (nulos ou maiores ou iguais a zero, uma casa decimal); valor negativo responde 400 "O desconto de vidro não pode ser negativo."
- Materiais (HU-06, `/api/materiais`): cadastro, edição e consulta passam a aceitar e devolver `espessuraMm` (2 a 30, só categoria Vidro) e `temperado`; fora disso, 400 "Espessura e temperado só valem para vidro."

## Regras de segurança

- Todas as rotas exigem token de Administrador (`Authorization: Bearer`).
- Nenhum log com nome, telefone ou endereço do cliente.
- O PDF não é gravado no servidor.
