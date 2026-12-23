# Pesquisa e decisões: HU-10 Usar a calculadora na visita técnica

## D1. Fórmula e arredondamento
- **Decisão**: `area = round4(L x A x Q / 10000)` (HALF_UP); `valor = round2(area x precoM2)` (HALF_UP); exibição da área com 2 casas (HALF_UP). Medidas com 1 casa decimal, quantidade inteira.
- **Por quê**: segue a regra da HU (área = largura x altura / 10.000 x quantidade; valor = área x preço) e o arredondamento já definido na HU-11 (FR-010), para que o número da calculadora seja igual ao do item do orçamento (SC-005).
- **Efeito**: o valor sai da área de 4 casas, não da área exibida de 2 casas. Exemplo: 123,4 x 56,7 cm a R$ 450,00 por m² dá área 0,6997 (exibida 0,70) e valor R$ 314,87; com a área exata (0,699678) daria R$ 314,86. A diferença de centavos é definida e testada (vetor C3).
- **HALF_UP, não bancário**: 1,00005 m² vira 1,0001 e 152,0050 vira 152,01. O arredondamento bancário (HALF_EVEN) daria 1,0000 e 152,00.

## D2. Aritmética exata
- **Decisão**: `BigDecimal` na API e `decimal.js` no app. Nenhum `double`, `float` ou `Number` em cálculo. Entrada digitada é lida como texto decimal.
- **Por quê**: Princípio IV; `0,1 + 0,2` em ponto flutuante não dá `0,3`, e uma peça de vidro cortada errada é prejuízo direto.
- **Alternativa**: inteiros em escala (BigInt), descartada porque a HU-11 já adota `decimal.js` e é preciso um só estilo no app.

## D3. Onde roda o cálculo
- **Decisão**: no app, no aparelho. A API tem apenas as classes puras (`Arredondamento`, `CalculoVidro`), sem rota; a HU-11 as usa para recalcular o orçamento ao gravar.
- **Por quê**: a calculadora precisa funcionar offline (Princípio II) e responder na hora; o servidor é a fonte de verdade só no orçamento. Um endpoint de calculadora não teria usuário (YAGNI).

## D4. Propriedade das classes de cálculo
- **Decisão**: esta HU cria `Arredondamento` e `CalculoVidro` na API (`business/orcamentos/calculo`), o cálculo `lib/orcamentos/calculo.ts` no app e o arquivo `vetores-calculo.json` com os casos de vidro. A HU-11 estende com `CalculoOrcamento` (instalação e total) e novos vetores, sem recriar o que existe aqui.
- **Por quê**: a HU-10 vem antes da HU-11 (dependência) e a regra crítica é a mesma; evita duas implementações do mesmo cálculo. Os nomes e caminhos são os que a HU-11 já planeja.

## D5. Entrada do "Usar no orçamento"
- **Decisão**: endereço `/sistema/orcamentos/novo?largura=<cm>&altura=<cm>&quantidade=<n>&material=<id>`, com decimais em texto com ponto (`120.0`).
- **Por quê**: funciona offline, não depende de armazenamento compartilhado, é testável e não carrega dado pessoal.
- **Alternativa**: estado em `sessionStorage` (descartada: some se a aba recarregar e é invisível nos testes).

## D6. Fonte do preço do vidro
- **Decisão**: o app lê os materiais pelo repositório local da HU-22 (armazém `materiais`) e, online, atualiza pela rota de listagem de materiais da HU-06; filtra no app por categoria vidro, unidade m² e ativo. A calculadora nunca guarda preço por conta própria.
- **Por quê**: uma só fonte de preço (cadastro) e uso offline com a base local (Princípio II). A rota exata é da HU-06; o contrato desta HU só exige `id`, `nome`, `categoria`, `unidade` e `preco` (string decimal).

## D7. Estado da tela
- **Decisão**: sem persistência do que foi digitado; ao sair da tela os campos voltam ao início. Valores iniciais: largura, altura e quantidade vazias, quantidade 1 e o primeiro vidro da lista.
- **Por quê**: o protótipo abre com 120, 190 e 1, mas um valor inicial pode virar orçamento errado; campo vazio obriga a medir de fato. YAGNI para histórico.

## D8. Estrutura do código
- **API**: `business/orcamentos/calculo` (`Arredondamento`, `CalculoVidro`), classes puras sem Spring; `src/test/resources/calculo/vetores-calculo.json`.
- **App**: `vidro-app/src/app/sistema/calculadora/page.tsx`; `src/components/calculadora/`; `src/lib/orcamentos/calculo.ts`; `src/lib/calculadora/` (entrada, vidros, usar); `src/tests/fixtures/vetores-calculo.json`.
