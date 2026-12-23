# Tarefas: HU-20 Agendar medições e instalações

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/agendamentos.md](./contracts/agendamentos.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende de HU-05 (clientes). Usa `orcamentos` (HU-11) e é consumida pelo Início (HU-23). Base `vidro-api/src/main/java/br/com/artevidros/` abreviada como `API/`.

## Fase 1: Base

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V20_1__criar_agendamentos.sql` (data-model.md), FR-002 e FR-005
- [x] T002 [P] Configurar o `Clock` do fuso America/Sao_Paulo em `API/config/RelogioConfig.java`, FR-012 (nota: não feita como descrita; usou `RelogioAgenda` sobre o `Clock` já existente, sem criar `RelogioConfig`)

## Fase 2: Testes primeiro (Cenários 1 a 4)

- [x] T003 [P] [C2] Teste de criação válida e dos campos obrigatórios (tipo, cliente, data, hora, endereço), FR-002, CA-2 e SC-004, em `vidro-api/src/test/java/br/com/artevidros/agendamentos/AgendamentoCriacaoTest.java`
- [x] T004 [P] [C2] Teste de data anterior a hoje (recusada), hoje (aceita), hora inválida e edição de compromisso passado sem mudar a data (aceita), FR-003, em `.../agendamentos/AgendamentoDataTest.java`
- [x] T005 [P] [C2] Teste de cliente inexistente ou inativo e de orçamento de outro cliente, FR-003, em `.../agendamentos/AgendamentoVinculoTest.java`
- [x] T006 [P] [C2] Teste de instalação só com orçamento Aprovado e de medição com orçamento em qualquer status, FR-003, em `.../agendamentos/AgendamentoOrcamentoTest.java`
- [x] T007 [P] [C2] Teste do aviso de conflito de horário sem bloqueio, FR-006, em `.../agendamentos/AgendamentoConflitoTest.java`
- [x] T008 [P] [C1] Teste da listagem: ordem por data, hora e id (datas iguais, virada de mês e de ano), de hoje em diante, sem cancelados por padrão e com `incluirCancelados`, FR-001, CA-1 e SC-002, em `.../agendamentos/AgendamentoListagemTest.java`
- [x] T009 [P] [C1] Teste dos rótulos `HOJE` e `AMANHA` com relógio fixo, FR-007, em `.../agendamentos/AgendamentoRotuloTest.java`
- [x] T010 [P] [C3] Teste de edição de compromisso agendado e recusa de edição de cancelado, FR-004 e FR-005, CA-3, em `.../agendamentos/AgendamentoEdicaoTest.java`
- [x] T011 [P] [C3] Teste de cancelamento: registro mantido, sai de "próximos", idempotente, FR-005, em `.../agendamentos/AgendamentoCancelamentoTest.java`
- [x] T012 [P] [C4] Teste de "próximos" a partir de agora (hora de hoje já passada fora), limite padrão 3 e máximo 20, FR-008 e CA-4, em `.../agendamentos/AgendamentoProximosTest.java`
- [x] T013 [P] [C4] Teste da consulta por `orcamentoId`, FR-009 e CA-5, em `.../agendamentos/AgendamentoPorOrcamentoTest.java`
- [x] T014 [P] [C3] Teste de que cliente ou orçamento desativado não esconde o compromisso, FR-013, em `.../agendamentos/AgendamentoDesativadoTest.java`
- [x] T015 [P] Teste de segurança: rotas, inclusive as herdadas, exigem Administrador; nome do cliente e endereço fora de log; inclusão no `ControllersProtegidosTest`, FR-011 e SC-005, em `.../agendamentos/SegurancaTest.java`
- [x] T016 [P] Teste de repositório com Testcontainers: restrições `CHECK` e tempo da listagem com 500 compromissos, FR-002 e SC-001, em `.../agendamentos/RepositorioAgendamentoTest.java`

## Fase 3: Implementação da API

- [x] T017 [P] `TipoAgendamento`, `SituacaoAgendamento`, `AgendamentoModel`, DTO, Request, Mapper e Repository com `JdbcTemplate` em `API/business/agendamentos/`
- [x] T018 [C2] `AgendamentoValidation` (obrigatórios, data, hora, cliente ativo, orçamento do cliente, instalação Aprovada), FR-003, em `API/business/agendamentos/AgendamentoValidation.java`
- [x] T019 [C2] `AgendaService` estendendo `GenericService`: criar, editar, cancelar, aviso de conflito, FR-002 a FR-006, em `API/business/agendamentos/AgendaService.java`
- [x] T020 [C1] Listagem, rótulos de dia e "próximos" no serviço e no repositório com ordem `(data, hora, id)`, FR-001, FR-007 e FR-008, em `AgendaService.java` e `AgendamentoRepository.java`
- [x] T021 [C4] Consulta por orçamento, FR-009, em `AgendamentoRepository.java` e `AgendaService.java`
- [x] T022 [C1] `AgendamentoController` estendendo `GenericController`, com `@PreAuthorize("hasRole('ADMIN')")` na classe e rotas `GET`, `GET proximos`, `POST`, `PUT` e `POST cancelar` em `ApiResponse`, FR-011, em `API/business/agendamentos/AgendamentoController.java`

**Ponto de verificação**: `mvn test` verde; `curl` do quickstart devolve os próximos compromissos ordenados.

## Fase 4: App (Cenários 1 a 4)

### Testes primeiro

- [ ] T023 [P] [C2] Teste do formulário (obrigatórios, endereço preenchido ao escolher o cliente, data passada, botão desabilitado durante o envio), FR-002 e FR-003, em `vidro-app/src/tests/AgendamentoForm.test.tsx`
- [ ] T024 [P] [C1] Teste dos rótulos "Hoje" e "Amanhã", do formato dd/mm/aaaa e HH:mm e do estado vazio, FR-007 e FR-012, em `vidro-app/src/tests/Agenda.test.tsx`
- [ ] T025 [P] [C2] Teste do aviso de falta de conexão com o digitado mantido, FR-010, em `vidro-app/src/tests/AgendaOffline.test.tsx`
- [ ] T026 [P] [C3] Teste e2e: marcar, ver ordem, editar, cancelar, mostrar cancelados, ver no orçamento, CA-1 a CA-5, em `vidro-app/e2e/agenda.spec.ts`

### Implementação

- [ ] T027 [P] Cliente da API da agenda e rótulos em `vidro-app/src/lib/agenda/api.ts` e `rotulos.ts`
- [ ] T028 [C1] Tela Agenda (porte de `prototipo/components/Screens.tsx`, `Agenda`) com lista, estado vazio, filtro "Mostrar cancelados" e botão "+ Novo compromisso", CA-1 e FR-001, em `vidro-app/src/components/agenda/Agenda.tsx` e `vidro-app/src/app/sistema/agenda/page.tsx`
- [ ] T029 [C2] Formulário de compromisso (tipo, cliente com busca, data, hora, endereço, observação, orçamento do cliente) com aviso de conflito, CA-2, FR-002 e FR-006, em `vidro-app/src/components/agenda/AgendamentoForm.tsx`
- [ ] T030 [C3] Editar e cancelar com confirmação, CA-3 e FR-005, em `Agenda.tsx` e `AgendamentoForm.tsx`
- [ ] T031 [C4] Componente `ProximosCompromissos` para a tela Início, CA-4 e FR-008, em `vidro-app/src/components/agenda/ProximosCompromissos.tsx`
- [ ] T032 [C4] Componente `AgendamentosDoOrcamento` para a tela do orçamento, CA-5 e FR-009, em `vidro-app/src/components/agenda/AgendamentosDoOrcamento.tsx`
- [ ] T033 [C2] Aviso de falta de conexão preservando o digitado, FR-010, em `Agenda.tsx` e `AgendamentoForm.tsx`

## Fase 5: Verificação e acabamento

- [ ] T034 [P] Conferir Agenda e formulário em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque confortáveis, SC-003
- [ ] T035 Executar o `quickstart.md` completo e medir a abertura da Agenda com 500 compromissos, SC-001, registrando no pull request
- [ ] T036 Avisar a HU-23 e as HUs de orçamento sobre os componentes `ProximosCompromissos` e `AgendamentosDoOrcamento` (nota no pull request), CA-4 e CA-5
- [x] T037 Rodar a checagem de tipos (`tsc` sem emissão de arquivos), build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a ferramenta geradora) (feito apenas a parte `mvn test` e o pull request da API)

## Dependências

- T001 antes de T016 e T017; T002 antes de T009, T012 e T019.
- Testes T003 a T016 antes da implementação T017 a T022.
- T017 e T018 antes de T019; T019 antes de T020 e T021; T022 antes de T027.
- T027 antes de T028 a T033; T037 por último.
