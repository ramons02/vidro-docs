# Tarefas: HU-16 Gerar o projeto para têmpera

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/projeto-tempera.md](./contracts/projeto-tempera.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende de HU-06, HU-07, HU-11, HU-12, HU-15 e HU-21 (tabelas `materiais`, `linhas_aluminio`, `orcamentos`, `orcamento_itens`, `orcamento_itens_esquadria`, `fornecedores`). Caminhos usam os repositórios irmãos de `Artes_Vidros`; base `vidro-api/src/main/java/br/com/artevidros/` abreviada como `API/`.

## Fase 1: Base de dados e parâmetros

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V16_1__adicionar_folgas_de_vidro_em_linhas.sql` (folgas em `linhas_aluminio`, espessura e temperado em `materiais`, data-model.md), FR-004 e FR-007
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V16_2__criar_projeto_tempera_itens.sql`, FR-006 e FR-015
- [x] T003 Criar `vidro-api/src/main/resources/db/migration/V16_3__criar_envios_tempera.sql`, FR-014
- [x] T004 [C4] Estender `LinhaAluminioModel`, `LinhaAluminioRequest`, `LinhaAluminioDTO` e `LinhaAluminioValidation` com `descontoVidroLarguraCm` e `descontoVidroAlturaCm` (não negativos, uma casa decimal) em `API/business/linhas/`, FR-004
- [x] T005 [P] [C4] Estender `MaterialModel`, `MaterialRequest`, `MaterialDTO` e `MaterialValidation` com `espessuraMm` (2 a 30, só categoria Vidro) e `temperado` em `API/business/materiais/`, FR-007

## Fase 2: Testes primeiro (Cenários 1, 2, 3 e 4)

- [x] T006 [P] [C1] Teste do cálculo de vidro da esquadria para 1, 2, 3 e 4 folhas com o caso de referência (vão 200 x 120, 4 folhas, trespasse 3, desconto 4, folgas 6 e 7 resulta em 4 peças de 47,0 x 109,0), FR-003 e SC-002, em `vidro-api/src/test/java/br/com/artevidros/projetotempera/CalculoVidroTest.java`
- [x] T007 [P] [C1] Teste de divisão não exata e arredondamento `HALF_UP` (vão 125, 3 folhas, trespasse 3,5) e de área total em 2 casas, FR-005 e SC-002, em `.../projetotempera/CalculoVidroArredondamentoTest.java`
- [x] T008 [P] [C1] Teste de folga zero e de folga maior que a folha (erro "Folga maior que a folha"), FR-003, em `.../projetotempera/CalculoVidroFolgaTest.java`
- [x] T009 [P] [C1] Teste de vidro avulso e de quantidade do item maior que 1 (folhas vezes quantidade), FR-002, em `.../projetotempera/CalculoVidroAvulsoTest.java`
- [x] T010 [P] [C1] Teste de arquitetura: nenhum `double` ou `float` nas classes de cálculo, SC-005, em `.../projetotempera/SemPontoFlutuanteTest.java`
- [x] T011 [P] [C1] Teste de filtro de vidro temperado e contagem de itens fora, FR-007 e CA-1, em `.../projetotempera/FiltroTemperadoTest.java`
- [x] T012 [P] [C4] Teste de linha sem folgas: aviso, `podeEnviar` falso e bloqueio do envio, FR-004, em `.../projetotempera/LinhaSemFolgaTest.java`
- [x] T013 [P] [C1] Teste de agrupamento por fornecedor, grupo "Sem fornecedor" e áreas por grupo e total, FR-008 e CA-2, em `.../projetotempera/AgrupamentoFornecedorTest.java`
- [x] T014 [P] [C1] Teste do `GET` com orçamento Aprovado, não Aprovado (422) e inexistente (404), FR-001 e CA-1, em `.../projetotempera/ProjetoTemperaControllerTest.java`
- [x] T015 [P] [C1] Teste de montagem a cada abertura: troca de fornecedor do material e item inativo refletem; lapidação e furos do item permanecem, FR-010 e CA-4, em `.../projetotempera/RecalculoTest.java`
- [x] T016 [P] [C2] Teste do `PUT` de lapidação e furos (válidos, diâmetro ausente, quantidade fora de 0 a 50, item inválido), FR-006 e CA-2, em `.../projetotempera/ItemLapidacaoTest.java`
- [x] T017 [P] [C3] Teste do PDF (todas as peças e a mesma área total da tela) e do registro de envio por canal, FR-009, FR-014, CA-3 e SC-004, em `.../projetotempera/PdfEEnvioTest.java`
- [x] T018 [P] [C1] Teste de segurança: rotas exigem Administrador e nenhum dado do cliente aparece em log, FR-012, em `.../projetotempera/SemDadoClienteEmLogTest.java` e inclusão no `ControllersProtegidosTest`
- [x] T019 [P] [C4] Teste de repositório com Testcontainers: `CHECK` de folgas negativas, de furos sem diâmetro e de espessura e temperado fora da categoria Vidro, FR-004, FR-006 e FR-007, em `.../projetotempera/MigracoesTest.java`
- [x] T020 [P] [C4] Teste das folgas guardadas: guarda na primeira abertura, linha alterada depois não muda o projeto, preenchimento tardio quando a linha ganha folgas, "Atualizar folgas da linha" antes do envio e 409 depois do envio, FR-015 e SC-006, em `.../projetotempera/FolgasGuardadasTest.java`
- [x] T021 [P] [C4] Teste de validação de materiais: espessura fora de 2 a 30, espessura ou temperado em categoria diferente de Vidro, FR-007, em `.../projetotempera/MaterialAtributosVidroTest.java`

## Fase 3: Implementação da API

- [x] T022 [C1] `CalculoVidroService` puro com `BigDecimal`, escala 6 na divisão e `HALF_UP` a 1 casa, reutilizando o `CalculoEsquadria` da HU-12 com os parâmetros guardados no item, FR-003 e FR-005, em `API/business/projetotempera/CalculoVidroService.java`
- [x] T023 [P] [C2] `ProjetoTemperaItemModel`, `EnvioTemperaModel`, enums `Lapidacao` e `CanalEnvio` e repositórios com `JdbcTemplate` em `API/business/projetotempera/`
- [x] T024 [C1] `ProjetoTemperaService`: monta a lista, filtra temperado, agrupa por fornecedor, junta lapidação, furos e folgas guardadas, calcula `podeEnviar`, FR-001, FR-007, FR-008, FR-010 e FR-015, em `API/business/projetotempera/ProjetoTemperaService.java`
- [x] T025 [C4] Ação "atualizar folgas" com bloqueio após envio, FR-015, em `ProjetoTemperaService.java`
- [x] T026 [C3] `ProjetoTemperaPdf` com Apache PDFBox 3, logo e dados da Arte Vidros, textos em português e formatos de FR-013, em `API/business/projetotempera/ProjetoTemperaPdf.java`, FR-009
- [x] T027 [C1] `ProjetoTemperaController` com `@PreAuthorize("hasRole('ADMIN')")` na classe e rotas `GET`, `PUT`, `POST atualizar-folgas`, `POST pdf` e `POST envios` em `ApiResponse`, FR-012, em `API/business/projetotempera/ProjetoTemperaController.java`
- [x] T028 [C3] Registro de envios e validação de canal e fornecedor, FR-009 e FR-014, em `ProjetoTemperaService.java`

**Ponto de verificação**: `mvn test` verde; `curl` do quickstart devolve 3,65 m².

## Fase 4: App (Cenários 1 a 4)

### Testes primeiro

- [x] T029 [P] [C2] Teste do formulário de lapidação (diâmetro obrigatório com furos), FR-006, em `vidro-app/src/tests/LapidacaoForm.test.tsx`
- [x] T030 [P] [C3] Teste do aviso "Sem conexão. Conecte-se para enviar.", do botão desabilitado durante o envio e do botão "Atualizar folgas da linha" desabilitado após envio, FR-011 e FR-015, em `vidro-app/src/tests/ProjetoTempera.test.tsx`
- [x] T031 [P] [C1] Teste e2e: abrir aba, editar furos, atualizar folgas, enviar por PDF e WhatsApp, CA-1 a CA-4, em `vidro-app/e2e/projeto-tempera.spec.ts`

### Implementação

- [x] T032 [P] Cliente da API do projeto para têmpera em `vidro-app/src/lib/projetoTempera/api.ts`
- [x] T033 [C1] Aba "Projeto p/ têmpera" (porte de `prototipo/components/Screens2.tsx`, aba `tempera`) com tabela por fornecedor, avisos e área total, CA-1, CA-2 e FR-013 (cm com vírgula, m², dd/mm/aaaa), em `vidro-app/src/components/relatorio/ProjetoTempera.tsx`
- [x] T034 [C2] Formulário de lapidação e furos por item em `vidro-app/src/components/relatorio/LapidacaoForm.tsx`, FR-006
- [x] T035 [C3] Botão "Enviar para a têmpera": escolha do fornecedor e do canal, download ou compartilhamento do PDF, `wa.me` com mensagem pronta e registro do envio, FR-009, em `vidro-app/src/components/relatorio/ProjetoTempera.tsx`
- [x] T036 [P] [C3] Histórico de envios na aba, FR-014, em `vidro-app/src/components/relatorio/ProjetoTempera.tsx`
- [x] T037 [C4] Campos de folga de vidro (largura e altura) no formulário de linhas, FR-004, em `vidro-app/src/components/linhas/LinhaForm.tsx`
- [x] T038 [C4] Campos espessura (mm) e "Temperado" no formulário de materiais, visíveis só para a categoria Vidro, FR-007, em `vidro-app/src/components/materiais/MaterialForm.tsx`
- [x] T039 [C4] Exibir as folgas usadas por item e o botão "Atualizar folgas da linha", FR-015, em `vidro-app/src/components/relatorio/ProjetoTempera.tsx`
- [x] T040 [C1] Registrar a aba em `abasRelatorio` no lugar de "Disponível em breve." (HU-15), CA-1, em `vidro-app/src/lib/orcamentos/relatorio/abas.ts`
- [x] T041 [C3] Aviso de falta de conexão preservando o que foi digitado, FR-011, em `ProjetoTempera.tsx` e `LapidacaoForm.tsx`

## Fase 5: Verificação e acabamento

- [x] T042 [P] Conferir aba e formulário em 320, 390 e 820 px e desktop, sem rolagem horizontal, SC-003
- [ ] T043 Executar o `quickstart.md` completo e medir o tempo da aba com 20 itens, SC-001, registrando no pull request (pendente: precisa da API implantada com dados reais; o fornecedor do material depende da HU-21 e o uso offline da HU-22)
- [ ] T044 Rodar a checagem de tipos (`tsc` sem emissão de arquivos), build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a ferramenta geradora)

## Dependências

- T001 a T003 antes de T019 e T023; T004 antes de T012 e T037; T005 antes de T021 e T038.
- Testes T006 a T021 antes da implementação T022 a T028.
- T022 antes de T024; T024 antes de T025, T026 e T028; T027 depois de T024 a T026; T027 antes de T032.
- T032 antes de T033 a T041; T040 depois de T033; T044 por último.
