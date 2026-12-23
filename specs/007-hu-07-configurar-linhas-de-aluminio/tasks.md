# Tarefas: HU-07 Configurar linhas de alumínio

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/linhas-aluminio.md](./contracts/linhas-aluminio.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende do `core/`, da segurança e do app criados na HU-01. Os caminhos usam os repositórios irmãos de `Artes_Vidros`; `.../` abrevia `vidro-api/src/test/java/br/com/artevidros/linhasaluminio/`.

## Fase 1: Base da API

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V7_1__criar_linhas_aluminio.sql` (data-model.md; FR-005, FR-010)
- [x] T002 [P] Criar com a skill `java-arquitetura` o módulo `vidro-api/src/main/java/br/com/artevidros/business/linhasaluminio/` (Model, Request, DTO, Mapper, Repository, Service, Validation, Controller) com os campos do data-model.md

## Fase 2: Regras da API (Cenários 1, 2 e 3)

### Testes primeiro

- [x] T003 [P] [C1] Teste de validação: nome vazio, preço zero ou negativo, valores negativos, escala acima de 2 e de 1 casa, limites 99.999,99 e 99,9, FR-003, FR-004, CA-3 e SC-002, em `.../LinhaAluminioValidationTest.java`
- [x] T004 [P] [C1] Teste de repositório com Testcontainers: gravar 38,00 / 3,5 / 4,0 e ler de volta idênticos, nome único sem diferenciar maiúsculas, FR-005, FR-003 e SC-004, em `.../LinhaAluminioRepositoryTest.java`
- [x] T005 [P] [C1] Teste do controlador: POST 201 com DTO, 400 por campo, 422 para nome repetido (também com linha inativa), FR-002, FR-003 e CA-2, em `.../LinhaAluminioCadastroTest.java`
- [x] T006 [P] [C1] Teste de listagem: ordem alfabética sem diferenciar maiúsculas, `somenteAtivas`, 404 em id inexistente, FR-001 e CA-1, em `.../LinhaAluminioListagemTest.java`
- [x] T007 [P] [C2] Teste de edição: PUT devolve valores novos, atualiza `dataHoraAtualizacao`, 422 para nome de outra linha, FR-006, FR-007, CA-4 e SC-005, em `.../LinhaAluminioEdicaoTest.java`
- [x] T008 [P] [C3] Teste de inativação e reativação por `toggle-status` e de que `DELETE` responde 405, FR-008 e CA-5, em `.../LinhaAluminioInativacaoTest.java`
- [x] T009 [P] Incluir `LinhaAluminioController` em `vidro-api/src/test/java/br/com/artevidros/ControllersProtegidosTest.java` e testar 401 sem sessão e 403 com token restrito, FR-011 e SC-005

### Implementação

- [x] T010 `LinhaAluminioModel`, `LinhaAluminioRequest`, `LinhaAluminioDTO` e `LinhaAluminioMapper` com `BigDecimal` (FR-005) em `vidro-api/src/main/java/br/com/artevidros/business/linhasaluminio/`
- [x] T011 `LinhaAluminioRepository` com `JdbcTemplate` (listar com filtro de ativas, buscar por id, inserir, atualizar, alternar status) em `business/linhasaluminio/LinhaAluminioRepository.java`
- [x] T012 `LinhaAluminioValidation` com as mensagens literais e limites de FR-003 e FR-004 em `business/linhasaluminio/LinhaAluminioValidation.java`
- [x] T013 `LinhaAluminioService` (cadastrar, atualizar, alternar status, listar) tratando nome repetido como `NegocioException` (422) em `business/linhasaluminio/LinhaAluminioService.java` (FR-002, FR-006, FR-008)
- [x] T014 `LinhaAluminioController` em `/api/linhas-aluminio` com `@PreAuthorize("hasRole('ADMIN')")` na classe e envelope `ApiResponse` em `business/linhasaluminio/LinhaAluminioController.java` (FR-011)
- [x] T015 Bloquear a exclusão herdada: nenhum mapeamento `DELETE` (resposta 405) e conferência no teste T008 em `business/linhasaluminio/LinhaAluminioController.java` (FR-008)

**Ponto de verificação**: `mvn test` verde; `curl` de listar, criar e editar funciona.

## Fase 3: App (Cenários 1, 2 e 3)

### Testes primeiro

- [ ] T016 [P] [C1] Teste do utilitário decimal: aceita vírgula e ponto, recusa negativo e casas a mais, formata 38 como "38,00", FR-005, em `vidro-app/src/tests/decimal.test.ts`
- [ ] T017 [P] [C1] Teste do formulário: mensagens literais por campo, Salvar desabilitado durante o envio, CA-2, CA-3, FR-003, FR-004 e FR-014, em `vidro-app/src/tests/linhas/FormularioLinha.test.tsx`
- [ ] T018 [P] [C3] Teste da confirmação de inativar com o texto de FR-009 e reativar, CA-5, em `vidro-app/src/tests/linhas/ConfirmarInativar.test.tsx`
- [ ] T019 [P] [C1] Teste do adaptador offline: com a rede desligada a lista de ativas vem do armazém `linhas` do aparelho e as ações de alterar avisam "Sem conexão. Conecte-se para alterar as linhas.", FR-012, em `vidro-app/src/tests/linhas/cache.test.ts`
- [ ] T020 [P] [C1] Teste e2e: lista vazia, cadastrar, editar, remover (inativar), mostrar inativas e reativar, CA-1 a CA-5, em `vidro-app/e2e/linhas-aluminio.spec.ts`

### Implementação

- [ ] T021 Utilitário `vidro-app/src/lib/decimal.ts` (ler, validar e formatar valores pt-BR; reaproveitar se já existir pela HU-06) (FR-005)
- [ ] T022 [P] Tipos e cliente da API em `vidro-app/src/lib/linhas/tipos.ts` e `vidro-app/src/lib/linhas/api.ts` (rotas do contrato)
- [ ] T023 Adaptador de leitura offline das linhas ativas sobre o armazém `linhas` do banco `vidro-offline` (HU-22, `vidro-app/src/lib/offline/`), atualizado a cada leitura com conexão, em `vidro-app/src/lib/linhas/cache.ts` (FR-012)
- [ ] T024 Tela de listagem com "Mostrar inativas", lista vazia e cartões com nome, preço, trespasse e desconto em `vidro-app/src/app/sistema/linhas-aluminio/page.tsx` e `vidro-app/src/components/linhas/ListaLinhas.tsx` (FR-001, CA-1)
- [ ] T025 Formulário de nova linha e de edição com campos numéricos, teclado decimal e mensagens por campo em `vidro-app/src/components/linhas/FormularioLinha.tsx` (FR-002, FR-003, FR-004, FR-006, FR-013, CA-2, CA-3, CA-4)
- [ ] T026 Confirmação "Inativar" e ação "Reativar" em `vidro-app/src/components/linhas/ConfirmarInativar.tsx` (FR-008, FR-009, CA-5)
- [ ] T027 Entrada "Linhas de alumínio" no menu "Mais" em `vidro-app/src/components/AppShell.tsx` e `vidro-app/src/components/Mais.tsx`

## Fase 4: Acabamento

- [ ] T028 [P] Conferir a tela em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque confortáveis (SC-003, FR-013)
- [ ] T029 Executar o roteiro de `quickstart.md`, cronometrar o cadastro de uma linha (SC-001) e registrar no pull request
- [ ] T030 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- HU-01 concluída (core, segurança e app) antes de T002 e T021.
- T001 antes de T004 e T011; T002 antes de T010 a T015.
- Testes T003 a T009 antes da implementação T010 a T015; T016 a T020 antes de T021 a T027.
- T014 antes de T022; T021 antes de T025; T023 antes de T024.
- T028 a T030 por último.
