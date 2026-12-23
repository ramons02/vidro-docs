# Tarefas: HU-17 Gerar o plano de corte

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/plano-corte.md](./contracts/plano-corte.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende de HU-12 (lista de corte por item), HU-15 (orçamento Aprovado e relatório) e HU-07 (linha). Base `vidro-api/src/main/java/br/com/artevidros/` abreviada como `API/`.

## Fase 1: Base de dados

- [ ] T001 Criar `vidro-api/src/main/resources/db/migration/V17_1__criar_parametros_producao.sql` (data-model.md), FR-007
- [ ] T002 Criar `vidro-api/src/main/resources/db/migration/V17_2__criar_envios_plano_corte.sql`, FR-015

## Fase 2: Testes primeiro (Cenários 1 a 4)

- [ ] T003 [P] [C1] Teste do encaixe com o caso de referência (marco 200, 200, 120, 120 em 2 barras de 520,6 e 120,0; travessas 8 x 53 em 1 barra de 426,1; montantes 8 x 116 em 2 barras de 581,2 e 348,6), FR-004, CA-3 e SC-002, em `vidro-api/src/test/java/br/com/artevidros/planocorte/EncaixeBarrasTest.java`
- [ ] T004 [P] [C1] Teste de ordem decrescente e do first-fit (peça pequena preenche barra anterior com espaço), FR-004 e CA-3, em `.../planocorte/EncaixeOrdemTest.java`
- [ ] T005 [P] [C1] Teste do limite da perda de serra (300 e 300 em barras separadas com serra 0,3; na mesma barra com serra 0), FR-004 e FR-007, em `.../planocorte/EncaixeSerraTest.java`
- [ ] T006 [P] [C1] Teste de uso mais sobra igual ao comprimento da barra em todos os casos e de conservação do número de peças, SC-004, em `.../planocorte/EncaixePropriedadesTest.java`
- [ ] T007 [P] [C1] Teste de peça maior que a barra (fora das barras, aviso, `podeEnviar` falso), FR-008, em `.../planocorte/PecaForaDaBarraTest.java`
- [ ] T008 [P] [C1] Teste de determinismo e desempate pela ordem do item e da peça, FR-010, em `.../planocorte/EncaixeDeterminismoTest.java`
- [ ] T009 [P] [C1] Teste de agrupamento por perfil e cor, compartilhamento entre itens e quantidade total da HU-12 usada sem multiplicar de novo, FR-003 e FR-014, CA-2, em `.../planocorte/AgrupamentoTest.java`
- [ ] T010 [P] [C1] Teste de totais: perfil em metros (19,92), barras (5) e folgas por linha usada, FR-002 e CA-1, em `.../planocorte/TotaisPlanoTest.java`
- [ ] T011 [P] [C1] Teste dos ângulos por peça (45° / 45° no marco com meia esquadria, 90° / 90° nas folhas), FR-005 e CA-4, em `.../planocorte/AngulosTest.java`
- [ ] T012 [P] [C1] Teste de arredondamento `HALF_UP` e de ausência de `double` e `float`, FR-006 e SC-005, em `.../planocorte/SemPontoFlutuanteTest.java`
- [ ] T013 [P] [C4] Teste do `GET` com orçamento Aprovado, não Aprovado (422), sem esquadria (422) e inexistente (404), FR-001, em `.../planocorte/PlanoCorteControllerTest.java`
- [ ] T014 [P] [C1] Teste de recálculo ao mudar itens e parâmetros, FR-011, em `.../planocorte/RecalculoTest.java`
- [ ] T015 [P] [C2] Teste do PDF (mesmas barras e peças da tela) e do registro de envio com `podeEnviar` verdadeiro e falso, FR-009, FR-015 e CA-5, em `.../planocorte/PdfEEnvioTest.java`
- [ ] T016 [P] [C3] Teste dos parâmetros: `GET`, `PUT` válido e valores fora do limite, FR-007, em `.../planocorte/ParametrosProducaoTest.java`
- [ ] T017 [P] [C1] Teste de segurança: rotas exigem Administrador e nenhum dado do cliente em log, FR-013, em `.../planocorte/SegurancaTest.java` e inclusão no `ControllersProtegidosTest`
- [ ] T018 [P] Teste de repositório com Testcontainers: restrições `CHECK` dos parâmetros e registro único, FR-007, em `.../planocorte/MigracoesTest.java`

## Fase 3: Implementação da API

- [ ] T019 [C1] Adaptador de entrada que lê `orcamento_item_cortes` e `orcamento_itens_esquadria` (HU-12, só registros ativos de itens ativos do orçamento) e produz `PecaCorte` com perfil, cor, ângulo e ordem, FR-003 e FR-014, em `API/business/planocorte/PecaCorteAdaptador.java`
- [ ] T020 [C1] `EncaixeBarrasService` puro com `BigDecimal`, first-fit decrescente e perda de serra, FR-004, FR-006, FR-008 e FR-010, em `API/business/planocorte/EncaixeBarrasService.java`
- [ ] T021 [P] [C3] `ParametrosProducaoModel`, repositório, serviço e controlador (`GET` e `PUT`) com `@PreAuthorize("hasRole('ADMIN')")`, FR-007 e FR-013, em `API/business/planocorte/`
- [ ] T022 [C1] `PlanoCorteService` (totais, folgas por linha usada, avisos, `podeEnviar`), FR-001, FR-002 e FR-011, em `API/business/planocorte/PlanoCorteService.java`
- [ ] T023 [C2] `PlanoCortePdf` com Apache PDFBox 3, logo, textos e formatos pt-BR de FR-013, em `API/business/planocorte/PlanoCortePdf.java`, FR-009
- [ ] T024 [C1] `PlanoCorteController` com `@PreAuthorize("hasRole('ADMIN')")` na classe e rotas `GET`, `POST pdf` e `POST envios` em `ApiResponse`, em `API/business/planocorte/PlanoCorteController.java`
- [ ] T025 [P] [C2] `EnvioPlanoCorteModel` e repositório, histórico de envios, FR-015, em `API/business/planocorte/`

**Ponto de verificação**: `mvn test` verde; `curl` do quickstart devolve 5 barras e 19,92 m.

## Fase 4: App (Cenários 1 a 4)

### Testes primeiro

- [ ] T026 [P] [C3] Teste do formulário de parâmetros (limites de barra e serra), FR-007, em `vidro-app/src/tests/ParametrosCorte.test.tsx`
- [ ] T027 [P] [C2] Teste do aviso de falta de conexão e do botão desabilitado durante o envio, FR-012, em `vidro-app/src/tests/PlanoCorte.test.tsx`
- [ ] T028 [P] [C1] Teste e2e: abrir o plano, conferir barras e ângulos, mudar a serra, enviar, CA-1 a CA-5, em `vidro-app/e2e/plano-corte.spec.ts`

### Implementação

- [ ] T029 [P] Cliente da API do plano de corte em `vidro-app/src/lib/planoCorte/api.ts`
- [ ] T030 [C1] Aba "Plano de corte" (porte de `prototipo/components/Screens2.tsx`, aba `corte`) com cartão de folgas, grupos por perfil e tabela de peças com ângulo, CA-1, CA-2, CA-4 e FR-013, em `vidro-app/src/components/relatorio/PlanoCorte.tsx`
- [ ] T031 [C1] Desenho proporcional da barra com uso e sobra em cm, CA-3, em `vidro-app/src/components/relatorio/BarraCorte.tsx`
- [ ] T032 [C3] Cartão "Parâmetros de corte" (barra e perda de serra) em `vidro-app/src/components/relatorio/ParametrosCorte.tsx`, FR-007
- [ ] T033 [C2] Botão "Enviar plano de corte": download ou compartilhamento do PDF, registro do envio, histórico e aviso sem conexão, FR-009, FR-012 e FR-015, em `vidro-app/src/components/relatorio/PlanoCorte.tsx`
- [ ] T034 [C4] Estados vazios e de bloqueio (sem esquadria, peça maior que a barra), FR-001 e FR-008, em `PlanoCorte.tsx`
- [ ] T035 [C1] Registrar a aba em `abasRelatorio` no lugar de "Disponível em breve." (HU-15), CA-1, em `vidro-app/src/lib/orcamentos/relatorio/abas.ts`

## Fase 5: Verificação e acabamento

- [ ] T036 [P] Conferir a aba em 320, 390 e 820 px e desktop, sem rolagem horizontal, incluindo a barra desenhada, SC-003
- [ ] T037 Executar o `quickstart.md` completo e medir a abertura da aba com 20 itens, SC-001, registrando no pull request
- [ ] T038 Rodar a checagem de tipos (`tsc` sem emissão de arquivos), build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a ferramenta geradora)

## Dependências

- T001 e T002 antes de T018, T021 e T025.
- Testes T003 a T018 antes da implementação T019 a T025.
- T019 antes de T020 e T022; T020 antes de T022; T022 antes de T023 e T024; T024 antes de T029.
- T029 antes de T030 a T035; T035 depois de T030; T038 por último.
