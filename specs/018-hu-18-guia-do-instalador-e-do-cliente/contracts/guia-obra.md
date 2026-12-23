# Contrato da API: guia do instalador e do cliente (HU-18)

Base: `/api/guia-obra`. Controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas em `ApiResponse`, exceto a imagem da assinatura. Datas em ISO 8601 com fuso.

## GET /api/guia-obra/{orcamentoId}

Devolve a guia; cria as etapas na primeira chamada.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Guia carregada." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Status diferente de Aprovado | 422 | "A guia só existe para orçamento Aprovado." |

`dados` (`GuiaObraDTO`):
```json
{
  "orcamentoId": 144,
  "numero": "#0144",
  "cliente": "Ana Paula Lima",
  "tipoGuia": "ESQUADRIA",
  "listas": [
    { "lista": "INSTALADOR", "titulo": "Guia do instalador: separação, corte e montagem",
      "concluidas": 3, "total": 7,
      "etapas": [ { "id": 11, "ordem": 1, "descricao": "Separar as barras por perfil (marco, travessa, montante) conforme o plano de corte",
                    "concluida": true, "concluidaEm": "2026-12-23T09:00:00-03:00" } ] },
    { "lista": "CLIENTE", "titulo": "Guia do cliente: conferência da entrega", "concluidas": 0, "total": 5, "etapas": [] }
  ],
  "podeAssinar": false,
  "entrega": null
}
```
(`etapas` abreviadas no exemplo.) Com entrega registrada: `"entrega": { "assinadoEm": "2026-12-23T16:40:00-03:00", "usuario": "Nome do Administrador" }` e `podeAssinar` falso.

## PUT /api/guia-obra/{orcamentoId}/etapas/{etapaId}

Request `EtapaRequest`: `{ "concluida": true }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Etapa atualizada." |
| Etapa não pertence ao orçamento | 404 | "Etapa não encontrada." |
| Entrega já assinada | 409 | "A entrega já foi assinada." |

`dados`: a etapa atualizada e os contadores da lista (`concluidas`, `total`) e `podeAssinar`.

## POST /api/guia-obra/{orcamentoId}/entrega

Request `EntregaRequest`: `{ "assinaturaPng": "<PNG em base64>" }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Entrega registrada." |
| Imagem ausente, não PNG ou acima de 200 KB | 400 | "Assinatura inválida." |
| Etapa pendente | 422 | "Conclua todas as etapas antes de assinar." |
| Entrega já registrada | 409 | "A entrega já foi assinada." |

`dados`: `{ "assinadoEm": "...", "usuario": "..." }`. A imagem não é devolvida nem registrada em log.

## GET /api/guia-obra/{orcamentoId}/entrega/assinatura

200 `image/png` com a assinatura registrada; 404 "Entrega não registrada." se não existir.

## Regras de segurança

- Todas as rotas exigem token de Administrador; sem token, 401.
- A imagem da assinatura e os dados do cliente nunca aparecem em log.
- A resposta de erro não inclui detalhe de pilha.
