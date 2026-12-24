# Tarefas: HU-27 Gerar contratos e recibos

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/documentos.md](./contracts/documentos.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: a API (HU-01), os orçamentos (HU-11 e HU-15), a proposta em PDF (HU-13) e o financeiro (HU-19) já existem quando esta HU for implementada. `BR` abrevia `vidro-api/src/main/java/br/com/artevidros` e `TS` abrevia `vidro-api/src/test/java/br/com/artevidros`.

## Fase 1: Base da API

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V27_1__criar_modelos_contrato.sql` com o modelo de exemplo (data-model.md, FR-012)
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V27_2__criar_contratos.sql` (data-model.md, FR-004)
- [x] T003 Criar `vidro-api/src/main/resources/db/migration/V27_3__criar_recibos.sql` (data-model.md, FR-005)
- [x] T004 [P] Gerar os esqueletos dos módulos com a skill `java-arquitetura` em `BR/business/contratos/` e `BR/business/recibos/`
- [x] T005 Verificar o gerador de PDF e a logo da HU-13; se não houver componente genérico de documento, extrair o mínimo (cabeçalho com logo, título, parágrafos, rodapé) para `BR/core/pdf/`; adicionar `pdfbox` em escopo de teste em `vidro-api/pom.xml` (FR-008)
- [x] T006 [P] Criar a interface de consulta `OrcamentoDocumentoConsulta` (número, situação, valor total, descrição dos itens, nome e telefone do cliente) e seu adaptador sobre os serviços de orçamentos e clientes, em `BR/business/contratos/fonte/`, também usada por `recibos` (FR-001, FR-002, FR-009)
- [x] T007 [P] Propriedades `empresa.nome=Arte Vidros` e `empresa.documento` (vazia por padrão) em `vidro-api/src/main/resources/application.properties` (FR-013)

## Fase 2: Regras e documentos na API (Cenários 1 a 5)

### Testes primeiro

- [x] T008 [P] [C5] Teste de `ContratoRenderizador`: substitui os campos da lista, formata R$ e datas, não deixa `{{` no texto, FR-011, FR-014 e SC-004, em `TS/contratos/ContratoRenderizadorTest.java`
- [x] T009 [P] [C5] Teste de validação do modelo (campo desconhecido, texto vazio ou acima de 20.000, faixas de entrada, prazo e garantia), FR-003 e FR-011, em `TS/contratos/ModeloValidacaoTest.java`
- [x] T010 [P] [C5] Teste de versionamento: salvar cria nova versão e inativa a anterior, sempre uma vigente, `exemplo` passa a falso, FR-010, FR-012 e CA-5, em `TS/contratos/ModeloVersaoTest.java`
- [x] T011 [P] [C1] Teste de gerar contrato com contratada, contratante, objeto, valor, prazo e garantia preenchidos, com complemento opcional, FR-001, FR-013 e CA-1, em `TS/contratos/GerarContratoTest.java`
- [x] T012 [P] [C1] Teste de parâmetros: padrões do modelo quando omitidos e faixas recusadas, FR-003, em `TS/contratos/ContratoParametrosTest.java`
- [x] T013 [P] [C1] Teste de situação do orçamento: só Aprovado gera contrato, demais 422, inexistente 404, FR-002, em `TS/contratos/ContratoStatusTest.java`
- [x] T014 [P] [C1] Teste de substituição: gerar de novo inativa o contrato anterior e mantém um vigente, FR-004, em `TS/contratos/ContratoSubstituirTest.java`
- [x] T015 [P] [C1] Teste de entrada e restante: arredondamento meio para cima, restante por subtração, soma exata em vários percentuais, FR-014 e SC-002, em `TS/contratos/EntradaRestanteTest.java`
- [x] T016 [P] [C5] Teste de cópia do texto: editar o modelo depois não altera contratos já gerados, FR-010 e SC-005, em `TS/contratos/ContratoSnapshotTest.java`
- [x] T017 [P] [C2] Teste de gerar recibo com número sequencial, cliente, valor, data e referência, FR-005 e CA-2, em `TS/recibos/GerarReciboTest.java`
- [x] T018 [P] [C2] Teste do limite da soma dos recibos e de duas gravações simultâneas que estourariam o valor, FR-006, em `TS/recibos/ReciboSomaTest.java`
- [x] T019 [P] [C2] Teste do valor sugerido (entrada do contrato ou 50% sem contrato; depois, saldo sem recibo), FR-006, em `TS/recibos/ReciboValorSugeridoTest.java`
- [x] T020 [P] [C2] Teste de cancelar e reativar recibo (sai da soma, número não reaproveitado, reativar respeita o limite, sem edição), FR-007, em `TS/recibos/ReciboCancelarTest.java`
- [x] T021 [P] [C3] Teste dos PDFs: começa com `%PDF`, texto extraído traz nome Arte Vidros, valores e referência, sem `{{`, sem emoji, com imagem da logo, linhas de assinatura no contrato, FR-008, FR-017, CA-3, SC-004 e SC-006, em `TS/contratos/PdfDocumentosTest.java`
- [x] T022 [P] [C4] Teste de `whatsappCliente`: só dígitos, nulo sem telefone, e telefone não gravado em nenhuma tabela, FR-009 e FR-018, em `TS/contratos/WhatsappClienteTest.java`
- [x] T023 [P] Teste de que nome, telefone, complemento e texto dos documentos não aparecem nos registros, FR-018, em `TS/contratos/SemDadosPessoaisEmLogTest.java`
- [x] T024 [P] Atualizar `TS/ControllersProtegidosTest.java` para incluir `ModeloContratoController`, `ContratoController` e `ReciboController` e as rotas herdadas, FR-016

### Implementação

- [x] T025 `ModeloContratoModel`, repositório, serviço (nova versão em transação), validação e `ModeloContratoController` com `@PreAuthorize("hasRole('ADMIN')")`, em `BR/business/contratos/` (FR-003, FR-010, FR-011, FR-012, FR-016)
- [x] T026 `ContratoRenderizador` (função pura, lista fechada de campos, formatação pt-BR) em `BR/business/contratos/ContratoRenderizador.java` (FR-011, FR-014)
- [x] T027 `ContratoModel`, repositório, `ContratoService` (validar Aprovado, calcular entrada e restante, gravar texto preenchido, substituir o vigente) e `ContratoController`, em `BR/business/contratos/` (FR-001, FR-002, FR-003, FR-004, FR-013, FR-014, FR-016)
- [x] T028 `ReciboModel`, repositório, `ReciboService` (trava `pg_advisory_xact_lock`, limite da soma, valor sugerido, cancelar) e `ReciboController`, em `BR/business/recibos/` (FR-005, FR-006, FR-007, FR-016)
- [x] T029 `ContratoPdfService` e `ReciboPdfService` sobre o gerador de PDF, com logo, texto e linhas de assinatura, respostas binárias com `Cache-Control: no-store`, em `BR/business/contratos/` e `BR/business/recibos/` (FR-008, FR-017)
- [x] T030 Mapear 404 e 422 de documentos no `GlobalExceptionHandler` com as mensagens do contrato, em `BR/core/exception/GlobalExceptionHandler.java` (FR-002, FR-006)

**Ponto de verificação**: `mvn test` verde; contrato, recibo e PDFs saem por `curl`.

## Fase 3: App, tela de contratos e recibos (Cenários 1 a 5)

### Testes primeiro

- [x] T031 [P] [C4] Teste de `compartilhar.ts`: normaliza telefone, monta o link do WhatsApp, usa o compartilhamento com arquivo quando existe e cai no download mais link quando não, FR-009, em `vidro-app/src/tests/compartilhar.test.ts`
- [x] T032 [P] [C1] Teste dos componentes `ContratoPapel` e `ReciboPapel` e da troca de abas com os campos do documento, CA-1 e CA-2, em `vidro-app/src/tests/DocumentosAbas.test.tsx`
- [x] T033 [P] [C5] Teste do `EditorModelo`: aviso de modelo de exemplo, campo desconhecido, contagem de caracteres, FR-011 e FR-012, em `vidro-app/src/tests/EditorModelo.test.tsx`
- [x] T034 [P] [C1] Teste dos formulários: botão desabilitado durante o envio e aviso "Sem conexão. Contratos e recibos exigem conexão.", FR-015, em `vidro-app/src/tests/DocumentosOffline.test.tsx`
- [x] T035 [P] [C1] Teste e2e: gerar contrato, gerar recibo, PDF, envio e edição do modelo, CA-1 a CA-5, em `vidro-app/e2e/documentos.spec.ts`

### Implementação

- [x] T036 [P] Cliente da API com download autenticado de PDF em `vidro-app/src/lib/documentos/api.ts` (FR-008)
- [x] T037 [P] `compartilhar.ts` (compartilhamento do aparelho com o PDF, alternativa de baixar e abrir `wa.me`) em `vidro-app/src/lib/documentos/compartilhar.ts` (CA-4, FR-009)
- [x] T038 [C1] `ContratoPapel.tsx` e `FormGerarContrato.tsx` portando a tela `Contratos` do protótipo (`vidro-docs/prototipo/components/Screens2.tsx`), com entrada, prazo, garantia e complemento, em `vidro-app/src/components/documentos/` (CA-1, FR-001, FR-003)
- [x] T039 [C2] `ReciboPapel.tsx` e `ReciboForm.tsx` (valor sugerido, soma, cancelar) em `vidro-app/src/components/documentos/` (CA-2, FR-005, FR-006, FR-007)
- [x] T040 [C3] Botões "Gerar PDF" e "Enviar por WhatsApp" nos dois documentos, com aviso "Cliente sem telefone cadastrado. Anexe o PDF manualmente." em `vidro-app/src/components/documentos/` (CA-3, CA-4, FR-008, FR-009)
- [x] T041 [C5] `EditorModelo.tsx` (título, texto, valores padrão, lista de campos permitidos, aviso de exemplo) em `vidro-app/src/components/documentos/EditorModelo.tsx` (CA-5, FR-010, FR-011, FR-012)
- [x] T042 Rota `vidro-app/src/app/sistema/documentos/page.tsx`, entrada "Contratos e recibos" no menu Mais (`vidro-app/src/components/AppShell.tsx`) e atalho a partir do relatório do orçamento aprovado
- [x] T043 Estado offline: aviso, ações desabilitadas e service worker sem cache de `/api/contratos` e `/api/recibos`, na configuração do PWA e em `vidro-app/src/components/documentos/` (FR-015, FR-019)
- [x] T044 [P] Conferir telas, formulários e editor em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)

## Fase 4: Verificação e acabamento

- [ ] T045 Medir SC-001 (contrato em até 3 toques e PDF em até 5 s em 4G) e registrar o resultado no pull request
- [ ] T046 Executar o roteiro de `quickstart.md` completo
- [ ] T047 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem assinatura de ferramentas)

## Dependências

- T001 antes de T002; T002 antes de T003; T001 a T003 antes de T025 a T028; T004 antes de T025 a T029; T005 antes de T029; T006 antes de T027 e T028.
- Testes T008 a T024 antes da implementação T025 a T030.
- T027 e T028 antes de T036; testes T031 a T035 antes de T036 a T043.
- T037 antes de T040; T042 depende de T038 a T041; T046 e T047 por último.
