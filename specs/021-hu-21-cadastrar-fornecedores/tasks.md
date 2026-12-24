# Tarefas: HU-21 Cadastrar fornecedores

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/fornecedores.md](./contracts/fornecedores.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da base da API e do app (HU-01) e da tela e tabela de materiais (HU-06). Caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Banco e base do módulo

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V21_1__criar_fornecedores.sql` (data-model.md)
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V21_2__vincular_fornecedor_aos_materiais.sql` com a coluna e a FK em `materiais` e a `fk_envios_tempera_fornecedor` em `envios_tempera` (data-model.md)
- [x] T003 [P] Gerar o módulo `fornecedores` (Model, DTO, Request, Mapper, Repository, Service, Validation, Controller) com a skill `java-arquitetura` em `vidro-api/src/main/java/br/com/artevidros/business/fornecedores/` e criar o enum `CategoriaFornecedor` (nota: seguiu o padrão dos módulos existentes, sem rodar a skill)
- [x] T004 [P] Configurar teste de migração com Testcontainers em `vidro-api/src/test/java/br/com/artevidros/fornecedores/MigracaoFornecedoresTest.java` (tabelas, checks, índice único e `fk_envios_tempera_fornecedor`)

## Fase 2: API (Cenários 1 a 4)

### Testes primeiro

- [x] T005 [P] [C2] Teste de cadastro com sucesso e listagem ordenada por nome, FR-001, FR-002, CA-1, CA-2, em `vidro-api/src/test/java/br/com/artevidros/fornecedores/FornecedorCadastroTest.java`
- [x] T006 [P] [C2] Teste de validações (nome vazio, sem contato, telefone inválido, sem categoria, prazo fora de 0 a 365), FR-002, FR-011, CA-2, em `.../fornecedores/FornecedorValidacaoTest.java`
- [x] T007 [P] [C2] Teste de edição de todos os campos, FR-003, CA-2, em `.../fornecedores/FornecedorEdicaoTest.java`
- [x] T008 [P] [C2] Teste de nome único sem diferenciar maiúsculas e espaços, FR-004, em `.../fornecedores/FornecedorNomeUnicoTest.java`
- [x] T009 [P] [C3] Teste de vínculo e desvínculo no material, e recusa de fornecedor inativo ou inexistente, FR-005, FR-009, CA-3, em `.../fornecedores/VinculoMaterialTest.java`
- [x] T010 [P] [C4] Teste de remoção em uso por material e por envio de têmpera (409 com `podeInativar`) e sem uso (exclusão lógica), FR-006, FR-007, CA-4, SC-002, em `.../fornecedores/FornecedorRemocaoTest.java`
- [x] T011 [P] [C4] Teste de inativar, reativar, filtro `incluirInativos` e conflito de nome ao reativar, FR-008, FR-009, CA-4, em `.../fornecedores/FornecedorInativacaoTest.java`
- [x] T012 [P] Teste de que telefone e WhatsApp são gravados só com dígitos e não aparecem nos registros, FR-012, SC-004, em `.../fornecedores/FornecedorSemDadoEmLogTest.java`
- [x] T013 [P] Teste `ControllersProtegidosTest` incluindo `FornecedorController` (sem token 401, perfil errado 403, rotas herdadas), FR-010, em `vidro-api/src/test/java/br/com/artevidros/ControllersProtegidosTest.java`
- [x] T014 [P] Teste de `FornecedorService.buscarAtivosPorCategoria` e `contarUsos`, FR-015, em `.../fornecedores/FornecedorConsultaTest.java`
- [x] T015 [P] Teste de desempenho da listagem com 100 fornecedores, SC-005, em `.../fornecedores/FornecedorListaDesempenhoTest.java`

### Implementação

- [x] T016 `FornecedorModel`, `FornecedorRequest`, `FornecedorDTO` e `FornecedorMapper` (campos do data-model.md) em `vidro-api/src/main/java/br/com/artevidros/business/fornecedores/`
- [x] T017 `FornecedorValidation`: nome, contato, normalização para dígitos, prazo e categorias (FR-002, FR-011, FR-012)
- [x] T018 `FornecedorRepository` com `JdbcTemplate` (listar com filtros, categorias, existência de nome, `emUso` calculado por subconsulta na própria listagem, sem consulta por linha)
- [x] T019 `FornecedorUsoService` (material ativo e `envios_tempera`) e `FornecedorService` com remoção, inativação, reativação e consultas para HU-16 e HU-26 (FR-006 a FR-009, FR-015)
- [x] T020 `FornecedorController` em `/api/fornecedores` com `@PreAuthorize("hasRole('ADMIN')")` na classe e `ApiResponse` (FR-010; contrato) (nota: o controller estende `GenericController`, como o de materiais)
- [x] T021 Estender `MaterialRequest`, `MaterialDTO`, `MaterialRepository` e `MaterialService` com `fornecedorId`, `fornecedorNome` e `fornecedorAtivo` em `vidro-api/src/main/java/br/com/artevidros/business/materiais/` (FR-005, FR-009)

**Ponto de verificação**: `mvn test` verde; cadastro, remoção e vínculo funcionam por `curl`.

## Fase 3: App (Cenários 1 a 4)

### Testes primeiro

- [x] T022 [P] [C1] Teste da lista (itens, estado vazio, ordenação, filtro de inativos e link `wa.me` do ícone de WhatsApp), FR-001, FR-014, CA-1, em `vidro-app/src/tests/FornecedorLista.test.tsx`
- [x] T023 [P] [C2] Teste do formulário: validações no aparelho, máscara de telefone, botão desabilitado durante o envio, FR-002, FR-011, CA-2, em `vidro-app/src/tests/FornecedorForm.test.tsx`
- [x] T024 [P] [C3] Teste da escolha de fornecedor no cadastro de material (só ativos, "Sem fornecedor", marca "(inativo)"), FR-005, FR-009, CA-3, em `vidro-app/src/tests/FornecedorSelect.test.tsx`
- [x] T025 [P] [C4] Teste do diálogo de remoção: em uso oferece "Inativar"; sem uso confirma, FR-006, FR-007, CA-4, em `vidro-app/src/tests/FornecedorRemocao.test.tsx`
- [x] T026 [P] [C2] Teste de sem conexão: "Esta ação precisa de conexão." e dados mantidos, em `vidro-app/src/tests/FornecedorOffline.test.tsx`
- [x] T027 [P] Teste e2e do fluxo completo (cadastrar, editar, vincular, remover em uso, inativar, reativar), CA-1 a CA-4, em `vidro-app/e2e/fornecedores.spec.ts`

### Implementação

- [x] T028 Cliente da API e formatação de telefone e link `wa.me` em `vidro-app/src/lib/fornecedores/api.ts` e `formatar.ts` (FR-012, FR-014)
- [x] T029 `FornecedorLista` com ícone de WhatsApp, filtro "Mostrar inativos" e "Reativar" em `vidro-app/src/components/fornecedores/FornecedorLista.tsx` (FR-001, FR-008, FR-014)
- [x] T030 `FornecedorForm` (nome, telefone, WhatsApp, categorias, descrição, prazo) em `vidro-app/src/components/fornecedores/FornecedorForm.tsx` (FR-002, FR-003, FR-011)
- [x] T031 Diálogo de remoção e inativação em `vidro-app/src/components/fornecedores/FornecedorRemocao.tsx` (FR-006, FR-007)
- [x] T032 `FornecedorSelect` no cadastro de material em `vidro-app/src/components/fornecedores/FornecedorSelect.tsx` e uso em `vidro-app/src/app/sistema/materiais/` (FR-005, FR-009)
- [x] T033 Integrar a seção Fornecedores à tela Materiais, com aviso de conexão ao salvar offline, em `vidro-app/src/app/sistema/materiais/page.tsx`

## Fase 4: Verificação e acabamento

- [x] T034 [P] Conferir a seção em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque de ao menos 44 px (FR-013, SC-003)
- [ ] T035 Executar o roteiro de `quickstart.md`, medir o cadastro (SC-001, até 1 min) e a lista (SC-005) e registrar no pull request
- [ ] T036 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a IA)

## Dependências

- T001 antes de T002; T001 e T002 antes de T018 e T021; T003 antes de T016 a T020.
- Testes T005 a T015 antes da implementação T016 a T021; T022 a T027 antes de T028 a T033.
- T020 antes de T028; T021 antes de T032; T036 por último.
