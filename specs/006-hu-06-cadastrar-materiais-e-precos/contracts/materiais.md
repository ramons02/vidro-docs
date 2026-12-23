# Contrato da API: materiais (HU-06)

Base: `/api/materiais`. Controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. Valores monetários em texto decimal com ponto (`"380.00"`), nunca número de ponto flutuante. Todas as respostas enviam `Cache-Control: no-store`. Sem token: 401; token de escopo `TROCA_SENHA`: 403.

`MaterialDTO`:
```json
{ "id": 1, "nome": "Vidro temperado incolor 8mm", "categoria": "VIDRO", "unidade": "M2",
  "preco": "380.00", "precoAtualizadoEm": "2026-12-23T10:00:00-03:00", "ativo": true, "emUso": false }
```

Categorias: `VIDRO`, `FERRAGEM`, `PERFIL`, `ACESSORIO`. Unidades: `M2`, `UN`, `KIT`, `BARRA`.

## GET /api/materiais

Parâmetros: `busca` (opcional), `categoria` (opcional) e `incluirInativos` (opcional, padrão `false`).

200 com `MaterialDTO[]` ordenado por nome (sem acento). `busca` filtra por parte do nome, sem acento nem caixa. Lista vazia devolve 200 com `[]` e a mensagem "Nenhum material encontrado.".

## GET /api/materiais/{id}

200 com `MaterialDTO`; 404 "Material não encontrado.".

## POST /api/materiais

Request `MaterialRequest`:
```json
{ "nome": "Roldana para box", "categoria": "FERRAGEM", "unidade": "UN", "preco": "28.00" }
```

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sucesso | 201 | "Material cadastrado." | `MaterialDTO` |
| Nome vazio | 400 | "Informe o nome do material." | `erros` com o campo `nome` |
| Nome com mais de 120 caracteres | 400 | "O nome deve ter no máximo 120 caracteres." | `erros` |
| Categoria ou unidade inválida | 400 | "Escolha a categoria." ou "Escolha a unidade." | `erros` |
| Unidade incompatível com a categoria | 400 | "Vidro usa unidade m²; as demais categorias usam un, kit ou barra." | `erros` |
| Preço vazio | 400 | "Informe o preço." | `erros` |
| Preço com formato inválido ou mais de 2 casas | 400 | "Informe o preço com vírgula e até 2 casas decimais." | `erros` |
| Preço fora de 0,01 a 999.999,99 | 400 | "O preço deve ser de R$ 0,01 até R$ 999.999,99." | `erros` |
| Nome já existe (inclusive inativo) | 422 | "Já existe um material com esse nome, talvez inativo." | `erros` |

## PUT /api/materiais/{id}

Corpo igual ao de `POST`. 200 "Material atualizado." com `MaterialDTO`; mesmas validações; 404 "Material não encontrado."; 422 "Material em uso: só o nome e o preço podem ser alterados." se mudar categoria ou unidade de material em uso. Se o preço não mudar, `precoAtualizadoEm` permanece.

## POST /api/materiais/{id}/inativar e POST /api/materiais/{id}/reativar

Sem corpo. 200 "Material inativado." ou "Material reativado." com `MaterialDTO`; 404 "Material não encontrado.". Idempotentes. Não alteram nenhum orçamento.

## DELETE /api/materiais/{id}

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sem uso | 200 | "Material removido." | nulo |
| Em uso (verificador ou chave estrangeira) | 409 | "Este material está em uso e não pode ser removido. Você pode inativá-lo." | `{ "podeInativar": true }` |
| Não existe | 404 | "Material não encontrado." | nulo |

## Contrato interno para outros módulos

- `VinculoMaterialVerificador`: `boolean emUso(long materialId)`. HU-11 (itens de orçamento), HU-25 (estoque) e demais módulos que referenciem material fornecem uma implementação cada; a remoção e a edição de categoria e unidade consultam todas.
- Os orçamentos leem `nome` e `preco` ao salvar o rascunho e guardam cópia; o módulo `materiais` não conhece orçamentos.
- Sincronização (HU-22): a base inclui `id`, `nome`, `categoria`, `unidade` e `preco` dos ativos; `atualizadoEm` alimenta o incremental.

## Regras de segurança

- `@PreAuthorize("hasRole('ADMIN')")` na classe; `PerfilHerdadoConfig` cobre as rotas herdadas; `ControllersProtegidosTest` confere.
- Nomes e preços não vão para log; erros nunca incluem detalhe de pilha.
- Respostas com `Cache-Control: no-store`; o service worker não guarda `/api/materiais`.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 409 em uso; 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
