# Análise: HU-10 Usar a calculadora na visita técnica

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/calculo-vidro.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere a presença de cada um em `tasks.md`, e que confere se todo cenário (C1 a C3) tem tarefa; recálculo independente, em Python com `Decimal`, de todos os vetores do contrato; conferência manual de nomes e mensagens.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: FR-014 (a calculadora não grava nem envia nada e não cria rota) não aparecia em nenhuma tarefa | Média | T012 passou a cobrir FR-014 (nada gravado nem enviado; campos voltam ao início); depois da correção, 16 FR, 4 CA e 5 SC estão todos em `tasks.md` |
| 1.2 | Recálculo dos vetores: a primeira versão do caso C8 (0,1 x 0,1 cm) trazia área 0,0001 e valor 0,04, mas o certo é área 0,0000 e valor 0,00 (0,000001 m2 arredondado a 4 casas) | Alta | Tabela e conferência do contrato corrigidas; incluído o caso C9 (12,0 x 12,0 cm, área 0,0144, valor 5,47) que prova que o valor usa a área de 4 casas |
| 1.3 | Os vetores que provam HALF_UP (C4 e C6) e a diferença entre área exata e área de 4 casas (C3) existem e foram conferidos: C3 dá 314,87, e a área exata daria 314,86 | Informativa | Documentado em research D1 e no contrato |
| 1.4 | Exemplo do quickstart (3 peças de 120 x 190 a R$ 380,00 dão 6,84 m2 e R$ 2.599,20) conferido por recálculo | Informativa | Sem divergência |
| 1.5 | T010 (varredura de ponto flutuante) exige arquivos nos dois repositórios e não estava no plano | Baixa | Estrutura do plano e tarefa T010 indicam os dois caminhos de teste |

Depois das correções: sem requisito sem tarefa e sem tarefa sem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Regra crítica precisa de testes antes, decimal exato e arredondamento definido | IV | Fase 1 de `tasks.md` (T001 a T010) vem antes da tela; `BigDecimal` e `decimal.js`; FR-003 e FR-004; varredura T010 |
| 2.2 | A HU-11 (spec 011, FR-010 e FR-012) já define o arredondamento (área a 4 casas e valor a 2, HALF_UP), os limites (até 1.000,0 cm, 1 casa; quantidade de 1 a 999) e as mensagens | Coerência | FR-003 e FR-005 usam exatamente essas regras e mensagens; SC-005 exige que o valor da calculadora seja igual ao do item |
| 2.3 | A HU-11 planeja criar `Arredondamento`, `CalculoVidro`, `vetores-calculo.json` e `calculo.ts` (tarefas T001 a T003, T006 a T009 dela), mas depende da HU-10 | Coerência | Decisão D4: esta HU cria a parte de vidro com os mesmos nomes e caminhos; a HU-11 deve estender (`CalculoOrcamento`, instalação e total) em vez de recriar; ajuste a fazer nas tarefas da HU-11 |
| 2.4 | O "Usar no orçamento" não tinha contrato de entrada na HU-11 | Coerência | Endereço `/sistema/orcamentos/novo?largura=...&altura=...&quantidade=...&material=...` no contrato; a HU-11 deve ler os parâmetros |
| 2.5 | Uso offline: a lista de vidros e os preços precisam estar no aparelho; a HU-22 define o armazém `materiais` na base local | II | FR-010, D6, T014, T017; estados sem conexão e sem lista local |
| 2.6 | Preço desatualizado offline poderia enganar o cliente | II e negócio | Aviso com a data da última atualização (FR-010) |
| 2.7 | A calculadora não envia nada ao servidor nem cria rota, então não há `@PreAuthorize` novo; a segurança fica na guarda de rota | V | FR-014, FR-016; o contrato registra a ausência de rota |
| 2.8 | Valor inicial 120 x 190 do protótipo poderia virar orçamento errado | Negócio | Campos de medida iniciam vazios (D7) |
| 2.9 | Sem migração nesta HU, a regra "sem FK para tabela de HU maior" não se aplica | Convenção | Conferido |
| 2.10 | Texto: emoji, travessões e hifens duplos | III e Fluxo | Varredura por script nesta pasta: nenhuma ocorrência; o texto de "sem dados" usa palavras, não símbolo |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Fórmula e arredondamento iguais em spec (FR-003), pesquisa (D1), modelo de dados (Regras), contrato (Regra de cálculo e vetores), quickstart e tarefas.
- Limites e mensagens iguais às da HU-11.
- Ordem das tarefas: vetores e testes, implementação da regra, testes da tela, implementação da tela, acabamento.
- Suposições sobre outras HU: HU-06 (material com `id`, `nome`, `categoria`, `unidade` e `preco`, e rota de listagem; a spec 006 ainda não tem contrato, então a rota exata fica para ela); HU-22 (armazéns `materiais` e `meta`); HU-11 (leitura dos parâmetros do endereço e extensão das classes de cálculo); HU-12 (não usa a calculadora).

## Decisões tomadas (recomendação adotada)

1. **Arredondamento**: área a 4 casas (HALF_UP), exibida com 2; valor a 2 casas (HALF_UP) calculado sobre a área de 4 casas; mesma regra da HU-11.
2. **Limites**: medidas de 0,1 a 1.000,0 cm com 1 casa; quantidade inteira de 1 a 999; medida com mais casas é arredondada a 1 casa ao sair do campo.
3. **Cálculo no aparelho**: a calculadora roda offline e não cria rota de API; a API só tem as classes puras de cálculo, usadas pela HU-11.
4. **Propriedade da regra**: esta HU cria `Arredondamento`, `CalculoVidro`, `calculo.ts` e o arquivo de vetores com os casos de vidro; a HU-11 estende.
5. **Entrada do orçamento**: por endereço com parâmetros, sem estado compartilhado, funcionando offline.
6. **Campos iniciais vazios**, quantidade 1 e primeiro vidro da lista; nada é guardado ao sair.
7. **Sem área mínima, perda ou instalação** na calculadora.
8. **Preço do vidro**: sempre do cadastro (HU-06), pela base local quando offline, com aviso da data.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

A HU-11 estende `Arredondamento`, `CalculoVidro`, `calculo.ts` e `vetores-calculo.json` criados aqui. A lista de vidros vem da base local (HU-22) com os campos de material da HU-06 (`id`, `nome`, `categoria`, `unidade`, `preco`), filtrada por vidro e m².
