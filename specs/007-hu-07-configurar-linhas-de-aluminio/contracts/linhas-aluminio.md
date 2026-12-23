# Contrato da API: linhas de alumínio (HU-07)

Base: `/api/linhas-aluminio`. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. O controlador inteiro tem `@PreAuthorize("hasRole('ADMIN')")`; sem sessão: 401; token restrito de troca de senha: 403.

## LinhaAluminioDTO

```json
{
  "id": 1,
  "nome": "Suprema 25",
  "precoMetro": "38.00",
  "trespasseCm": "3.0",
  "descontoAlturaCm": "4.0",
  "ativo": true,
  "dataHoraCriacao": "2026-12-23T10:00:00-03:00",
  "dataHoraAtualizacao": "2026-12-23T10:00:00-03:00"
}
```

Valores decimais trafegam como string decimal com ponto (`"38.00"`), igual à HU-11 e à base de sincronização da HU-22, para o app nunca passar por ponto flutuante; a API os lê como `BigDecimal` e o app converte para vírgula só na exibição.

## LinhaAluminioRequest

```json
{ "nome": "Suprema 25", "precoMetro": "38.00", "trespasseCm": "3.0", "descontoAlturaCm": "4.0" }
```

## GET /api/linhas-aluminio

Parâmetro opcional `somenteAtivas` (padrão `false`). Ordena por `nome` sem diferenciar maiúsculas. 200 com lista de `LinhaAluminioDTO`. Com `somenteAtivas=true` devolve só as ativas (uso nas seleções das HU-08, HU-09 e HU-12 e no cache offline).

## GET /api/linhas-aluminio/{id}

200 com `LinhaAluminioDTO`; 404 "Linha não encontrada." se o id não existe.

## POST /api/linhas-aluminio

| Situação | Status | `mensagem` | `dados` / `erros` |
|---|---|---|---|
| Sucesso | 201 | "Linha cadastrada." | `LinhaAluminioDTO` |
| Nome vazio | 400 | "Informe o nome da linha." | `erros` com o campo `nome` |
| Preço zero, negativo ou ausente | 400 | "Informe um preço maior que zero." | `erros` com `precoMetro` |
| Trespasse negativo | 400 | "O trespasse não pode ser negativo." | `erros` com `trespasseCm` |
| Desconto negativo | 400 | "O desconto não pode ser negativo." | `erros` com `descontoAlturaCm` |
| Escala ou limite excedido | 400 | "Valor fora do limite permitido." | `erros` com o campo e o limite |
| Nome repetido (também entre inativas) | 422 | "Já existe uma linha com esse nome." | `erros` com `nome` |

## PUT /api/linhas-aluminio/{id}

Mesmo corpo e mesmas validações do POST. 200 "Linha atualizada." com o DTO; 404 se não existe; 422 para nome repetido de outra linha. Atualiza `dataHoraAtualizacao`. Não afeta orçamentos já enviados (cópia feita pela HU-12, FR-007).

## PATCH /api/linhas-aluminio/{id}/toggle-status

Sem corpo. Alterna `ativo`. 200 "Linha inativada." ou "Linha reativada." com o DTO. É o que o app usa para "Inativar" e "Reativar" (FR-008).

## Rotas que NÃO existem

- `DELETE /api/linhas-aluminio/{id}`: não há exclusão física; qualquer chamada responde 405 (FR-008).

## Regras de segurança

- `@PreAuthorize("hasRole('ADMIN')")` na classe; rotas herdadas do `GenericController` protegidas pelo `PerfilHerdadoConfig` da HU-01; o controlador entra em `ControllersProtegidosTest`.
- Nenhuma resposta inclui detalhe de pilha.

## Códigos e exceções

400 validação (`MethodArgumentNotValidException` e `NegocioException` de campo); 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 422 `NegocioException` de regra (nome repetido). Todos tratados no `GlobalExceptionHandler`.
