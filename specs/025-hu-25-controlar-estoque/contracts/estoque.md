# Contrato da API: estoque (HU-25)

Base: `/api/estoque`. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

`EstoqueController` tem `@PreAuthorize("hasRole('ADMIN')")` na classe. Quantidades trafegam como número decimal JSON (a API converte para `BigDecimal`). Datas `AAAA-MM-DD` (exibidas dd/mm/aaaa no app).

## DTOs

`EstoqueItemDTO`:
```json
{
  "id": 1, "materialId": 10, "nome": "Perfil travessa Suprema 25 (6 m)",
  "unidade": "barra", "fornecedorNome": "Fornecedor Exemplo",
  "quantidade": 4, "quantidadeMinima": 6, "baixo": true, "ativo": true
}
```

`MovimentoDTO`:
```json
{ "id": 7, "tipo": "SAIDA", "quantidade": 2, "saldoApos": 4, "dataMovimento": "2026-12-23", "observacao": "Obra exemplo", "criadoEm": "2026-12-23T10:15:00-03:00" }
```

## GET /api/estoque

Query: `busca` (texto no nome), `somenteBaixos` (booleano), `inativos` (booleano, padrão falso). 200 com lista de `EstoqueItemDTO` ordenada por nome.

## GET /api/estoque/resumo

200 com `{ "totalItens": 6, "itensBaixos": 2 }`. Alimenta o aviso do topo ("Atenção: 2 itens abaixo do estoque mínimo").

## POST /api/estoque

Request `EstoqueItemRequest`: `{ "materialId": 10, "quantidadeMinima": 6 }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Item adicionado ao estoque." |
| Material inexistente | 404 | "Material não encontrado." |
| Material inativo | 422 | "Material inativo não pode entrar no estoque." |
| Material já no estoque | 409 | "Este material já está no estoque." |
| Mínimo negativo ou fracionado em unidade inteira | 400 | "Informe um mínimo válido." |

## PUT /api/estoque/{id}

Request `{ "quantidadeMinima": 8 }`. 200 "Item atualizado." com o `EstoqueItemDTO`. Não altera a quantidade (só movimento altera). 404 se o item não existe.

## PATCH /api/estoque/{id}/toggle-status (herdada)

Inativa ou reativa o item. 200 com mensagem. Protegida pelo `PerfilHerdadoConfig`.

## POST /api/estoque/{id}/movimentos

Request `MovimentoRequest`:
```json
{ "tipo": "ENTRADA", "quantidade": 10, "dataMovimento": "2026-12-23", "observacao": "Compra exemplo" }
```

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Movimento registrado." com `dados` = `EstoqueItemDTO` atualizado |
| Quantidade zero, negativa ou vazia | 400 | "Informe uma quantidade maior que zero." |
| Fração em `un`, `kit` ou `barra` | 400 | "Esta unidade aceita apenas quantidades inteiras." |
| Mais de 3 casas em `m²` | 400 | "Use até 3 casas decimais." |
| Data futura | 400 | "A data não pode ser futura." |
| Saída maior que o saldo | 422 | "Saída maior que o estoque. Disponível: 3 un." |
| Entrada em item de material inativo | 422 | "Material inativo não aceita entrada." |
| Item inexistente ou inativo | 404 | "Item de estoque não encontrado." |

## GET /api/estoque/{id}/movimentos

200 com lista de `MovimentoDTO`, do mais recente para o mais antigo. Parâmetros opcionais `pagina` e `tamanho` (padrão 50).

## Regras de segurança

- Sem sessão válida: 401. Sessão com escopo `TROCA_SENHA`: 403.
- Nenhuma rota é pública; `ControllersProtegidosTest` cobre `EstoqueController` e as rotas herdadas.
- Nenhuma resposta de erro inclui detalhe de pilha ou SQL.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 409 duplicidade; 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
