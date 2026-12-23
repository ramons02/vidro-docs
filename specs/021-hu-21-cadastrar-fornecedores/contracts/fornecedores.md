# Contrato da API: fornecedores (HU-21)

Base: `/api/fornecedores`, controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas no envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Autenticação por `Authorization: Bearer <tokenAcesso>` (HU-01).

## DTOs

`FornecedorRequest`:
```json
{
  "nome": "Vidros Exemplo Têmpera",
  "telefone": "3133334444",
  "whatsapp": "31900000000",
  "categorias": ["VIDRO"],
  "descricao": "Têmpera e lapidação",
  "prazoMedioDias": 5
}
```

`FornecedorDTO`: os campos acima mais `id`, `ativo`, `dataHoraCriacao`, `emUso` (booleano), `telefoneFormatado` e `whatsappFormatado` (ex.: "(31) 90000-0000"). Telefone e WhatsApp trafegam só com dígitos; o formatado é de exibição. A HU-16 lê `id`, `nome` e `whatsapp` pelo `FornecedorService`.

## GET /api/fornecedores

Query: `busca` (opcional, parte do nome), `categoria` (opcional), `incluirInativos` (padrão `false`). 200 com lista de `FornecedorDTO` ordenada por nome.

## GET /api/fornecedores/{id}

200 com `FornecedorDTO`; 404 "Fornecedor não encontrado." se não existir.

## POST /api/fornecedores

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Fornecedor cadastrado." |
| Nome vazio | 400 | "Informe o nome do fornecedor." |
| Sem contato | 400 | "Informe um telefone ou WhatsApp." |
| Telefone inválido | 400 | "Informe o telefone com DDD." |
| Sem categoria | 400 | "Marque ao menos um item que o fornecedor fornece." |
| Prazo inválido | 400 | "Informe o prazo em dias, de 0 a 365." |
| Nome repetido | 422 | "Já existe um fornecedor com este nome." |

## PUT /api/fornecedores/{id}

Mesmo corpo e mesmas validações do POST. 200 "Fornecedor atualizado."; 404 se não existir.

## DELETE /api/fornecedores/{id}

| Situação | Status | `mensagem` | `dados` |
|---|---|---|---|
| Sem uso | 200 | "Fornecedor removido." | nulo |
| Em uso | 409 | "Fornecedor em uso. Deseja inativá-lo?" | `{ "podeInativar": true, "usos": 3 }` |

## PATCH /api/fornecedores/{id}/inativar

200 "Fornecedor inativado." Idempotente.

## PATCH /api/fornecedores/{id}/reativar

200 "Fornecedor reativado."; 422 "Já existe um fornecedor ativo com este nome." se houver conflito de nome.

## Vínculo com material (extensão da HU-06)

`MaterialRequest` ganha `fornecedorId` (opcional, nulo desfaz o vínculo); `MaterialDTO` ganha `fornecedorId`, `fornecedorNome` e `fornecedorAtivo`.

| Situação | Status | `mensagem` |
|---|---|---|
| Fornecedor inexistente | 422 | "Fornecedor não encontrado." |
| Fornecedor inativo (novo vínculo) | 422 | "Fornecedor inativo não pode ser vinculado." |

## Regras de segurança

- Nenhuma rota pública; sem token, 401; sem perfil Administrador, 403.
- Telefone e WhatsApp não aparecem em log; erros não incluem detalhe de pilha.
- `FornecedorController` não entra em `PUBLICOS` do `ControllersProtegidosTest`.
