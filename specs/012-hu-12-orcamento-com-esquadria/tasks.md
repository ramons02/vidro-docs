# Tarefas: HU-12 Montar orçamento com esquadria de alumínio

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/esquadrias.md](./contracts/esquadrias.md), [research.md](./research.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-11 (orçamento e itens) e das HUs 07 a 09 (linhas e tipologias). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Cálculo crítico (testes primeiro, Cenários 2, 3 e 4)

- [x] T001 [P] [C2] Criar `vidro-api/src/test/resources/calculo/vetores-esquadria.json` com V1 a V8 de `research.md` D2 (FR-016, SC-001)
- [x] T002 [P] [C2] Teste de marco e folhas: quantidades, medidas e ângulos de V1, V2, V5 e V6 (marco 45/45 e 90/90), em `vidro-api/src/test/java/br/com/artevidros/orcamentos/calculo/CalculoEsquadriaCortesTest.java` (FR-002, FR-003, FR-004, CA-2, CA-3)
- [x] T003 [P] [C2] Teste de arredondamento das peças: 36,3 (V3) e 53,3 em HALF_UP (V4), em `.../calculo/CalculoEsquadriaArredondamentoTest.java` (FR-009)
- [x] T004 [P] [C3] Teste de metros de perfil e valor do item: V1 (19,92 m; 756,96; 1.668,96) e V2 (23,92 m; 1.243,84; 2.503,84), em `.../calculo/CalculoEsquadriaValorTest.java` (FR-005, FR-006, FR-009, CA-4, CA-5)
- [x] T005 [P] [C4] Teste da troca de linha: V8 recalcula medidas, metros e valor com os parâmetros da nova linha, e da precedência entre linha e tipologia, em `.../calculo/CalculoEsquadriaTrocaLinhaTest.java` (FR-007, CA-6)
- [x] T006 [P] [C2] Teste do erro de altura menor ou igual ao desconto (V7), em `.../calculo/CalculoEsquadriaLimitesTest.java` (FR-011)
- [x] T007 [P] [C2] Teste de varredura: nenhum valor de trespasse, desconto ou preço fixo no código de produção e uso exclusivo de `BigDecimal`, em `.../calculo/SemParametroFixoTest.java` (FR-008, SC-005)
- [x] T008 Implementar `ParametrosEsquadria` e `CalculoEsquadria` (classes puras) em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/calculo/` (FR-002 a FR-009)
- [x] T009 [P] [C2] Copiar o arquivo para `vidro-app/src/tests/fixtures/vetores-esquadria.json` e criar o teste de igualdade dos dois arquivos em `vidro-app/src/tests/fixtures/vetores-esquadria.test.ts` (SC-001)
- [x] T010 [P] [C2] Teste Vitest de `calculoEsquadria` com os mesmos vetores em `vidro-app/src/tests/calculoEsquadria.test.ts` (FR-002 a FR-009, FR-016, SC-001)
- [x] T011 [C2] Implementar `vidro-app/src/lib/orcamentos/calculoEsquadria.ts` com `decimal.js`, reutilizando `listaDeCorte` da HU-09 (`vidro-app/src/lib/esquadria/listaCorte.ts`) em vez de reescrever as fórmulas das peças (FR-009)

**Ponto de verificação**: vetores V1 a V8 verdes na API e no app, com resultado idêntico.

## Fase 2: API (Cenários 1, 3 e 4)

### Testes primeiro

- [x] T012 [P] [C1] Teste de item ESQUADRIA no POST e PUT: bloco `esquadria` obrigatório, tipologia só de alumínio, linha e cor ativas, em `vidro-api/src/test/java/br/com/artevidros/orcamentos/esquadria/ItemEsquadriaApiTest.java` (FR-001, FR-012, FR-013, CA-1)
- [x] T013 [P] [C3] Teste de gravação: cortes, `perfil_total_m`, `valor_perfil` e `valor_item` conferem com V1, e cortes antigos ficam inativos ao recalcular, em `.../esquadria/GravarEsquadriaTest.java` (FR-005, FR-006, CA-4, CA-5)
- [x] T014 [P] [C4] Teste de snapshot: depois de `congelar`, mudar preço, trespasse ou desconto da linha não altera o orçamento (FR-010, SC-004), em `.../esquadria/CongelarEsquadriaTest.java`
- [x] T015 [P] [C1] Teste de precedência linha e tipologia e de troca de linha pela API (FR-007, CA-6), em `.../esquadria/PrecedenciaLinhaTest.java`
- [x] T016 [P] [C1] Teste de `CorAluminioController`: lista só cores ativas e exige Administrador, inclusive em `ControllersProtegidosTest` (FR-012, FR-015), em `.../cores/CorAluminioControllerTest.java`
- [x] T017 [P] [C2] Teste de que a API ignora cortes e valores enviados pelo cliente e não registra medidas em log (FR-015), em `.../esquadria/RecalculoEsquadriaTest.java`

### Implementação

- [x] T018 Criar `vidro-api/src/main/resources/db/migration/V12_1__criar_cores_aluminio.sql` (data-model.md)
- [x] T019 Criar `.../db/migration/V12_2__criar_orcamento_itens_esquadria.sql` (data-model.md)
- [x] T020 Criar `.../db/migration/V12_3__criar_orcamento_item_cortes.sql` (data-model.md)
- [x] T021 [P] Módulo `business/cores` (Model, DTO, Repository, Service, Controller somente leitura com `@PreAuthorize("hasRole('ADMIN')")`) em `vidro-api/src/main/java/br/com/artevidros/business/cores/` (FR-012, FR-015)
- [x] T022 [P] Modelos `ItemEsquadriaModel` e `CorteModel` e `EsquadriaRepository` (JdbcTemplate) em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/esquadria/` (FR-010)
- [x] T023 `EsquadriaValidation` com as mensagens do contrato (FR-011, FR-013) em `.../esquadria/EsquadriaValidation.java`
- [x] T024 `EsquadriaService`: resolver parâmetros por linha e tipologia, chamar `CalculoEsquadria`, gravar snapshot e cortes, em `.../esquadria/EsquadriaService.java` (FR-004, FR-007, FR-008, FR-010)
- [x] T025 Integrar a esquadria ao `OrcamentoService` e ao `OrcamentoMapper` (item ESQUADRIA, valor do vidro mais o do perfil, bloco `esquadria` no DTO) em `.../orcamentos/OrcamentoService.java` e `OrcamentoMapper.java` (FR-006, FR-016)

**Ponto de verificação**: `mvn test` verde; PUT do quickstart devolve os valores de V1.

## Fase 3: App (Cenários 1 a 5)

### Testes primeiro

- [x] T026 [P] [C1] Teste do item: ao escolher "Esquadria de alumínio" aparecem tipologia, linha, cor e vidro, em `vidro-app/src/tests/orcamento/ItemEsquadria.test.tsx` (FR-001, CA-1)
- [x] T027 [P] [C2] Teste da `TabelaCorte`: peça, quantidade, medida e ângulo em pílulas, com os valores de V1, em `.../orcamento/TabelaCorte.test.tsx` (FR-002, FR-003, CA-2, CA-3)
- [x] T028 [P] [C3] Teste do rodapé do item: metros, linha, cor e valor de V1, em `.../orcamento/ItemEsquadria.test.tsx` (FR-005, FR-006, CA-4, CA-5)
- [x] T029 [P] [C4] Teste da troca de linha: recalcula a tabela e o valor, em `.../orcamento/TrocaLinha.test.tsx` (FR-007, CA-6)
- [x] T030 [P] [C5] Teste e2e offline: montar a esquadria sem rede com dados guardados e sincronizar, em `vidro-app/e2e/esquadria-offline.spec.ts` (FR-014)
- [x] T031 [P] [C3] Teste e2e de cobertura em 320, 390 e 820 px, sem rolagem horizontal, em `vidro-app/e2e/esquadria-layout.spec.ts` (SC-002, SC-003)

### Implementação

- [x] T032 [P] [C1] Guardar e ler linhas, tipologias de alumínio, cores e vidros para uso offline em `vidro-app/src/lib/orcamentos/parametros.ts`, integrado ao cache da HU-22 (FR-014)
- [x] T033 [C1] `ItemEsquadria` (tipologia, linha, cor, vidro, medidas, mensagens de erro) em `vidro-app/src/components/orcamento/ItemEsquadria.tsx`, portando `Screens.tsx` do protótipo (FR-001, FR-011, FR-012, CA-1)
- [x] T034 [C2] `TabelaCorte` com pílulas azul para 45° e verde para 90°, legível em 320 px, em `vidro-app/src/components/orcamento/TabelaCorte.tsx` (FR-002, FR-003, CA-2, CA-3)
- [x] T035 [C3] Rodapé do item com "Perfil total", linha, cor e valor do item; resumo do orçamento somando vidro e perfil, em `ItemEsquadria.tsx` e `ResumoOrcamento.tsx` (FR-005, FR-006, SC-002, CA-4, CA-5)
- [x] T036 [C4] Troca de linha e de tipologia com recálculo imediato e descarte dos campos ao voltar para vidro, em `ItemEsquadria.tsx` (FR-007, CA-6)
- [x] T037 [C5] Gravação do rascunho com o bloco `esquadria` e exibição dos valores do servidor após sincronizar em `vidro-app/src/lib/orcamentos/api.ts` e `local.ts` (FR-014, FR-010)

## Fase 4: Acabamento

- [x] T038 [P] Conferir 320, 390 e 820 px e desktop, sem rolagem horizontal e alvos de toque confortáveis (SC-003)
- [ ] T039 Executar o roteiro de `quickstart.md`, inclusive offline e a conferência dos valores de V1, e registrar no pull request (SC-001, SC-002, SC-004)
- [ ] T040 Rodar `tsc --noEmit`, build do app, `mvn test` (vetores verdes) e abrir o pull request para a `dev` (sem emoji)

## Dependências

- T008 depende de T001 a T007; T011 depende de T009 e T010.
- Testes T012 a T017 antes de T018 a T025; T018 antes de T019 e T020; T024 depende de T008 e T022.
- Testes T026 a T031 antes de T032 a T037; T033 depende de T011 e T025.
- T038 a T040 por último.
