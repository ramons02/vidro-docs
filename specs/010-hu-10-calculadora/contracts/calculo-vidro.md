# Contrato da regra de cálculo: calculadora de vidro (HU-10)

Esta HU não cria rota de API. O contrato define a regra de cálculo (idêntica na API e no app), os vetores de teste e a entrada do "Usar no orçamento". Mensagens em português do Brasil.

## Regra de cálculo

| Item | Regra |
|---|---|
| Área | `area = round4(L x A x Q / 10000)`, HALF_UP, com L e A em cm e Q inteiro |
| Área exibida | `round2(area)`, HALF_UP, em m², com vírgula e separador de milhar |
| Valor do vidro | `valor = round2(area x precoM2)`, HALF_UP, em R$ |
| Preço por m² | O do material escolhido, exibido em R$ |

Entradas: L e A de 0,1 a 1.000,0 cm com 1 casa (valor com mais casas é arredondado a 1 casa, HALF_UP); Q inteiro de 1 a 999; `precoM2` maior que zero com 2 casas.

Mensagens de validação: "Informe a largura.", "Informe a altura.", "Informe a quantidade.", "A largura deve ser de até 1.000,0 cm.", "A altura deve ser de até 1.000,0 cm.". Resultado sem dados válidos: "Preencha as medidas para ver o resultado."

## Assinaturas

API (`vidro-api/src/main/java/br/com/artevidros/business/orcamentos/calculo/`):

```java
BigDecimal CalculoVidro.area(BigDecimal larguraCm, BigDecimal alturaCm, int quantidade);   // escala 4
BigDecimal CalculoVidro.valor(BigDecimal area, BigDecimal precoM2);                          // escala 2
BigDecimal Arredondamento.meia1(BigDecimal v);   // 1 casa HALF_UP
BigDecimal Arredondamento.area4(BigDecimal v);   // 4 casas HALF_UP
BigDecimal Arredondamento.dinheiro2(BigDecimal v); // 2 casas HALF_UP
```

App (`vidro-app/src/lib/orcamentos/calculo.ts`):

```ts
calcularVidro({ larguraCm: "120.0", alturaCm: "190.0", quantidade: "1", precoM2: "380.00" })
// { area: "2.2800", areaExibicao: "2.28", valor: "866.40" }
```

## Vetores de teste (fictícios)

Arquivo `vetores-calculo.json` em `vidro-api/src/test/resources/calculo/` e cópia idêntica em `vidro-app/src/tests/fixtures/`. Os mesmos casos alimentam os testes da API e do app. A HU-11 acrescenta os casos de instalação e total no mesmo arquivo.

| Caso | L (cm) | A (cm) | Q | Preço por m² | Área (4 casas) | Área exibida | Valor |
|---|---|---|---|---|---|---|---|
| C1 | 120,0 | 190,0 | 1 | 380,00 | 2,2800 | 2,28 | 866,40 |
| C2 | 100,0 | 100,0 | 3 | 150,00 | 3,0000 | 3,00 | 450,00 |
| C3 | 123,4 | 56,7 | 1 | 450,00 | 0,6997 | 0,70 | 314,87 |
| C4 | 100,5 | 100,5 | 1 | 150,50 | 1,0100 | 1,01 | 152,01 |
| C5 | 33,3 | 33,3 | 7 | 150,00 | 0,7762 | 0,78 | 116,43 |
| C6 | 177,0 | 56,5 | 1 | 100,00 | 1,0001 | 1,00 | 100,01 |
| C7 | 1.000,0 | 1.000,0 | 999 | 1.000,00 | 99.900,0000 | 99.900,00 | 99.900.000,00 |
| C8 | 0,1 | 0,1 | 1 | 380,00 | 0,0000 | 0,00 | 0,00 |
| C9 | 12,0 | 12,0 | 1 | 380,00 | 0,0144 | 0,01 | 5,47 |

Conferência dos casos que testam o arredondamento:

- C3: 123,4 x 56,7 = 6.996,78 cm2; dividido por 10.000 é 0,699678, que vira 0,6997; 0,6997 x 450 = 314,865, que vira 314,87 (HALF_UP). Com a área exata, 0,699678 x 450 = 314,8551 daria 314,86: a regra usa a área de 4 casas.
- C4: 100,5 x 100,5 = 10.100,25 cm2 = 1,010025 m2, que vira 1,0100; 1,0100 x 150,50 = 152,0050, que vira 152,01 (o arredondamento bancário daria 152,00).
- C6: 177,0 x 56,5 = 10.000,5 cm2 = 1,00005 m2, que vira 1,0001 (HALF_UP; o bancário daria 1,0000); 1,0001 x 100 = 100,01.
- C8: 0,1 x 0,1 = 0,01 cm2 = 0,000001 m2, que vira 0,0000: o menor vão aceito dá área e valor zero, sem erro.
- C9: 12,0 x 12,0 = 144 cm2 = 0,0144 m2 (exibida 0,01); 0,0144 x 380 = 5,472, que vira 5,47: o valor usa a área de 4 casas, não a exibida.
- C5: 33,3 x 33,3 x 7 = 7.762,23 cm2 = 0,776223 m2, que vira 0,7762; 0,7762 x 150 = 116,43.

## Entrada do "Usar no orçamento"

`GET /sistema/orcamentos/novo?largura=120.0&altura=190.0&quantidade=1&material=1`

- Decimais com ponto e 1 casa; `quantidade` inteira; `material` é o `id` do material de vidro.
- A tela de novo orçamento (HU-11) lê os parâmetros, valida com as mesmas regras e cria o item de vidro; parâmetro inválido ou material inativo é ignorado e o item começa vazio.
- Funciona offline: o rascunho é criado no aparelho.

## Leitura da lista de vidros (HU-06)

Campos usados do material: `id`, `nome`, `categoria`, `unidade`, `preco` (string decimal com ponto), `ativo`. Fonte offline: base local da HU-22. Nenhum dado pessoal trafega nesta HU.

## Regras de segurança

- A tela exige sessão de Administrador (guarda de rota `/sistema`, HU-01).
- Nenhuma rota nova; nada do que é digitado é enviado ao servidor pela calculadora.
