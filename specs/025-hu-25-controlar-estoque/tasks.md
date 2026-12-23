# Tarefas: HU-25 Controlar o estoque

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/estoque.md](./contracts/estoque.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: a API (HU-01) e o cadastro de materiais e fornecedores (HU-06 e HU-21) já existem quando esta HU for implementada. Os caminhos usam os repositórios irmãos de `Artes_Vidros`; `BR` abrevia `vidro-api/src/main/java/br/com/artevidros` e `TS` abrevia `vidro-api/src/test/java/br/com/artevidros`.

## Fase 1: Base da API

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V25_1__criar_estoque_itens.sql` (data-model.md, FR-013)
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V25_2__criar_estoque_movimentos.sql` (data-model.md, FR-013)
- [x] T003 [P] Gerar o esqueleto do módulo com a skill `java-arquitetura` em `BR/business/estoque/` (Model, DTO, Request, Mapper, Repository, Service, Validation, Controller)

## Fase 2: Regra de estoque na API (Cenários 1 a 4)

### Testes primeiro

- [x] T004 [P] [C2] Teste de validação de quantidade por unidade (maior que zero, `m²` até 3 casas, `un`/`kit`/`barra` inteiras), FR-005, em `TS/estoque/QuantidadeValidationTest.java`
- [x] T005 [P] [C2] Teste de entrada e saída: atualiza a quantidade e guarda o movimento com data, tipo, saldo após e usuário, FR-003 e CA-2, em `TS/estoque/MovimentoServiceTest.java`
- [x] T006 [P] [C2] Teste de data do movimento (padrão hoje, futura recusada), FR-004, em `TS/estoque/MovimentoDataTest.java`
- [x] T007 [P] [C2] Teste de saída maior que o saldo: 422 com "Saída maior que o estoque. Disponível: N <unidade>." e saldo inalterado, FR-006 e CA-4, em `TS/estoque/SaidaNegativaTest.java`
- [x] T008 [P] [C2] Teste de concorrência com Testcontainers: duas saídas simultâneas que excedem o saldo, só uma passa, FR-006 e SC-002, em `TS/estoque/ConcorrenciaSaidaTest.java`
- [x] T009 [P] [C1] Teste de listagem com nome, unidade, fornecedor, quantidade e mínimo, busca por nome e filtro "somente baixos", FR-001, FR-002 e CA-1, em `TS/estoque/ListagemEstoqueTest.java`
- [x] T010 [P] [C1] Teste da regra "Baixo" (mínimo maior que zero e quantidade menor ou igual) e do resumo `itensBaixos`, FR-007 e CA-3, em `TS/estoque/BaixoResumoTest.java`
- [x] T011 [P] [C3] Teste de adicionar item: sucesso, material duplicado (409), inexistente (404) e inativo (422), entrada em material inativo recusada, FR-008, em `TS/estoque/ItemEstoqueTest.java`
- [x] T012 [P] [C3] Teste de alterar mínimo e inativar e reativar item sem apagar movimentos, FR-009, em `TS/estoque/ItemAtualizacaoTest.java`
- [x] T013 [P] [C4] Teste de histórico (ordem do mais recente ao mais antigo, saldo após) e de imutabilidade (sem rota de editar ou apagar movimento), FR-010, em `TS/estoque/HistoricoTest.java`
- [x] T014 [P] Teste de repositório: restrição `CHECK` impede quantidade negativa e a soma de entradas menos saídas é igual à quantidade, FR-013 e SC-004, em `TS/estoque/EstoqueRepositoryTest.java`
- [x] T015 [P] Atualizar `TS/ControllersProtegidosTest.java` para incluir `EstoqueController` e as rotas herdadas, FR-014

### Implementação

- [x] T016 `EstoqueItemModel` e `EstoqueMovimentoModel` com `BigDecimal` e enum `TipoMovimento` em `BR/business/estoque/` (FR-013)
- [x] T017 `EstoqueRepository` com `JdbcTemplate`: consultas com junção a `materiais` e `fornecedores`, atualização atômica condicional de saldo (`UPDATE ... WHERE quantidade >= :q RETURNING`) e inserção do movimento na mesma transação, em `BR/business/estoque/EstoqueRepository.java` (FR-003, FR-006)
- [x] T018 `EstoqueValidation`: quantidade por unidade e data não futura, em `BR/business/estoque/EstoqueValidation.java` (FR-004, FR-005)
- [x] T019 `EstoqueService`: listar, resumo, adicionar item, alterar mínimo, registrar movimento, histórico, cálculo de `baixo`, sem baixa automática pelo plano de corte, em `BR/business/estoque/EstoqueService.java` (FR-001, FR-007, FR-008, FR-009, FR-010, FR-011)
- [x] T020 `EstoqueController` com `@PreAuthorize("hasRole('ADMIN')")` na classe, envelope `ApiResponse` e rotas do contrato, em `BR/business/estoque/EstoqueController.java` (FR-014)
- [x] T021 Mapear 409 e 422 de estoque no `GlobalExceptionHandler` com as mensagens do contrato, em `BR/core/exception/GlobalExceptionHandler.java` (CA-4)

**Ponto de verificação**: `mvn test` verde; entrada, saída e recusa funcionam por `curl`.

## Fase 3: App, tela de estoque (Cenários 1 a 4)

### Testes primeiro

- [ ] T022 [P] [C1] Teste da lista: marca "Baixo", aviso do topo no singular e no plural e ausência do aviso sem itens baixos, FR-007 e CA-3, em `vidro-app/src/tests/EstoqueLista.test.tsx`
- [ ] T023 [P] [C2] Teste de `quantidade.ts`: vírgula decimal, unidade inteira e recusa de zero ou negativo, FR-005, em `vidro-app/src/tests/quantidade.test.ts`
- [ ] T024 [P] [C2] Teste do formulário de movimento: botão desabilitado durante o envio (toque duplo), mensagem de saldo insuficiente e aviso "Sem conexão. O estoque exige conexão.", FR-006 e FR-012, em `vidro-app/src/tests/MovimentoForm.test.tsx`
- [ ] T025 [P] [C1] Teste e2e: listar, adicionar item, entrada, saída, saída maior que o saldo, histórico e inativar, CA-1 a CA-4, em `vidro-app/e2e/estoque.spec.ts`

### Implementação

- [ ] T026 [P] Cliente da API de estoque em `vidro-app/src/lib/estoque/api.ts` (FR-001 a FR-010)
- [ ] T027 [P] Conversão e validação de quantidade (vírgula decimal, inteiros por unidade) em `vidro-app/src/lib/estoque/quantidade.ts` (FR-005)
- [ ] T028 [C1] `EstoqueLista.tsx` portando a tela `Estoque` do protótipo (`vidro-docs/prototipo/components/Screens2.tsx`): busca, filtro de baixos, marca "Baixo" e aviso do topo, em `vidro-app/src/components/estoque/EstoqueLista.tsx` (CA-1, CA-3, FR-002, FR-007)
- [ ] T029 [C2] `MovimentoForm.tsx` (tipo, quantidade, data de hoje por padrão, observação) em `vidro-app/src/components/estoque/MovimentoForm.tsx` (CA-2, CA-4, FR-003, FR-004)
- [ ] T030 [C3] `ItemEstoqueForm.tsx` (escolher material ativo, mínimo, alterar mínimo, inativar) em `vidro-app/src/components/estoque/ItemEstoqueForm.tsx` (FR-008, FR-009)
- [ ] T031 [C4] `HistoricoMovimentos.tsx` em `vidro-app/src/components/estoque/HistoricoMovimentos.tsx` (FR-010)
- [ ] T032 Rota `vidro-app/src/app/sistema/estoque/page.tsx` e entrada "Estoque" no menu Mais (`vidro-app/src/components/AppShell.tsx`)
- [ ] T033 Estado offline: aviso, ações desabilitadas e service worker sem cache de `/api/estoque`, em `vidro-app/src/components/estoque/EstoqueLista.tsx` e na configuração do PWA (FR-012, FR-015)
- [ ] T034 [P] Conferir tela, formulários e histórico em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque confortáveis (SC-003)

## Fase 4: Verificação e acabamento

- [ ] T035 Medir SC-001 (registrar movimento em até 30 s) e SC-005 (500 itens em até 2 s em 4G) e registrar o resultado no pull request
- [ ] T036 Executar o roteiro de `quickstart.md` completo
- [ ] T037 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem assinatura de ferramentas, FR-015)

## Fase: Contratos com outras HUs

- [x] T038 [P] Teste de `VinculoMaterialVerificador` (HU-06): material com item de estoque responde "em uso", em `vidro-api/src/test/java/br/com/artevidros/estoque/VinculoMaterialTest.java`
- [x] T039 Implementar `VinculoMaterialVerificador` consultando `estoque_itens.material_id` em `vidro-api/src/main/java/br/com/artevidros/business/estoque/vinculo/`

---

## Dependências

- T001 antes de T002; T001 e T002 antes de T017; T003 antes de T016 a T020.
- Testes T004 a T015 antes da implementação T016 a T021.
- T020 antes de T026; testes T022 a T025 antes de T026 a T033.
- T027 antes de T029; T032 depende de T028 a T031; T036 e T037 por último.
