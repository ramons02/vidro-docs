# Contrato da API: lista de compras (HU-26)

Base: `/api/lista-compras`. As respostas JSON usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

`ListaComprasController` tem `@PreAuthorize("hasRole('ADMIN')")` na classe. Valores monetários e quantidades trafegam como número decimal JSON (a API usa `BigDecimal`).

## GET /api/lista-compras/orcamento/{orcamentoId}

Query: `abaterEstoque` (booleano, padrão `true`).

Sucesso 200, `dados` = `ListaComprasDTO`:

```json
{
  "orcamentoId": 144,
  "numero": "0144",
  "abaterEstoque": true,
  "grupos": [
    {
      "fornecedorId": 3,
      "fornecedorNome": "Fornecedor Exemplo de Alumínio",
      "itens": [
        {
          "materialId": 21, "nome": "Perfil marco Suprema 25 (6 m)", "unidade": "barra",
          "necessario": 5, "emEstoque": 2, "aComprar": 3,
          "precoUnitario": 180.00, "subtotal": 540.00, "cadastrado": true
        }
      ],
      "total": 540.00
    },
    {
      "fornecedorId": null,
      "fornecedorNome": "Sem fornecedor",
      "itens": [],
      "total": 0.00
    }
  ],
  "totalGeral": 540.00,
  "avisos": ["Estoque não é reservado entre orçamentos."]
}
```

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Lista de compras gerada." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Orçamento que não é Aprovado | 422 | "A lista de compras só pode ser gerada para orçamento aprovado." |
| `abaterEstoque` inválido | 400 | "Parâmetro inválido." |

O grupo "Sem fornecedor" só aparece quando tem linhas.

## GET /api/lista-compras/orcamento/{orcamentoId}/excel

Query: `abaterEstoque` (igual acima). Sucesso: 200 com o arquivo, **sem envelope** (resposta binária):

- `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`
- `Content-Disposition: attachment; filename="lista-compras-orcamento-0144.xlsx"`
- Nenhum cache (`Cache-Control: no-store`).

Erros usam o envelope `ApiResponse` e os mesmos códigos da rota anterior; falha ao gerar o arquivo: 500 com "Não foi possível gerar o arquivo. Tente novamente." (sem detalhe de pilha).

### Conteúdo do arquivo

Planilha única "Lista de compras":

1. Título "Arte Vidros" e a linha "Lista de compras do orçamento nº 0144" com a data de geração (dd/mm/aaaa).
2. Cabeçalho: Fornecedor, Material, Unidade, Necessário, Em estoque, A comprar, Preço unitário, Subtotal.
3. Para cada fornecedor: suas linhas e uma linha "Total do fornecedor".
4. Linha final "Total geral".

Com `abaterEstoque=false`, as colunas Em estoque e A comprar são omitidas (a coluna Necessário passa a ser a quantidade a comprar). Quantidades e valores são células numéricas; formato de moeda `R$ #.##0,00` e de quantidade `#.##0,00` (inteiro para `barra`, `un` e `kit`). Sem dados pessoais do cliente.

## Rotas auxiliares

O app escolhe o orçamento pela lista de orçamentos da HU-15 (`GET /api/orcamentos?status=APROVADO`, suposição registrada em `analise.md`); esta HU não cria rota de orçamentos.

## Regras de segurança

- Sem sessão válida: 401. Sessão com escopo `TROCA_SENHA`: 403.
- Nenhuma rota é pública; `ControllersProtegidosTest` cobre `ListaComprasController`.
- Nenhum registro em log de nome de cliente, valores de proposta ou conteúdo do arquivo.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 422 `NegocioException`; 500 falha ao gerar arquivo. Todos tratados no `GlobalExceptionHandler`.
