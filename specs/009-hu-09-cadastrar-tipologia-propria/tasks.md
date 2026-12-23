# Tarefas: HU-09 Cadastrar tipologia própria

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/tipologias-proprias.md](./contracts/tipologias-proprias.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (base), da HU-07 (linhas) e da HU-08 (tabela, controlador e biblioteca). `.../` abrevia `vidro-api/src/test/java/br/com/artevidros/tipologias/`.

## Fase 1: Regra de cálculo da prévia (Cenário 2), testes primeiro

- [ ] T001 [P] [C2] Criar o arquivo de vetores `vidro-app/src/tests/esquadria/vetores-lista-corte.json` com os casos P1 a P9 do contrato (FR-009, SC-004)
- [ ] T002 [P] [C2] Teste de `listaDeCorte` com os vetores: quantidades, medidas a 1 casa HALF_UP (53,25 vira 53,3), ângulos 45/45 e 90/90, desconto igual ou maior que o vão, sem valores fixos no código, FR-008, FR-009, CA-4, CA-5 e SC-004, em `vidro-app/src/tests/esquadria/listaCorte.test.ts`
- [ ] T003 [C2] Implementar `listaDeCorte` com `decimal.js` em `vidro-app/src/lib/esquadria/listaCorte.ts` (FR-008, FR-009)

## Fase 2: API (Cenários 1, 2 e 3)

### Testes primeiro

- [ ] T004 Criar `vidro-api/src/main/resources/db/migration/V9_1__indice_nome_tipologia.sql` (data-model.md; FR-010)
- [ ] T005 [P] [C1] Teste de validação: nome vazio, só espaços e acima de 80, folhas fora de 1 a 8, categoria e modelo inválidos, trespasse e desconto negativos e fora da faixa, FR-003, FR-006, FR-010, FR-014, CA-6 e SC-005, em `.../TipologiaValidationTest.java`
- [ ] T006 [P] [C1] Teste de `POST`: 201 com `propria` verdadeiro; vidro descarta campos de alumínio; alumínio copia trespasse e desconto da linha quando ausentes e assume meia esquadria verdadeira; `propria` enviado no corpo é ignorado, FR-011, FR-012, FR-014 e CA-7, em `.../TipologiaCadastroTest.java`
- [ ] T007 [P] [C1] Teste de 422: linha inexistente ou inativa ("Escolha uma linha de alumínio ativa.") e nome repetido, inclusive contra a biblioteca; nome de tipologia excluída volta a ficar livre, FR-010, FR-014 e SC-005, em `.../TipologiaRegrasTest.java`
- [ ] T008 [P] [C3] Teste de `DELETE`: própria responde 200 e fica inativa; biblioteca responde 422; inexistente responde 404; orçamento não é afetado, FR-013 e CA-7, em `.../TipologiaExclusaoTest.java`
- [ ] T009 [P] Estender `vidro-api/src/test/java/br/com/artevidros/ControllersProtegidosTest.java` e testar 401 sem sessão e 403 com token restrito em `POST` e `DELETE`, FR-017
- [ ] T010 Atualizar `vidro-api/src/test/java/br/com/artevidros/tipologias/TipologiaSomenteLeituraTest.java` da HU-08: `PUT` segue 405; `DELETE` passa a seguir o contrato desta HU (FR-013)

### Implementação

- [ ] T011 `TipologiaRequest` e `TipologiaValidation` com as mensagens literais do contrato em `vidro-api/src/main/java/br/com/artevidros/business/tipologias/` (FR-003, FR-006, FR-010, FR-014)
- [ ] T012 `TipologiaService.cadastrar` (grava `propria = true`, copia valores da linha, descarta campos de alumínio em vidro, valida linha ativa e nome único) e método no `TipologiaRepository` em `business/tipologias/` (FR-011, FR-012, FR-014)
- [ ] T013 `TipologiaService.excluir` (exclusão lógica, só próprias) em `business/tipologias/TipologiaService.java` (FR-013)
- [ ] T014 `POST` e `DELETE` no `TipologiaController` com envelope `ApiResponse` e `PUT` sem mapeamento (405), em `business/tipologias/TipologiaController.java` (FR-017)

**Ponto de verificação**: `mvn test` verde; `curl` de `POST` e `DELETE` conforme o quickstart.

## Fase 3: App (Cenários 1, 2 e 3)

### Testes primeiro

- [ ] T015 [P] [C1] Teste do formulário: campos, valores padrão, folhas limitadas de 1 a 8, "Informe o nome da tipologia.", nome acima de 80, Salvar desabilitado durante o envio, CA-1, CA-6, FR-001, FR-002, FR-003, FR-010 e FR-018, em `vidro-app/src/tests/tipologias/FormularioTipologia.test.tsx`
- [ ] T016 [P] [C1] Teste da prévia do desenho: muda ao alterar categoria, folhas ou modelo, sem chamada de rede, CA-2, FR-004 e SC-002, em `vidro-app/src/tests/tipologias/PreviaDesenho.test.tsx`
- [ ] T017 [P] [C2] Teste da linha: preenche trespasse e desconto, valores editáveis, troca de linha sobrescreve, valor negativo recusado, CA-3, FR-005 e FR-006, em `vidro-app/src/tests/tipologias/LinhaDescontos.test.tsx`
- [ ] T018 [P] [C2] Teste da meia esquadria e da prévia de corte: 45/45 e 90/90, prévia atualiza com qualquer campo, troca para vidro descarta os campos de alumínio, desconto igual ou maior que o vão, CA-4, CA-5, FR-007, FR-008 e FR-012, em `vidro-app/src/tests/tipologias/PreviaListaCorte.test.tsx`
- [ ] T019 [P] [C1] Teste do estado sem linha ativa (aviso, atalho e Salvar desabilitado), FR-015, em `vidro-app/src/tests/tipologias/SemLinha.test.tsx`
- [ ] T020 [P] [C3] Teste da exclusão: botão só em própria, texto da confirmação, cancelar não exclui, FR-013 e CA-7, em `vidro-app/src/tests/tipologias/ConfirmarExclusao.test.tsx`
- [ ] T021 [P] [C1] Teste offline: formulário e prévia usam as linhas locais, salvar e excluir avisam "Sem conexão. Conecte-se para salvar a tipologia." e mantêm os dados, o cache local é atualizado após sucesso, FR-016, em `vidro-app/src/tests/tipologias/Offline.test.tsx`
- [ ] T022 [P] [C1] Teste e2e: cadastrar de alumínio e de vidro, nome vazio, nome repetido, etiqueta "Minha" e excluir, CA-1 a CA-7, em `vidro-app/e2e/tipologia-propria.spec.ts`

### Implementação

- [ ] T023 [P] Acrescentar criar e excluir ao cliente da API em `vidro-app/src/lib/tipologias/api.ts` (contrato desta HU)
- [ ] T024 `FormularioTipologia` com nome, categoria, folhas, modelo, linha, trespasse, desconto e meia esquadria, usando `DesenhoTipologia` da HU-08, em `vidro-app/src/components/tipologias/FormularioTipologia.tsx` (FR-001 a FR-007, FR-010, FR-018, CA-1 a CA-4, CA-6)
- [ ] T025 `PreviaListaCorte` (tabela de peças para o vão de 200 x 120 cm, usando `listaDeCorte`) em `vidro-app/src/components/tipologias/PreviaListaCorte.tsx` (FR-008, FR-009, CA-5)
- [ ] T026 `ConfirmarExclusao` e botão "Excluir" nos cartões próprios em `vidro-app/src/components/tipologias/ConfirmarExclusao.tsx` e `vidro-app/src/components/tipologias/CartaoTipologia.tsx` (FR-013, CA-7)
- [ ] T027 Aviso de ausência de linha ativa com atalho para `vidro-app/src/app/sistema/linhas-aluminio` e Salvar desabilitado, em `FormularioTipologia.tsx` (FR-015)
- [ ] T028 Atualizar a cópia local da biblioteca após salvar ou excluir e avisos de falta de conexão em `vidro-app/src/lib/tipologias/cache.ts` (FR-016)
- [ ] T029 Botão "+ Nova tipologia" na página da biblioteca, mensagem "Tipologia cadastrada." e retorno ao filtro Minhas em `vidro-app/src/app/sistema/tipologias/page.tsx` (FR-001, FR-011, CA-1, CA-7)

## Fase 4: Acabamento

- [ ] T030 [P] Conferir formulário, prévia e confirmação em 320, 390 e 820 px e desktop, sem rolagem horizontal e com alvos de toque confortáveis (SC-003, FR-018)
- [ ] T031 Executar o roteiro de `quickstart.md`, cronometrar o cadastro de uma tipologia de alumínio (SC-001) e registrar no pull request
- [ ] T032 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- HU-01, HU-07 e HU-08 concluídas antes de T004 e T023.
- T001 e T002 antes de T003; T003 antes de T025.
- T004 antes de T007 e T012; testes T005 a T010 antes da implementação T011 a T014.
- Testes T015 a T022 antes da implementação T023 a T029.
- T014 antes de T023; T024 e T025 antes de T029; T026 depende do `CartaoTipologia` da HU-08.
- T030 a T032 por último.
