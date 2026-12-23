# Tarefas: HU-11 Montar orçamento com itens de vidro

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/orcamentos.md](./contracts/orcamentos.md), [research.md](./research.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: a API e o app vêm da HU-01; as HUs 05 e 06 fornecem `clientes` e `materiais`. Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Cálculo crítico (testes primeiro, Cenários 2 e 3)

- [x] T001 [P] [C2] Estender (não recriar) o arquivo de vetores `vidro-api/src/test/resources/calculo/vetores-calculo.json` criado pela HU-10, acrescentando os casos de `research.md` D2 (área, valor do item, instalação, total, casos de HALF_UP) (FR-010, SC-002)
- [x] T002 [P] [C2] Estender o teste de `Arredondamento` da HU-10 com (4 casas na área, 2 casas HALF_UP, 1,545 vira 1,55) em `vidro-api/src/test/java/br/com/artevidros/orcamentos/calculo/ArredondamentoTest.java` (FR-010)
- [x] T003 [P] [C2] Estender o teste de `CalculoVidro` da HU-10 com os vetores: área do item e valor do item, medidas com 1 casa decimal, em `.../calculo/CalculoVidroTest.java` (FR-002, FR-010, CA-2)
- [x] T004 [P] [C3] Teste de `CalculoOrcamento`: área total, valor dos itens, instalação percentual e total, com 0%, 15% e 100% de instalação, em `.../calculo/CalculoOrcamentoTest.java` (FR-004, FR-007, FR-010, CA-4)
- [x] T005 [P] [C2] Teste que garante `BigDecimal` sem `double` ou `float` nas classes de cálculo (varredura de código por ArchUnit ou teste de reflexão) em `.../calculo/SemPontoFlutuanteTest.java` (FR-010)
- [x] T006 Reaproveitar `Arredondamento` e `CalculoVidro` criados pela HU-10 (sem recriar) e implementar `CalculoOrcamento` (classe pura, sem Spring) em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/calculo/` (FR-010)
- [x] T007 [P] [C2] Atualizar a cópia de `vetores-calculo.json` em `vidro-app/src/tests/fixtures/vetores-calculo.json` (criada pela HU-10) e manter o teste de igualdade dos dois arquivos em `vidro-app/src/tests/fixtures/vetores.test.ts` (SC-002)
- [x] T008 [P] [C2] Teste Vitest do cálculo no app com os mesmos vetores em `vidro-app/src/tests/calculo.test.ts` (FR-004, FR-010, SC-002)
- [x] T009 [C2] Estender com `decimal.js` o `calculo.ts` da HU-10 (sem recriar) em `vidro-app/src/lib/orcamentos/calculo.ts` (FR-010, FR-004)

**Ponto de verificação**: testes de cálculo verdes na API e no app com resultado idêntico.

## Fase 2: API de orçamentos (Cenários 1, 2, 4 e 5)

### Testes primeiro

- [x] T010 [P] [C1] Teste de criação do rascunho: status RASCUNHO, um item, erros "Escolha o cliente." e "Informe a descrição da obra.", em `vidro-api/src/test/java/br/com/artevidros/orcamentos/CriarOrcamentoTest.java` (FR-001, CA-1)
- [x] T011 [P] [C2] Teste de validação de medidas e quantidade (zero, negativo, acima de 1000, quantidade fora de 1 a 999) em `.../orcamentos/ValidacaoItemTest.java` (FR-002, FR-012, CA-2)
- [x] T012 [P] [C2] Teste de itens: sem item é recusado; item removido fica inativo; ao menos um item ativo, em `.../orcamentos/ItensOrcamentoTest.java` (FR-003, CA-3)
- [x] T013 [P] [C2] Teste de cliente inativo e de material inativo ou fora de vidro em m², em `.../orcamentos/ReferenciasAtivasTest.java` (FR-013)
- [x] T014 [P] [C5] Teste de numeração sequencial (#0001, #0002), sem reaproveitar número, e idempotência por `idLocal`, em `.../orcamentos/NumeracaoIdempotenciaTest.java` (FR-009, FR-006, SC-004)
- [x] T015 [P] [C5] Teste de percentual de instalação e validade por orçamento e dos padrões vindos de configuração, em `.../orcamentos/InstalacaoValidadeTest.java` (FR-007, FR-008)
- [x] T016 [P] [C4] Teste de salvar rascunho (PUT), incremento de versão, conflito 409 e retorno do orçamento atual, em `.../orcamentos/SalvarRascunhoTest.java` (FR-005, FR-015, CA-5)
- [x] T017 [P] [C4] Teste de congelamento: depois de `congelar`, o PUT é recusado e a mudança de preço do material não altera o orçamento, em `.../orcamentos/CongelarPrecoTest.java` (FR-011, SC-005)
- [x] T018 [P] [C4] Teste de recálculo no servidor que ignora totais enviados pelo cliente, em `.../orcamentos/RecalculoServidorTest.java` (FR-016)
- [x] T019 [P] Teste de segurança e de log: rotas exigem Administrador (inclui `ControllersProtegidosTest`) e nenhum dado pessoal nem valor aparece em log, em `.../orcamentos/SegurancaOrcamentoTest.java` (FR-014)

### Implementação

- [x] T020 Criar `vidro-api/src/main/resources/db/migration/V11_1__criar_orcamentos.sql` (data-model.md)
- [x] T021 Criar `vidro-api/src/main/resources/db/migration/V11_2__criar_orcamento_itens.sql` (data-model.md)
- [x] T022 [P] Gerar `OrcamentoModel`, `OrcamentoItemModel`, `OrcamentoDTO`, `OrcamentoRequest`, `OrcamentoMapper` e `OrcamentoRepository` (JdbcTemplate) em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/` (FR-001, FR-002)
- [x] T023 `OrcamentoValidation` com as mensagens do contrato (FR-001, FR-002, FR-012, FR-013)
- [x] T024 `OrcamentoService`: criar idempotente, salvar com versão, recalcular com preço vigente, gravar snapshot (`vidro_nome`, `vidro_preco_m2`), remover item (lógico) e `congelar` (FR-003, FR-005, FR-006, FR-011, FR-015, FR-016)
- [x] T025 Parâmetros `arte-vidros.orcamento.instalacao-padrao-percentual` e `validade-padrao-dias` em `vidro-api/src/main/resources/application.properties` e leitura no serviço (FR-007, FR-008)
- [x] T026 `OrcamentoController` com `@PreAuthorize("hasRole('ADMIN')")`, rotas POST, GET por id e PUT, bloqueio das rotas herdadas que inativam ou excluem orçamento (a máquina de estados fica nas HUs 13 e 15), e tratamento 409 e 422 no `GlobalExceptionHandler` (FR-014)

**Ponto de verificação**: `mvn test` verde; criar e salvar orçamento por `curl`.

## Fase 3: App (Cenários 1 a 5)

### Testes primeiro

- [x] T027 [P] [C1] Teste do formulário inicial: cliente e descrição obrigatórios e status Rascunho, em `vidro-app/src/tests/orcamento/NovoOrcamento.test.tsx` (FR-001, CA-1)
- [x] T028 [P] [C2] Teste do item: desenho proporcional, valor do item, adicionar e remover, sem remover o último, em `.../orcamento/ItemVidro.test.tsx` (FR-002, FR-003, CA-2, CA-3)
- [x] T029 [P] [C3] Teste do resumo: atualiza a cada mudança e usa o percentual de instalação, em `.../orcamento/Resumo.test.tsx` (FR-004, FR-007, CA-4, SC-001)
- [x] T030 [P] [C4] Teste do rascunho local: salva ao sair e a cada pausa, marca "Aguardando sincronização", reenvia sem duplicar, em `.../orcamento/RascunhoLocal.test.tsx` (FR-005, FR-006, CA-5, CA-6, SC-004)
- [x] T031 [P] [C4] Teste e2e offline: criar e editar sem rede, religar e ver número, em `vidro-app/e2e/orcamento-offline.spec.ts` (FR-006, FR-009, CA-6, SC-004)
- [x] T032 [P] [C3] Teste e2e de cobertura em 320, 390 e 820 px, sem rolagem horizontal, em `vidro-app/e2e/orcamento-layout.spec.ts` (SC-003)

### Implementação

- [x] T033 [P] [C1] Cliente da API de orçamentos em `vidro-app/src/lib/orcamentos/api.ts` (contrato em `contracts/orcamentos.md`)
- [ ] T034 [P] [C4] Armazenamento local do rascunho e fila de envio idempotente em `vidro-app/src/lib/orcamentos/local.ts`, integrado ao módulo de sincronização da HU-22 (FR-005, FR-006)
- [x] T035 [C1] Tela "Novo orçamento" (cliente ativo, descrição, percentual de instalação e validade) em `vidro-app/src/app/sistema/orcamentos/novo/page.tsx`, portando `Screens.tsx` do protótipo (FR-001, FR-007, FR-008, CA-1)
- [x] T036 [P] [C2] Componentes `ItemVidro` e `DesenhoPeca` (seletor de vidro ativo, largura, altura e quantidade com teclado numérico, vírgula decimal) em `vidro-app/src/components/orcamento/` (FR-002, FR-012, FR-013, CA-2)
- [x] T037 [C2] Adicionar e remover itens com a regra do último item em `vidro-app/src/app/sistema/orcamentos/[ref]/page.tsx` (FR-003, CA-3)
- [x] T038 [C3] `ResumoOrcamento` (área total, itens, instalação, total) calculado no aparelho em `vidro-app/src/components/orcamento/ResumoOrcamento.tsx` (FR-004, CA-4, SC-001)
- [x] T039 [C4] Salvar automático ao sair e a cada pausa, tratamento de 409 com aviso e reenvio sobre a versão atual, e exibição dos valores do servidor após sincronizar em `.../[ref]/page.tsx` (FR-005, FR-015, FR-016, CA-5)
- [x] T040 [C5] Mostrar "Sem número" e a marca "Aguardando sincronização" até o servidor numerar; formatar `#0001` (FR-009, CA-6)
- [x] T041 [C4] Somente leitura para orçamento fora de Rascunho e aviso de cliente ou material inativo (FR-011, FR-013)
- [x] T042 [C3] Ligar o botão "Usar no orçamento" da calculadora (HU-10) ao novo orçamento com o item preenchido em `vidro-app/src/app/sistema/calculadora/` (CA-2)

## Fase 4: Acabamento

- [x] T043 [P] Conferir as telas em 320, 390 e 820 px e desktop, sem rolagem horizontal, alvos de toque confortáveis (SC-003)
- [ ] T044 Executar o roteiro de `quickstart.md`, inclusive offline, e registrar o resultado no pull request (SC-001, SC-004, SC-005)
- [ ] T045 Rodar `tsc --noEmit`, build do app, `mvn test` (testes de cálculo verdes) e abrir o pull request para a `dev` (sem emoji)

## Fase: Contratos com outras HUs

- [x] T046 [P] Teste dos contratos `VinculoClienteVerificador`, `HistoricoClienteFonte` (HU-05) e `VinculoMaterialVerificador` (HU-06): cliente ou material com orçamento responde "em uso", e o histórico do cliente lista os orçamentos, em `vidro-api/src/test/java/br/com/artevidros/orcamentos/VinculosTest.java`
- [x] T047 Implementar os três contratos em `vidro-api/src/main/java/br/com/artevidros/business/orcamentos/vinculo/` consultando `orcamentos.cliente_id` e `orcamento_itens.material_id`, mantendo as chaves estrangeiras para `clientes` e `materiais` na `V11_1`
- [ ] T048 [P] Ler no endereço de novo orçamento os parâmetros `tipologia` (HU-08/HU-09) e `largura`, `altura`, `quantidade` e `material` (HU-10), pré-preenchendo o item, e aceitar `clienteIdLocal` para cliente criado offline (HU-22, `CRIAR_CLIENTE`) em `vidro-app/src/app/sistema/orcamentos/novo/` e `vidro-app/src/lib/orcamentos/local.ts`

---

## Dependências

- T006 depende de T001 a T005; T009 depende de T007 e T008.
- Testes T010 a T019 antes da implementação T020 a T026; T020 antes de T021; T022 depende de T006 e T021.
- Testes T027 a T032 antes de T033 a T042; T033 depende de T026; T034 depende da HU-22.
- T043 a T045 por último.
