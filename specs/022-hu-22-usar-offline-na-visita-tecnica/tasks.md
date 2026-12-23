# Tarefas: HU-22 Usar o app offline na visita técnica

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/sincronizacao.md](./contracts/sincronizacao.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da base da API e do app (HU-01), de clientes (HU-05), da calculadora (HU-10) e do orçamento (HU-11). Caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Banco da API

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V22_1__criar_operacoes_sincronizadas.sql` (data-model.md)
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V22_2__preparar_orcamentos_para_sincronizacao.sql` com só a coluna `editado_em` (`versao` e `id_local` já existem na HU-11; data-model.md) (nota: a migração V22_3 acrescentou o registro de remoções físicas)
- [x] T003 [P] Teste de migração com Testcontainers (tabela, checks e coluna `editado_em`) em `vidro-api/src/test/java/br/com/artevidros/sincronizacao/MigracaoSincronizacaoTest.java`

## Fase 2: API de sincronização (Cenários 4 e 6)

### Testes primeiro

- [x] T004 [P] [C4] Teste da base completa e incremental (`desde`), com `removidos` e `avisos`, FR-003, FR-022, em `vidro-api/src/test/java/br/com/artevidros/sincronizacao/BaseSincronizacaoTest.java`
- [x] T005 [P] [C4] Teste da base sem usuários, hash, token ou financeiro, FR-017, SC-005, em `.../sincronizacao/BaseSemDadoSensivelTest.java`
- [x] T006 [P] [C4] Teste de `CRIAR_ORCAMENTO`: número oficial, `versao = 1`, `id_local`, FR-008, FR-020, CA-4, em `.../sincronizacao/CriarOrcamentoTest.java`
- [x] T007 [P] [C4] Teste de idempotência por chave (reenvio devolve a mesma resposta, sem duplicar) e de 20 operações com repetição parcial, FR-010, SC-002, CA-4, em `.../sincronizacao/IdempotenciaTest.java`
- [x] T008 [P] [C4] Teste de `EDITAR_ORCAMENTO` sem conflito (versão-base igual), FR-008, CA-4, em `.../sincronizacao/EditarSemConflitoTest.java`
- [x] T009 [P] [C6] Teste de conflito em que a edição é mais recente (`APLICADA_COM_AVISO`), FR-013, em `.../sincronizacao/ConflitoMaisRecenteTest.java`
- [x] T010 [P] [C6] Teste de conflito em que o servidor é mais recente ou empata (`DESCARTADA_POR_CONFLITO`), FR-013, SC-003, em `.../sincronizacao/ConflitoServidorVenceTest.java`
- [x] T011 [P] [C6] Teste de edição de orçamento que não é mais rascunho (`REJEITADA`) e de cliente removido, FR-015, em `.../sincronizacao/RejeicaoTest.java`
- [x] T012 [P] [C4] Teste do limite do horário da edição (futuro limitado a agora mais 5 min), FR-013, em `.../sincronizacao/RelogioTest.java`
- [x] T013 [P] [C4] Teste do recálculo do total com `BigDecimal` e do aviso quando o total muda, FR-019, SC-007, em `.../sincronizacao/RecalculoTest.java`
- [x] T014 [P] [C4] Teste de lote com uma operação rejeitada sem desfazer as demais, e de limite de 50 operações (400), FR-009, em `.../sincronizacao/LoteParcialTest.java`
- [x] T015 [P] Teste `ControllersProtegidosTest` incluindo `SincronizacaoController` (401 sem token, 403 com escopo `TROCA_SENHA`), FR-024, em `vidro-api/src/test/java/br/com/artevidros/ControllersProtegidosTest.java`
- [x] T016 [P] Teste de que dados pessoais de clientes não aparecem nos registros durante a sincronização, FR-018, em `.../sincronizacao/SemDadoPessoalEmLogTest.java`

### Implementação

- [x] T017 `TipoOperacao`, `ResultadoOperacao`, `OperacaoSincronizadaModel`, `OperacaoSincronizadaRepository` (`JdbcTemplate`) e DTOs (`BaseDTO`, `OperacoesRequest`, `ResultadoOperacaoDTO`) em `vidro-api/src/main/java/br/com/artevidros/business/sincronizacao/`
- [x] T018 Estender `OrcamentoModel`, `OrcamentoRepository` e `OrcamentoService` (HU-11) com `editadoEm`, preenchido com `now()` nas gravações online e exposto para a sincronização gravar o horário da edição, em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/` (FR-013)
- [x] T019 `BaseService`: monta a base completa ou incremental, `removidos` e `avisos`, sem dados sensíveis (FR-003, FR-017, FR-022)
- [x] T020 `ConflitoResolver`: regras de versão-base, horário da edição limitado, empate e rascunho apenas (FR-013, FR-015)
- [x] T021 `SincronizacaoService`: transação por operação, idempotência por chave, recálculo com `BigDecimal` e resposta guardada (FR-008, FR-010, FR-019, FR-020)
- [x] T022 `SincronizacaoController` em `/api/sincronizacao` com `@PreAuthorize("hasRole('ADMIN')")` na classe e `ApiResponse` (FR-024; contrato)

**Ponto de verificação**: `mvn test` verde; base e operações funcionam por `curl`, inclusive o reenvio da mesma chave.

## Fase 3: PWA e base local (Cenários 1 e 2)

### Testes primeiro

- [ ] T023 [P] [C1] Teste do manifesto (nome, cores, ícones, `start_url` `/sistema`), FR-001, em `vidro-app/src/tests/manifest.test.ts`
- [ ] T024 [P] [C1] Teste de que o service worker não guarda `/api/auth`, usuários nem financeiro, FR-017, SC-005, em `vidro-app/src/tests/sw-cache.test.ts`
- [ ] T025 [P] [C2] Teste do banco local (criação dos armazéns, gravação e leitura da base, `dispositivoId` estável) com `fake-indexeddb`, FR-003, em `vidro-app/src/tests/offline-db.test.ts`
- [ ] T026 [P] [C2] Teste de que a calculadora offline dá o mesmo resultado do online com a base local, FR-004, SC-007, em `vidro-app/src/tests/calculadora-offline.test.ts`
- [ ] T027 [P] [C2] Teste da consulta de clientes offline, só leitura, FR-005, CA-2, em `vidro-app/src/tests/clientes-offline.test.tsx`
- [ ] T028 [P] [C2] Teste de criar e editar rascunho offline (salva local, marca pendente, funde operações do mesmo rascunho), FR-006, FR-008, CA-2, em `vidro-app/src/tests/rascunho-offline.test.ts`
- [ ] T029 [P] [C1] Teste de abertura sem conexão com perfil guardado e sem perfil ("Conecte-se para entrar pela primeira vez."), FR-002, CA-1, em `vidro-app/src/tests/abrir-offline.test.tsx`

### Implementação

- [ ] T030 `vidro-app/src/app/manifest.ts` e ícones de 192, 512 e maskable a partir da logo oficial em `vidro-app/public/icons/` (FR-001)
- [ ] T031 Instalar e configurar Serwist em `vidro-app/next.config.mjs` e criar `vidro-app/src/app/sw.ts`: precache do shell e de `/sistema`, `NetworkOnly` para `/api`, sem cache de `/api/auth`, usuários e financeiro (FR-001, FR-017)
- [ ] T032 `vidro-app/src/lib/offline/db.ts`: abre `vidro-offline` com os armazéns do data-model.md, gera `dispositivoId` e pede `navigator.storage.persist()` (FR-003)
- [ ] T033 `vidro-app/src/lib/offline/base.ts`: baixa a base completa após o login e incremental a cada abertura online, aplica `removidos`, mostra "Preparando dados offline" enquanto incompleta (FR-003, FR-022)
- [ ] T034 Repositórios locais de clientes, materiais, linhas, tipologias e rascunhos em `vidro-app/src/lib/offline/repositorios.ts`, usados pela calculadora, por Clientes e por Orçamentos (FR-004 a FR-006)
- [ ] T035 Integrar a calculadora (HU-10) e a consulta de clientes (HU-05) ao armazenamento local quando offline em `vidro-app/src/app/sistema/` e `vidro-app/src/lib/calculo/` (FR-004, FR-005)
- [ ] T036 Criar e editar rascunho de orçamento (HU-11) com gravação local, "Sem número" e `idLocal` em `vidro-app/src/app/sistema/orcamentos/` (FR-006, FR-020)
- [ ] T037 Ajustar a guarda de rota para abrir com o perfil guardado e mostrar "Conecte-se para entrar pela primeira vez." sem perfil, em `vidro-app/src/app/sistema/layout.tsx` (FR-002; liga com HU-01 T033 e T035)
- [ ] T038 Tratar espaço insuficiente (`QuotaExceededError`): "Sem espaço no aparelho. Libere espaço para continuar offline." sem apagar dados, em `vidro-app/src/lib/offline/db.ts`

## Fase 4: Fila, sincronização e avisos (Cenários 3, 4, 5 e 6)

### Testes primeiro

- [ ] T039 [P] [C3] Teste de `AvisoConexao`: "Sem conexão" ao ficar offline, some ao voltar, sem rolagem horizontal, FR-007, CA-3, em `vidro-app/src/tests/AvisoConexao.test.tsx`
- [ ] T040 [P] [C3] Teste de `MarcaPendente` na lista e na tela do orçamento, FR-011, CA-6, em `vidro-app/src/tests/MarcaPendente.test.tsx`
- [ ] T041 [P] [C4] Teste da fila: ordem, envio em lote, remoção após `APLICADA`, repetição com espera crescente, `COM_ERRO` em 4xx, FR-008, FR-009, FR-016, CA-4, em `vidro-app/src/tests/fila.test.ts`
- [ ] T042 [P] [C4] Teste de sincronização interrompida (rede cai no meio) sem perda e sem duplicidade, e de trava com várias abas, FR-009, FR-023, SC-002, em `vidro-app/src/tests/sincronizacao.test.ts`
- [ ] T043 [P] [C4] Teste de "Sincronizando..." e "Tudo sincronizado." e de recálculo ("O valor foi recalculado com os preços atuais."), FR-009, FR-019, em `vidro-app/src/tests/sincronizacao-avisos.test.tsx`
- [ ] T044 [P] [C6] Teste de conflito: cópia descartada em `descartadas`, "Ver minha versão" e "Dispensar", FR-013, FR-014, FR-015, SC-003, em `vidro-app/src/tests/conflitos.test.tsx`
- [ ] T045 [P] [C6] Teste de que o 409 do salvamento online é reenviado pela fila e resolvido pela mesma regra de conflito, FR-025, em `vidro-app/src/tests/conflito-online.test.ts`
- [ ] T046 [P] [C5] Teste de `ExigeConexao`: login, usuários, envio de proposta, financeiro e fornecedores avisam e mantêm o que foi preenchido, FR-012, CA-5, em `vidro-app/src/tests/ExigeConexao.test.tsx`
- [ ] T047 [P] [C4] Teste de sair com pendências (confirmação) e com fila vazia (limpa a base), FR-017, em `vidro-app/src/tests/sair-offline.test.tsx`
- [ ] T048 [P] [C1] Teste e2e offline com Playwright: entrar, ficar offline, abrir, usar calculadora, consultar cliente, criar rascunho, voltar online e ver a sincronização, CA-1 a CA-6, em `vidro-app/e2e/offline.spec.ts`
- [ ] T049 [P] [C6] Teste e2e de conflito com dois contextos do navegador, FR-013, FR-014, em `vidro-app/e2e/conflito.spec.ts`

### Implementação

- [ ] T050 `vidro-app/src/lib/offline/conectividade.ts`: estado de rede por eventos `online` e `offline` e verificação real por requisição curta com tempo limite de 15 s (FR-007, FR-009)
- [ ] T051 `vidro-app/src/lib/offline/fila.ts`: operações duráveis, fusão de edições do mesmo rascunho, espera crescente de 30 s a 5 min (FR-008, FR-016)
- [ ] T052 `vidro-app/src/lib/offline/sincronizacao.ts`: gatilhos (evento, abertura, visibilidade, temporizador de 30 s), trava por Web Locks, envio em lotes de até 50, aplicação dos resultados e nova baixada da base (FR-009, FR-010, FR-022, FR-023)
- [ ] T053 `vidro-app/src/lib/offline/conflitos.ts` e `vidro-app/src/components/offline/AvisoConflito.tsx`: guardar descartadas, "Ver minha versão" e "Dispensar" (FR-013 a FR-015)
- [ ] T054 `vidro-app/src/components/offline/AvisoConexao.tsx` (faixa "Sem conexão", "Sincronizando...", "Tudo sincronizado.") integrado ao `AppShell` em celular e tablet (FR-007, FR-009)
- [ ] T055 `vidro-app/src/components/offline/MarcaPendente.tsx` na lista e na tela do orçamento (FR-011)
- [ ] T056 `vidro-app/src/components/offline/ExigeConexao.tsx` aplicado a login, usuários, envio de proposta, financeiro e fornecedores, com mensagem "Esta ação precisa de conexão." (FR-012)
- [ ] T057 Ajustar "Sair" (HU-01 T034) para sincronizar antes ou pedir confirmação com pendências e limpar o `vidro-offline` (FR-017)
- [ ] T058 Fluxo de nova versão do service worker ativada na próxima abertura, preservando fila e rascunhos, em `vidro-app/src/app/sw.ts` e `vidro-app/src/lib/offline/db.ts` (FR-021)
- [ ] T059 Reenviar pela fila a edição online que receber 409 do `PUT /api/orcamentos/{id}` (HU-11), usando a mesma regra de conflito, em `vidro-app/src/lib/offline/sincronizacao.ts` e `vidro-app/src/app/sistema/orcamentos/` (FR-025)
- [ ] T060 Revisar o armazenamento para guardar só nome, telefone e endereço de clientes e nenhum registro de dados pessoais em log do app (FR-018)

## Fase 5: Infra e acabamento

- [ ] T061 [P] Proxy HTTPS servindo `/sw.js` sem cache longo e sem bloquear o escopo `/` em `vidro-infra/proxy/` (FR-001, FR-021)
- [ ] T062 [P] Conferir `AvisoConexao`, `MarcaPendente` e `AvisoConflito` em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque de ao menos 44 px (FR-007, SC-004)
- [ ] T063 Medir a abertura offline (SC-001, até 3 s) e a sincronização de 20 operações em 4G (SC-006) e registrar no pull request
- [ ] T064 Executar o roteiro de `quickstart.md` em celular e tablet reais (Chrome e Safari) e registrar o resultado
- [ ] T065 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a IA)

## Fase 6: Alinhamento com HU-05, HU-08 e HU-16

- [x] T066 [P] Teste de `CRIAR_CLIENTE`: idempotência por `idLocal`, `id` oficial devolvido e reapontamento de `clienteIdLocal` nos orçamentos da fila, FR-026, em `vidro-api/src/test/java/br/com/artevidros/sincronizacao/CriarClienteTest.java`
- [x] T067 Implementar `CRIAR_CLIENTE` no `OperacaoService` e acrescentar o tipo na migração `V22_1` (`vidro-api/src/main/resources/db/migration/V22_1__criar_sincronizacao_operacoes.sql`), FR-026 (nota: implementado em `OperacaoService`; a migração segue o nome `V22_1__criar_operacoes_sincronizadas.sql`)
- [ ] T068 [P] Armazém `clientes` com `pendente`, `idLocal` e `cidade`, e fila com `CRIAR_CLIENTE` ordenada antes do orçamento dependente em `vidro-app/src/lib/offline/clientes.ts` e `fila.ts`, FR-026
- [ ] T069 [P] Base de sincronização com todos os campos do `TipologiaDTO`, espessura e temperado dos materiais e `removidos` por id, FR-027, em `vidro-api/src/main/java/br/com/artevidros/business/sincronizacao/BaseService.java` e `vidro-app/src/lib/offline/base.ts`

---

## Dependências

- T001 antes de T002 e de T017; T002 antes de T018; T017 a T021 antes de T022.
- Testes T004 a T016 antes da implementação T017 a T022; T023 a T029 antes de T030 a T038; T039 a T049 antes de T050 a T060.
- T022 antes de T033 e T052; T032 antes de T033 a T036 e T051; T050 antes de T052; T051 antes de T052.
- T031 antes de T058 e T061; T045 antes de T059; T059 depois de T052; T065 por último.
