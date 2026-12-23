# Tarefas: HU-15 Acompanhar os orçamentos

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/acompanhamento.md](./contracts/acompanhamento.md), [research.md](./research.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende das HUs 11, 13 e 14 (orçamento, envio e assinatura) e 05 (cliente). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: API (Cenários 1, 2 e 4)

### Testes primeiro

- [x] T001 [P] [C1] Teste da lista: ordenação por número decrescente, campos do `OrcamentoResumoDTO`, `assinado`, em `vidro-api/src/test/java/br/com/artevidros/orcamentos/ListarOrcamentosTest.java` (FR-001, CA-1)
- [x] T002 [P] [C2] Teste do filtro por status e do status inválido (400), em `.../orcamentos/FiltroStatusTest.java` (FR-002, CA-2)
- [x] T003 [P] [C2] Teste da busca: "maria", "María", "148", "0148", "#0148", termos com `%` e `_` escapados e tentativa de injeção de SQL (Testcontainers), em `.../orcamentos/BuscaOrcamentosTest.java` (FR-003, SC-006, CA-3)
- [x] T004 [P] [C1] Teste da paginação: padrão 20, máximo 100, total e lista vazia, em `.../orcamentos/PaginacaoOrcamentosTest.java` (FR-014)
- [x] T005 [P] [C4] Teste da matriz de estados: Enviado para Aprovado e Recusado, e todas as demais transições respondem 409, em `.../orcamentos/MatrizEstadosTest.java` (FR-005, FR-006, SC-004, CA-5)
- [x] T006 [P] [C4] Teste do registro da decisão: `decidido_em` e `decidido_por` preenchidos, e a restrição do banco, em `.../orcamentos/RegistroDecisaoTest.java` (FR-005, SC-005, CA-5)
- [x] T007 [P] [C4] Teste de idempotência: repetir a mesma decisão devolve 200 sem mudar data nem usuário, e decisão oposta devolve 409, em `.../orcamentos/DecisaoIdempotenteTest.java` (FR-015)
- [x] T008 [P] [C4] Teste de Recusar com orçamento assinado: 409 "Orçamento assinado não pode ser recusado.", e Aprovar assinado permitido, em `.../orcamentos/RecusarAssinadoTest.java` (FR-009)
- [x] T009 [P] Teste de que as rotas herdadas (`toggle-status`, exclusão e listagem genérica) respondem 404 ou 405 no controlador de orçamentos, em `.../orcamentos/RotasHerdadasBloqueadasTest.java` (FR-010)
- [x] T010 [P] Teste de segurança e log: Administrador obrigatório (inclui `ControllersProtegidosTest`) e nenhum nome de cliente nem valor em log, em `.../orcamentos/SegurancaAcompanhamentoTest.java` (FR-011)

### Implementação

- [x] T011 Criar `vidro-api/src/main/resources/db/migration/V15_1__acrescentar_decisao_ao_orcamento.sql` (data-model.md)
- [x] T012 [P] `OrcamentoResumoDTO` e `OrcamentoListagemRepository` (JdbcTemplate, parâmetros ligados, busca por `clientes.nome_busca`) em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/` (FR-001, FR-002, FR-003, FR-014)
- [x] T013 `DecisaoService` (aprovar e recusar, idempotente, usuário da sessão, regra do assinado) em `.../orcamentos/DecisaoService.java` (FR-005, FR-009, FR-015)
- [x] T014 Acrescentar ao `OrcamentoController` as rotas `GET /api/orcamentos`, `POST /{id}/aprovar` e `POST /{id}/recusar`, e bloquear as rotas herdadas (`toggle-status`, exclusão, listagem genérica) em `.../orcamentos/OrcamentoController.java` (FR-010, FR-011)
- [x] T015 Tratar o 409 de estado inválido com as mensagens do contrato, via `HttpException` já tratada pelo `GlobalExceptionHandler`, sem alterar `core/` (FR-005, FR-009)

**Ponto de verificação**: `mvn test` verde; lista, aprovar e recusar funcionam por `curl`.

## Fase 2: App (Cenários 1 a 5)

### Testes primeiro

- [x] T016 [P] [C1] Teste da `ListaOrcamentos`: linhas com número, cliente, descrição, valor e `StatusPill` com texto e cor, em `vidro-app/src/tests/orcamento/ListaOrcamentos.test.tsx` (FR-001, FR-013, CA-1)
- [x] T017 [P] [C2] Teste dos filtros e da busca com normalização de acentos, número com e sem `#`, e atraso de 300 ms antes de consultar a API, em `.../orcamento/FiltroBusca.test.tsx` (FR-002, FR-003, FR-014, SC-006, CA-2, CA-3)
- [x] T018 [P] [C1] Teste dos estados vazios e do "Carregar mais", em `.../orcamento/EstadosLista.test.tsx` (FR-012, FR-014)
- [x] T019 [P] [C3] Teste da navegação por status: Rascunho para o editor, Enviado para a proposta, Aprovado para o relatório e Recusado para a proposta somente leitura, em `.../orcamento/NavegacaoStatus.test.tsx` (FR-004, FR-006, CA-4, CA-6)
- [x] T020 [P] [C4] Teste da confirmação e da decisão: Cancelar não grava; Confirmar chama a API; duplo toque envia uma vez; mensagens de erro do contrato, em `.../orcamento/DecidirOrcamento.test.tsx` (FR-005, FR-009, FR-015, CA-5)
- [x] T021 [P] [C4] Teste offline: lista, filtro e busca funcionam; Aprovar e Recusar mostram "Aprovar ou recusar exige conexão.", em `.../orcamento/ListaOffline.test.tsx` (FR-008, SC-002)
- [x] T022 [P] [C1] Teste dos rascunhos locais no topo com "Sem número" e "Aguardando sincronização", respeitando filtro e busca, em `.../orcamento/RascunhosLocaisLista.test.tsx` (FR-016)
- [x] T023 [P] [C5] Teste do relatório: quatro abas, aba Proposta com a folha, e "Disponível em breve." nas abas ainda não entregues, em `.../orcamento/Relatorio.test.tsx` (FR-007, CA-6)
- [x] T024 [P] [C1] Teste e2e de cobertura em 320, 390 e 820 px, sem rolagem horizontal, e fluxo completo lista, filtro, busca, aprovar, em `vidro-app/e2e/acompanhar-orcamentos.spec.ts` (SC-001, SC-003)

### Implementação

- [x] T025 [P] [C1] Cliente da API de lista e decisão em `vidro-app/src/lib/orcamentos/api.ts` (contrato em `contracts/acompanhamento.md`)
- [x] T026 [P] [C2] Normalização de busca e filtro local em `vidro-app/src/lib/orcamentos/busca.ts` (FR-003, D5)
- [x] T027 [P] [C1] Armazenamento da última lista e junção com os rascunhos locais em `vidro-app/src/lib/orcamentos/listaLocal.ts`, integrado à HU-22 (FR-008, FR-016); no app só há a leitura da última lista e dos rascunhos locais, a fila e a marca reais dependem da HU-22
- [x] T028 [C1] `StatusPill` (texto mais cor) em `vidro-app/src/components/orcamento/StatusPill.tsx` (FR-013)
- [x] T029 [C1] Tela Orçamentos com busca, filtros em chips, lista paginada, estados vazios e "Novo orçamento", portando `Screens.tsx` do protótipo, em `vidro-app/src/app/sistema/orcamentos/page.tsx` e `components/orcamento/ListaOrcamentos.tsx` (FR-001, FR-002, FR-003, FR-012, FR-014, CA-1, CA-2, CA-3)
- [x] T030 [C3] Navegação por status ao tocar na linha (editor, proposta, relatório, proposta somente leitura) em `ListaOrcamentos.tsx` (FR-004, FR-006, CA-4)
- [x] T031 [C4] `ConfirmarDecisao` e as ações Aprovar e Recusar na tela da proposta (HU-13), com aviso offline e mensagens do contrato, em `vidro-app/src/components/orcamento/ConfirmarDecisao.tsx` e `proposta/page.tsx` (FR-005, FR-008, FR-009, FR-015, CA-5)
- [x] T032 [C5] Relatório com abas e registro de abas (`abasRelatorio`), aba Proposta reutilizando a folha, o PDF e a assinatura, em `vidro-app/src/app/sistema/orcamentos/[ref]/relatorio/page.tsx` e `src/lib/orcamentos/relatorio/abas.ts` (FR-007, CA-6)

## Fase 3: Acabamento

- [x] T033 [P] Conferir a tela e o relatório em 320, 390 e 820 px, sem rolagem horizontal e com alvos de toque confortáveis, por e2e (SC-003); desktop e celular real seguem para a conferência manual
- [ ] T034 Executar o roteiro de `quickstart.md`, inclusive offline, medir o tempo da primeira página (SC-001) e registrar no pull request
- [ ] T035 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- Testes T001 a T010 antes de T011 a T015; T011 antes de T012; T013 depende de T011 e da HU-14 (`existePara`).
- Testes T016 a T024 antes de T025 a T032; T025 depende de T014; T031 depende de T013 e da HU-13.
- T033 a T035 por último.

## Pendências do app que dependem de outras HUs

- T027 segue aberta: a junção com a fila de sincronização e a marca "Aguardando sincronização" reais dependem da HU-22.
- Aprovar ou recusar um orçamento criado offline exige antes sincronizá-lo (HU-22); sem fila offline de decisão.
- T034 e T035 seguem abertas (roteiro do quickstart com medição, API e pull request final).
