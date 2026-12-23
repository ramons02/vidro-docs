# Modelo de dados: HU-10 Usar a calculadora na visita técnica

Esta HU não cria tabela nem migração Flyway: a calculadora não grava dados (FR-014). Lê materiais de vidro da HU-06 e usa regras de cálculo puras.

## Dados lidos (HU-06, somente leitura)

Material de vidro, como a base local da HU-22 o entrega:

```json
{ "id": 1, "nome": "Vidro temperado incolor 8mm", "categoria": "VIDRO", "unidade": "M2", "preco": "380.00" }
```

Filtro aplicado no app: `categoria = VIDRO`, `unidade = M2`, ativo. Ordem: nome sem diferenciar maiúsculas.

## Objetos de cálculo (sem persistência)

### API (`BigDecimal`), pacote `business/orcamentos/calculo`

| Classe | Responsabilidade |
|---|---|
| `Arredondamento` | `meia1(valor)`, `area4(valor)` e `dinheiro2(valor)`: arredondamento `HALF_UP` nas escalas 1, 4 e 2 |
| `CalculoVidro` | `area(larguraCm, alturaCm, quantidade)` e `valor(area, precoM2)`; recebe e devolve `BigDecimal` |
| `ResultadoVidro` | `area` (escala 4), `valor` (escala 2) |

### App (`decimal.js`), `vidro-app/src/lib/orcamentos/calculo.ts`

```ts
type EntradaVidro = { larguraCm: string; alturaCm: string; quantidade: string; precoM2: string };
type ResultadoVidro = { area: string; areaExibicao: string; valor: string };
function calcularVidro(e: EntradaVidro): ResultadoVidro;
```

Entradas e saídas são texto decimal com ponto; a formatação para a tela (vírgula, R$, milhar) é feita à parte.

## Regras

- `area = round4(larguraCm x alturaCm x quantidade / 10000)`, `HALF_UP`.
- `areaExibicao = round2(area)`, `HALF_UP`.
- `valor = round2(area x precoM2)`, `HALF_UP`.
- Entradas: largura e altura de 0,1 a 1.000,0 com 1 casa; quantidade de 1 a 999; preço maior que zero com 2 casas (vem do cadastro).
- Entrada com mais de 1 casa na medida é arredondada a 1 casa (`HALF_UP`) antes do cálculo.

## Dados locais do aparelho

- Nada é gravado pela calculadora. A lista de vidros e a data da última atualização vêm da base local da HU-22 (armazém `materiais` e `meta`).
