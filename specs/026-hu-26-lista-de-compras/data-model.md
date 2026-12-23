# Modelo de dados: HU-26 Gerar a lista de compras por fornecedor

Esta HU **não cria tabelas nem migrações Flyway**: a lista é uma consulta calculada (ver D1 da pesquisa). Não há, portanto, risco de chave estrangeira para tabela de HU de número maior.

## Tabelas lidas (somente leitura)

| Tabela | HU de origem | Campos usados |
|---|---|---|
| `orcamentos` | HU-11 e HU-15 | `id`, `numero`, `status` |
| `materiais` | HU-06 | `id`, `nome`, `categoria`, `unidade`, `preco`, `fornecedor_id` |
| `fornecedores` | HU-21 | `id`, `nome` |
| `estoque_itens` | HU-25 | `material_id`, `quantidade`, `ativo` |

O plano de corte (HU-17) e o projeto para têmpera (HU-16) são lidos pelos serviços desses módulos, não por SQL direto, por meio das interfaces de consulta do módulo (D2 da pesquisa).

## Modelo de leitura (objetos em memória, sem `BaseModel`)

| Classe | Campos |
|---|---|
| `NecessidadeMaterial` | `materialId` (opcional), `nome`, `unidade`, `quantidade` (`BigDecimal`), `origem` (`PERFIL`, `VIDRO`, `FERRAGEM`, `ACESSORIO`) |
| `LinhaListaCompras` | `materialId`, `nome`, `unidade`, `necessario`, `emEstoque`, `aComprar`, `precoUnitario`, `subtotal`, `cadastrado` (booleano) |
| `GrupoFornecedor` | `fornecedorId` (opcional), `fornecedorNome`, `linhas`, `total` |
| `ListaCompras` | `orcamentoId`, `numero`, `abaterEstoque`, `grupos`, `totalGeral`, `avisos` |

## Regras de cálculo

- Perfis: `necessario` = número inteiro de barras de 6 m do plano de corte, por material. Unidade `barra`.
- Vidros: `necessario` = soma das áreas em m² do projeto para têmpera por material, `setScale(2, RoundingMode.CEILING)`. Unidade `m²`.
- Ferragens e acessórios: `necessario` = quantidade informada nos itens do orçamento.
- Materiais iguais vindos de fontes diferentes (mesmo `materialId`) são somados antes do abatimento.
- `emEstoque` = `estoque_itens.quantidade` do material se o item existe e está ativo; senão 0. Com `abaterEstoque = false`, `emEstoque` é mostrado como 0 e `aComprar = necessario`.
- `aComprar = max(necessario - emEstoque, 0)`.
- `subtotal = aComprar * precoUnitario`, `setScale(2, RoundingMode.HALF_UP)`.
- `GrupoFornecedor.total` = soma dos subtotais; `totalGeral` = soma dos totais dos grupos.
- Ordem: grupos por nome do fornecedor; "Sem fornecedor" por último; linhas por nome do material.
- Sem `materialId`: `cadastrado = false`, `precoUnitario = 0`, grupo "Sem fornecedor", aviso "Material não cadastrado" (FR-017).
- `avisos`: texto com a contagem de materiais sem fornecedor ("2 materiais sem fornecedor.") e, quando `abaterEstoque`, o lembrete de que o estoque não é reservado entre orçamentos.

## Exportação

O arquivo .xlsx é montado a partir de `ListaCompras`, na hora, sem gravar em banco nem em disco. Sem dados pessoais do cliente (FR-015).
