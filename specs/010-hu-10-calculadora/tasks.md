# Tarefas: HU-10 Usar a calculadora na visita técnica

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/calculo-vidro.md](./contracts/calculo-vidro.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (base e guarda de rota), da HU-06 (vidros e preços) e, para uso offline completo, da HU-22 (base local). `.../` abrevia `vidro-api/src/test/java/br/com/artevidros/orcamentos/calculo/`.

## Fase 1: Regra crítica de cálculo (Cenário 1), testes primeiro

- [x] T001 [P] [C1] Criar `vidro-api/src/test/resources/calculo/vetores-calculo.json` com os casos C1 a C9 do contrato (entrada, área, área exibida e valor) (FR-003, FR-013, SC-002)
- [x] T002 [P] [C1] Teste de `Arredondamento`: 1, 2 e 4 casas em HALF_UP (1,00005 vira 1,0001; 152,0050 vira 152,01; 53,25 vira 53,3), nunca arredondamento bancário, FR-003, em `.../ArredondamentoTest.java`
- [x] T003 [P] [C1] Teste de `CalculoVidro` com os vetores: área de 4 casas, valor a partir da área de 4 casas (C3 e C9), limites e quantidade 1 e 999, tipo `BigDecimal`, FR-003, FR-004, FR-013, CA-1 e SC-002, em `.../CalculoVidroTest.java`
- [x] T004 [C1] Implementar `Arredondamento`, `CalculoVidro` e `ResultadoVidro` (classes puras, sem Spring, sem `double` nem `float`) em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/calculo/` (FR-003, FR-004)
- [x] T005 [P] [C1] Copiar `vetores-calculo.json` para `vidro-app/src/tests/fixtures/vetores-calculo.json` e criar o teste de igualdade dos dois arquivos em `vidro-app/src/tests/fixtures/vetores.test.ts`, SC-002 e FR-013
- [x] T006 [P] [C1] Teste de `calcularVidro` no app com os vetores, `decimal.js`, sem `Number`, FR-003, FR-004, FR-013, CA-1 e SC-002, em `vidro-app/src/tests/calculo.test.ts`
- [x] T007 [C1] Implementar `calcularVidro` com `decimal.js` em `vidro-app/src/lib/orcamentos/calculo.ts` (FR-003, FR-004)
- [x] T008 [P] [C1] Teste das regras de entrada: limites 0,1 a 1.000,0 e quantidade de 1 a 999, arredondamento a 1 casa ao sair do campo, vírgula e ponto, mensagens literais, FR-005 e FR-007, em `vidro-app/src/tests/calculadora/entrada.test.ts`
- [x] T009 [C1] Implementar a leitura e validação das entradas em `vidro-app/src/lib/calculadora/entrada.ts` (FR-005, FR-007)
- [ ] T010 [P] [C1] Varredura de código: teste que falha se houver `double`, `float`, `Double`, `Float` em `business/orcamentos/calculo` ou `parseFloat` e `Number(` em `vidro-app/src/lib/orcamentos/calculo.ts`, FR-004, em `vidro-api/src/test/java/br/com/artevidros/orcamentos/calculo/SemPontoFlutuanteTest.java` e `vidro-app/src/tests/semPontoFlutuante.test.ts`

**Ponto de verificação**: `mvn test` e `npm test` verdes com os mesmos vetores.

## Fase 2: Tela (Cenários 1, 2 e 3)

### Testes primeiro

- [x] T011 [P] [C1] Teste do formulário e do resultado: campos Largura, Altura, Qtd e Vidro, resultado com Área total, Preço por m² e Valor do vidro, exemplo 120 por 190 dá 2,28 m² e R$ 866,40, CA-1, FR-001, FR-002 e FR-007, em `vidro-app/src/tests/calculadora/Calculadora.test.tsx`
- [x] T012 [P] [C1] Teste de atualização imediata: qualquer campo alterado recalcula sem chamada de rede, em menos de 200 ms, e nada do que foi digitado é gravado nem enviado ao servidor (campos voltam ao início ao sair da tela), CA-2, FR-006, FR-014 e SC-001, em `vidro-app/src/tests/calculadora/Atualizacao.test.tsx`
- [x] T013 [P] [C1] Teste da lista de vidros: só material ativo, categoria vidro e unidade m², ordem alfabética, primeiro selecionado, estado sem vidro com atalho para Materiais, FR-008 e FR-012, em `vidro-app/src/tests/calculadora/Vidros.test.ts`
- [x] T014 [P] [C2] Teste offline: com a rede desligada o cálculo funciona, aparece "Sem conexão. Usando os preços de dd/mm/aaaa.", e sem lista local aparece a mensagem de conexão, CA-4, FR-010 e SC-003, em `vidro-app/src/tests/calculadora/Offline.test.tsx`
- [x] T015 [P] [C3] Teste do "Usar no orçamento": endereço com largura, altura, quantidade e material, botão desabilitado com campo inválido, rascunho local sem conexão, valor igual ao do item do orçamento, CA-3, FR-009, FR-011 e SC-005, em `vidro-app/src/tests/calculadora/Usar.test.ts`
- [x] T016 [P] [C2] Teste e2e com `context.setOffline`: calcular, trocar vidro, "Usar no orçamento" sem conexão, e verificar o valor, CA-1 a CA-4, FR-010 e FR-016, em `vidro-app/e2e/calculadora.spec.ts`

### Implementação

- [x] T017 [P] [C1] Leitura da lista de vidros (base local da HU-22 e atualização online pela rota de materiais da HU-06), com data da última atualização, em `vidro-app/src/lib/calculadora/vidros.ts` (FR-008, FR-010)
- [x] T018 [C1] `FormularioCalculadora` com campos de medida (teclado decimal), quantidade (teclado inteiro), seleção de vidro e mensagens por campo, portado de `Calc` do protótipo (`vidro-docs/prototipo/components/Screens.tsx`), em `vidro-app/src/components/calculadora/FormularioCalculadora.tsx` (FR-001, FR-005, FR-007)
- [x] T019 [C1] `ResultadoCalculadora` com formatação em R$ e m², separador de milhar e texto "Preencha as medidas para ver o resultado.", em `vidro-app/src/components/calculadora/ResultadoCalculadora.tsx` (FR-002, FR-003, FR-015)
- [x] T020 [C1] Página `vidro-app/src/app/sistema/calculadora/page.tsx` ligando entradas, `calcularVidro` e resultado, recalculando a cada alteração (FR-006, FR-016)
- [x] T021 [C2] Avisos de conexão e de falta de vidro na tela (offline, sem lista local, sem vidro cadastrado) em `vidro-app/src/components/calculadora/FormularioCalculadora.tsx` (FR-010, FR-012)
- [ ] T022 [C3] Função e botão "Usar no orçamento" que monta `/sistema/orcamentos/novo?largura=...&altura=...&quantidade=...&material=...` e, offline, cria o rascunho local, em `vidro-app/src/lib/calculadora/usar.ts` (FR-009, FR-011)
- [x] T023 Entradas de navegação: item "Calc." na barra inferior e menu lateral e atalho "Calculadora" no Início, como no protótipo, em `vidro-app/src/components/AppShell.tsx` e `vidro-app/src/app/sistema/page.tsx`

## Fase 3: Acabamento

- [x] T024 [P] Conferir a tela em 320, 390 e 820 px e desktop, sem rolagem horizontal, resultado grande (C7) sem estourar a largura e alvos de toque confortáveis (SC-004, FR-015)
- [ ] T025 Executar o roteiro de `quickstart.md`, inclusive modo avião, e registrar no pull request (SC-001, SC-003, SC-005)
- [ ] T026 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- HU-01 concluída antes de T020; HU-06 antes de T017; HU-22 antes de T014 completo e de T025.
- T001 a T003 antes de T004; T005 e T006 antes de T007; T008 antes de T009.
- Testes T011 a T016 antes da implementação T017 a T023; T007 e T009 antes de T018 a T020.
- T017 antes de T020; T022 depende de T020; a HU-11 passa a ler os parâmetros do endereço e a estender `CalculoVidro` (registrado em `analise.md`).
- T024 a T026 por último.
