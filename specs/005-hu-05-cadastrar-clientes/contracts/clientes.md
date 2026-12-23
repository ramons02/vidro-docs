# Contrato da API: clientes (HU-05)

Base: `/api/clientes`. Controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. Todas as respostas enviam `Cache-Control: no-store`. Sem token: 401; token de escopo `TROCA_SENHA`: 403.

`ClienteDTO`:
```json
{ "id": 1, "nome": "Maria Exemplo", "telefone": "31988221010", "email": "maria@exemplo.com.br",
  "endereco": "Rua Exemplo, 100", "cidade": "Belo Horizonte", "ativo": true, "idLocal": null }
```

## GET /api/clientes

Parâmetros: `busca` (opcional) e `incluirDesativados` (opcional, padrão `false`).

200 com `ClienteDTO[]` ordenado por nome (sem acento). `busca` filtra por parte do nome (sem acento nem caixa) e por parte do telefone (só dígitos). Sem paginação (até 500 clientes). Lista vazia devolve 200 com `[]` e mensagem "Nenhum cliente encontrado.".

## GET /api/clientes/{id}

200 com `ClienteDTO`; 404 "Cliente não encontrado.".

## POST /api/clientes

Request `ClienteRequest`:
```json
{ "nome": "Maria Exemplo", "telefone": "(31) 98822-1010", "email": "Maria@Exemplo.com.br",
  "endereco": "Rua Exemplo, 100", "cidade": "Belo Horizonte", "idLocal": "0b5f3c1e-6a52-4d0a-9d3e-2f6c1f0a7b11" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 201 | "Cliente cadastrado." | `ClienteDTO` |
| `idLocal` já cadastrado (reenvio da fila) | 200 | "Cliente já cadastrado." | `ClienteDTO` existente |
| Nome vazio | 400 | "Informe o nome do cliente." | `erros` com o campo `nome` |
| Nome com mais de 120 caracteres | 400 | "O nome deve ter no máximo 120 caracteres." | `erros` |
| Telefone fora de 10 ou 11 dígitos | 400 | "Informe um telefone com DDD, de 10 ou 11 números." | `erros` |
| E-mail inválido | 400 | "Informe um e-mail válido." | `erros` |
| Endereço com mais de 200 ou cidade com mais de 80 caracteres | 400 | "O endereço deve ter no máximo 200 caracteres." ou "A cidade deve ter no máximo 80 caracteres." | `erros` |

Os erros nunca repetem o valor digitado. `idLocal` é opcional e deve ser UUID.

## PUT /api/clientes/{id}

Corpo igual ao de `POST` (sem `idLocal`). 200 "Cliente atualizado." com `ClienteDTO`; 400 nas mesmas validações; 404 "Cliente não encontrado.".

## POST /api/clientes/{id}/desativar e POST /api/clientes/{id}/reativar

Sem corpo. 200 "Cliente desativado." ou "Cliente reativado." com `ClienteDTO`; 404 "Cliente não encontrado.". Idempotentes.

## DELETE /api/clientes/{id}

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sem vínculo | 200 | "Cliente removido." | nulo |
| Com orçamentos ou obras | 409 | "Este cliente tem orçamentos ou obras e não pode ser removido. Você pode desativá-lo." | `{ "podeDesativar": true }` |
| Não existe | 404 | "Cliente não encontrado." | nulo |

## GET /api/clientes/{id}/historico

200 com `HistoricoItemDTO[]` por data decrescente; lista vazia quando não há registros ("Nenhum orçamento ou obra ainda."); 404 se o cliente não existe.
```json
{ "sucesso": true, "mensagem": "Histórico do cliente.", "dados": [
  { "tipo": "ORCAMENTO", "id": 148, "titulo": "Box de banheiro", "situacao": "Aprovado", "valor": "1850.00", "data": "2026-12-20T09:30:00-03:00" }
], "erros": [] }
```

## Contratos internos para outros módulos

- `VinculoClienteVerificador`: `boolean possuiVinculo(long clienteId)`. HU-11 e HU-19 fornecem uma implementação cada; a remoção consulta todas.
- `HistoricoClienteFonte`: `List<HistoricoItemDTO> itens(long clienteId)`. HU-11 e HU-19 fornecem uma implementação cada.
- Sincronização (HU-22): operação `CRIAR_CLIENTE` envia o mesmo corpo do `POST /api/clientes`, com `idLocal`.

## Regras de segurança

- `@PreAuthorize("hasRole('ADMIN')")` na classe; `PerfilHerdadoConfig` cobre as rotas herdadas; `ControllersProtegidosTest` confere.
- Nenhum dado pessoal em log ou em mensagem de erro; respostas com `Cache-Control: no-store`.
- Valores monetários do histórico em texto decimal com ponto (`"1850.00"`), nunca `double`.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 409 vínculo existente; 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
