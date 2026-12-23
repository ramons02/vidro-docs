# Tarefas: HU-18 Usar o guia do instalador e do cliente

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/guia-obra.md](./contracts/guia-obra.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende de HU-14 (componente `AssinaturaCampo`), HU-15 (orçamento Aprovado e relatório) e HU-17 (plano citado nas etapas). Base `vidro-api/src/main/java/br/com/artevidros/` abreviada como `API/`.

## Fase 1: Base de dados

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V18_1__criar_guia_etapas.sql` (data-model.md), FR-002
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V18_2__criar_entregas_obra.sql`, FR-006 e FR-007

## Fase 2: Testes primeiro (Cenários 1 a 4)

- [x] T003 [P] [C1] Teste de criação da guia na primeira abertura (7 etapas do instalador e 5 do cliente, textos de FR-004 e FR-005) e de não duplicar em abertura repetida e simultânea, FR-002, CA-1, CA-3 e CA-4, em `vidro-api/src/test/java/br/com/artevidros/guiaobra/CriacaoGuiaTest.java`
- [x] T004 [P] [C4] Teste do modelo só com vidro (4 etapas) e da escolha na criação mesmo se o orçamento mudar depois, FR-004, em `.../guiaobra/ModeloVidroTest.java`
- [x] T005 [P] [C1] Teste de marcar e desmarcar etapa (idempotente), contadores e `concluida_em`, FR-003 e CA-2, em `.../guiaobra/MarcarEtapaTest.java`
- [x] T006 [P] [C1] Teste do `GET` com orçamento Aprovado, não Aprovado (422) e inexistente (404), FR-001, em `.../guiaobra/GuiaObraControllerTest.java`
- [x] T007 [P] [C3] Teste de assinatura válida (201), com etapa pendente (422), imagem inválida e acima de 200 KB (400), CA-5 e FR-006, em `.../guiaobra/EntregaTest.java`
- [x] T008 [P] [C3] Teste de entrega definitiva: segunda assinatura 409 e marcação de etapa depois da entrega 409, FR-007 e SC-004, em `.../guiaobra/EntregaDefinitivaTest.java`
- [x] T009 [P] [C3] Teste de que `entregas_obra` marca a obra como concluída para consulta da HU-19 e que os lançamentos continuam permitidos, FR-008, em `.../guiaobra/ObraConcluidaTest.java`
- [x] T010 [P] [C1] Teste de persistência do progresso entre chamadas e aparelhos, FR-012 e SC-002, em `.../guiaobra/PersistenciaTest.java`
- [x] T011 [P] [C3] Teste de que a imagem da assinatura e os dados do cliente não aparecem em log, FR-010 e SC-005, em `.../guiaobra/SemSegredoEmLogTest.java`
- [x] T012 [P] Teste de segurança: rotas exigem Administrador e inclusão no `ControllersProtegidosTest`, FR-010, em `.../guiaobra/SegurancaTest.java`
- [x] T013 [P] Teste de repositório com Testcontainers: restrições `CHECK` e `UNIQUE` das duas tabelas, FR-002 e FR-007, em `.../guiaobra/MigracoesTest.java`

## Fase 3: Implementação da API

- [x] T014 [P] `ListaGuia`, `GuiaEtapaModel`, `EntregaObraModel` e repositórios com `JdbcTemplate` (`INSERT ... ON CONFLICT DO NOTHING` na criação) em `API/business/guiaobra/`, FR-002
- [x] T015 [P] `ModeloGuia` com os textos de FR-004 e FR-005 em `API/business/guiaobra/ModeloGuia.java`
- [x] T016 [C1] `GuiaObraService`: criar e ler a guia, marcar etapa, contadores, `podeAssinar`, FR-001 a FR-003 e FR-012, em `API/business/guiaobra/GuiaObraService.java`
- [x] T017 [C3] Registro da entrega: valida PNG e tamanho, exige etapas concluídas, rejeita duplicidade, FR-006, FR-007 e FR-008, em `GuiaObraService.java`
- [x] T018 [C1] `GuiaObraController` com `@PreAuthorize("hasRole('ADMIN')")` na classe e rotas `GET`, `PUT etapas`, `POST entrega` e `GET assinatura` em `ApiResponse`, FR-010, em `API/business/guiaobra/GuiaObraController.java`
- [x] T019 [P] Garantir que nenhum log recebe a imagem (sem `toString` do corpo; filtro de log sem corpo), FR-010, em `API/business/guiaobra/`

**Ponto de verificação**: `mvn test` verde; `curl` do quickstart responde 400, 422, 201 e 409 nas situações descritas.

## Fase 4: App (Cenários 1 a 4)

### Testes primeiro

- [ ] T020 [P] [C1] Teste do componente de lista (risco no texto, contador "X de Y concluídos"), FR-003, em `vidro-app/src/tests/Checklist.test.tsx`
- [ ] T021 [P] [C3] Teste do botão "Assinar" desabilitado sem desenho ou com etapa pendente e do aviso, FR-006, em `vidro-app/src/tests/GuiaObra.test.tsx`
- [ ] T022 [P] [C1] Teste do aviso de falta de conexão e da reversão da marca, FR-009, em `vidro-app/src/tests/GuiaObraOffline.test.tsx`
- [ ] T023 [P] [C3] Teste e2e: marcar etapas, recarregar, assinar e ver somente leitura, CA-1 a CA-5, em `vidro-app/e2e/guia-obra.spec.ts`

### Implementação

- [ ] T024 [P] Cliente da API da guia em `vidro-app/src/lib/guiaObra/api.ts`
- [ ] T025 [C1] `Checklist.tsx` (porte do protótipo `Screens2.tsx`) com caixa de marcar de alvo confortável, texto riscado e contador, CA-2, em `vidro-app/src/components/relatorio/Checklist.tsx`
- [ ] T026 [C1] Aba "Guia instalador/cliente" com as duas listas e títulos, CA-1, CA-3, CA-4 e FR-011, em `vidro-app/src/components/relatorio/GuiaObra.tsx`
- [ ] T027 [C3] Área de assinatura final reutilizando o `AssinaturaCampo` da HU-14 (`vidro-app/src/components/proposta/AssinaturaCampo.tsx`, parametrizando rótulo e retorno da imagem se necessário) com rótulo "Assinatura final de entrega (cliente)", confirmação antes de assinar e exibição de "Entregue em", CA-5, FR-006 e FR-007, em `GuiaObra.tsx`
- [ ] T028 [C1] Marcação com atualização imediata, reversão e aviso "Sem conexão. Conecte-se para marcar etapas.", FR-009, em `GuiaObra.tsx`
- [ ] T029 [C4] Modo somente leitura após a entrega e estado para orçamento só com vidro, FR-004 e FR-007, em `GuiaObra.tsx`
- [ ] T030 [C1] Registrar a aba em `abasRelatorio` no lugar de "Disponível em breve." (HU-15), CA-1, em `vidro-app/src/lib/orcamentos/relatorio/abas.ts`

## Fase 5: Verificação e acabamento

- [ ] T031 [P] Conferir a aba e a assinatura em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque confortáveis, SC-003
- [ ] T032 Executar o `quickstart.md` completo e medir o tempo de marcar etapa, SC-001, registrando no pull request
- [ ] T033 Avisar a HU-19 e a HU-23 de que `entregas_obra` define "Concluída" e "em andamento" (nota no pull request), FR-008
- [ ] T034 Rodar a checagem de tipos (`tsc` sem emissão de arquivos), build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a ferramenta geradora)

## Dependências

- T001 e T002 antes de T013, T014 e T015.
- Testes T003 a T013 antes da implementação T014 a T019.
- T014 e T015 antes de T016; T016 antes de T017 e T018; T018 antes de T024.
- T024 antes de T025 a T030; T030 depois de T026; T034 por último.
