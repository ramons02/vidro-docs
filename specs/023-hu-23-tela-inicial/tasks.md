# Tarefas: HU-23 Ver a tela Início

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/inicio.md](./contracts/inicio.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende do app base (HU-01), dos orçamentos (HU-11 e HU-15), do financeiro (HU-19) e da agenda (HU-20); os testes de API usam dados de teste dessas tabelas. Caminhos usam os repositórios irmãos de `Artes_Vidros`. Sem migração nesta HU.

## Fase 1: API do resumo (Cenários 1, 3 e 4)

### Testes primeiro

- [x] T001 [P] [C1] Teste de "Aprovado no mês" com `BigDecimal`: só Aprovados do mês corrente, incluindo 23h30 do último dia do mês no fuso America/Sao_Paulo e virada de mês, FR-003, FR-004, CA-1, SC-002, em `vidro-api/src/test/java/br/com/artevidros/inicio/AprovadoNoMesTest.java`
- [x] T002 [P] [C1] Teste de "Orçamentos abertos" (Rascunho e Enviado contam; Aprovado, Recusado e inativos não), FR-003, CA-1, SC-002, em `.../inicio/OrcamentosAbertosTest.java`
- [x] T003 [P] [C1] Teste de "A receber" via `FinanceiroResumoService` (dublê de teste) e de "Obras em andamento" (Aprovado sem `entregas_obra` conta; com entrega assinada, Rascunho, Enviado e Recusado não), FR-003, CA-1, SC-002, em `.../inicio/FinanceiroIndicadoresTest.java` e `.../inicio/ObrasEmAndamentoTest.java`
- [x] T004 [P] [C3] Teste dos últimos orçamentos: no máximo 4, ordem por última alteração e número, campos exibidos, FR-006, FR-017, CA-3, em `.../inicio/UltimosOrcamentosTest.java`
- [x] T005 [P] [C4] Teste dos próximos compromissos: no máximo 3, futuros, em ordem, sem cancelados nem passados, FR-007, CA-4, em `.../inicio/ProximosCompromissosTest.java`
- [x] T006 [P] [C1] Teste de banco sem dados (indicadores `0.00` e `0`, listas vazias), FR-010, CA-1, em `.../inicio/ResumoVazioTest.java`
- [x] T007 [P] [C1] Teste do `GET /api/inicio` completo com MockMvc: envelope, campos do `InicioDTO`, nome do usuário, FR-001, FR-002, em `.../inicio/InicioControllerTest.java`
- [x] T008 [P] Teste de segurança: 401 sem token, 403 com escopo `TROCA_SENHA`, e `InicioController` coberto por `ControllersProtegidosTest`, FR-013, em `vidro-api/src/test/java/br/com/artevidros/ControllersProtegidosTest.java`
- [x] T009 [P] Teste de que nomes de clientes, descrições e valores não aparecem nos registros e de que a resposta não traz telefone nem endereço, FR-014, SC-007, em `.../inicio/InicioSemDadoEmLogTest.java`
- [x] T010 [P] Teste de desempenho do resumo com 200 orçamentos, SC-001, em `.../inicio/InicioDesempenhoTest.java`
- [x] T011 [P] Teste de falha de uma fonte (500 com mensagem padrão e sem detalhe de pilha), FR-011, em `.../inicio/InicioFalhaFonteTest.java`

### Implementação

- [x] T012 DTOs `InicioDTO`, `IndicadoresDTO`, `OrcamentoResumoDTO` e `CompromissoResumoDTO` em `vidro-api/src/main/java/br/com/artevidros/business/inicio/` (contrato)
- [x] T013 `ResumoOrcamentosQuery` com `JdbcTemplate` (aprovado no mês, abertos, obras em andamento, últimos), com limites do mês calculados em `America/Sao_Paulo`, em `.../business/inicio/ResumoOrcamentosQuery.java` (FR-003, FR-006, FR-017)
- [x] T014 `InicioService` agregando a consulta de orçamentos, `FinanceiroResumoService.totalAReceber()` (HU-19) e `AgendaService` (HU-20), em `.../business/inicio/InicioService.java` (FR-001 a FR-004, FR-007)
- [x] T015 `InicioController` em `/api/inicio` com `@PreAuthorize("hasRole('ADMIN')")` na classe e `ApiResponse` em `.../business/inicio/InicioController.java` (FR-013)

**Ponto de verificação**: `mvn test` verde; `curl` em `/api/inicio` devolve o resumo.

## Fase 2: App, tela Início (Cenários 1 a 5)

### Testes primeiro

- [x] T016 [P] [C1] Teste de `Saudacao` (primeiro nome, nome vazio) e `Indicadores` (rótulos, R$ com vírgula, zeros, valor alto), FR-001, FR-002, FR-004, CA-1, em `vidro-app/src/tests/Indicadores.test.tsx`
- [x] T017 [P] [C2] Teste de `Atalhos` (quatro atalhos e destinos), FR-005, CA-2, em `vidro-app/src/tests/Atalhos.test.tsx`
- [x] T018 [P] [C3] Teste de `UltimosOrcamentos` (campos, status, toque abre, estado vazio, truncamento), FR-006, FR-010, CA-3, em `vidro-app/src/tests/UltimosOrcamentos.test.tsx`
- [x] T019 [P] [C4] Teste de `ProximosCompromissos` (rótulos "Hoje", "Amanhã" e dia da semana, vazio), FR-007, FR-010, CA-4, em `vidro-app/src/tests/ProximosCompromissos.test.tsx`
- [x] T020 [P] [C2] Teste do `BotaoNovoOrcamento`: presente em todas as telas do sistema exceto novo orçamento, abre novo orçamento, FR-009, CA-6, SC-005, em `vidro-app/src/tests/BotaoNovoOrcamento.test.tsx`
- [x] T021 [P] [C1] Teste de carregando (esqueleto), falha ("Tentar de novo") e reconsulta ao voltar o foco, FR-011, FR-015, em `vidro-app/src/tests/InicioEstados.test.tsx`
- [x] T022 [P] [C6] Teste do Início offline: último resumo com "Atualizado em", rascunho pendente no topo, atalho Agenda e orçamento do servidor avisam que precisam de conexão, FR-012, FR-018, em `vidro-app/src/tests/InicioOffline.test.tsx`
- [x] T023 [P] [C5] Teste e2e em 320, 390 e 820 px: uma coluna e navegação inferior no celular, duas colunas e menu lateral no tablet, sem rolagem horizontal, FR-008, CA-5, SC-003, em `vidro-app/e2e/inicio.spec.ts`
- [x] T024 [P] [C1] Teste de que o resumo local não guarda telefone nem endereço e é apagado ao sair, FR-014, em `vidro-app/src/tests/resumoLocal.test.ts`

### Implementação

- [x] T025 Cliente da API do Início e formatação de moeda, datas e rótulos relativos em `vidro-app/src/lib/inicio/api.ts` e `vidro-app/src/lib/inicio/formatar.ts` (FR-004, FR-007, FR-016)
- [x] T026 Resumo local (leitura e gravação no armazém `resumoInicio`, sem telefone e endereço) em `vidro-app/src/lib/inicio/resumoLocal.ts` (FR-012, FR-014)
- [x] T027 Componentes `Saudacao` e `Indicadores` (porte de `Home` do protótipo `vidro-docs/prototipo/components/Screens.tsx`) em `vidro-app/src/components/inicio/` (FR-001, FR-002, FR-004)
- [x] T028 Componente `Atalhos` com Orçamento, Calculadora, Cliente e Agenda e aviso de conexão para a Agenda offline em `vidro-app/src/components/inicio/Atalhos.tsx` (FR-005, FR-012)
- [x] T029 Componentes `UltimosOrcamentos` e `ProximosCompromissos` com estados vazios, truncamento e marca "Aguardando sincronização" para rascunhos locais em `vidro-app/src/components/inicio/` (FR-006, FR-007, FR-010, FR-018)
- [x] T030 Página `vidro-app/src/app/sistema/page.tsx` com carregamento, falha, reconsulta ao voltar o foco e uso do resumo local offline (FR-011, FR-012, FR-015)
- [x] T031 Layout responsivo da tela (uma coluna abaixo de 768 px, duas acima, indicadores em grade 2 por 2, alvos de 44 px) em `vidro-app/src/app/sistema/inicio.css` ou módulo de estilo equivalente (FR-008, FR-016)
- [x] T032 `BotaoNovoOrcamento` ("+" flutuante) integrado ao `AppShell`, oculto em `/sistema/orcamentos/novo`, em `vidro-app/src/components/AppShell.tsx` e `vidro-app/src/components/inicio/BotaoNovoOrcamento.tsx` (FR-009)
- [x] T033 Limpar o armazém `resumoInicio` ao sair, integrando ao "Sair" de HU-01 e HU-22, em `vidro-app/src/lib/offline/db.ts` (FR-014)

## Fase 3: Verificação e acabamento

- [ ] T034 [P] Conferir a tela em 320, 390 e 820 px e desktop, sem rolagem horizontal, com valores altos e nomes longos e alvos de toque de ao menos 44 px (FR-008, FR-016, SC-003, SC-006)
- [ ] T035 Executar o roteiro de `quickstart.md`, medir o carregamento em 4G (SC-001) e a abertura offline (SC-004) e registrar no pull request
- [ ] T036 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a IA)

## Dependências

- T012 antes de T013 a T015; T013 e T014 antes de T015; testes T001 a T011 antes da implementação T012 a T015.
- T015 antes de T025; testes T016 a T024 antes de T025 a T033; T025 e T026 antes de T027 a T030; T030 antes de T031.
- T020 antes de T032; T026 antes de T033; T036 por último.
