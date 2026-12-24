# Tarefas: HU-29

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/resumo-fiscal.md](./contracts/resumo-fiscal.md)
**Pré-requisito**: HU-30, HU-13 e HU-15. `BR` = `vidro-api/src/main/java/br/com/artevidros`, `TS` = `vidro-api/src/test/java/br/com/artevidros`, `APP` = `vidro-app/src`.

## Fase 1: Marcação (Cenário 1)

- [x] T001 [C1] Testes: padrão falso, marcação ao definir o cliente, CNPJ forçado, desmarcar CPF, recusado 409, em `TS/resumofiscal/SolicitarNfTest.java` (FR-001, FR-002, FR-004, CA-1 a CA-4)
- [x] T002 Migração em `vidro-api/src/main/resources/db/migration/`, com número maior que o da última aplicada (FR-001)
- [x] T003 [C1] `solicitarNf` em `OrcamentoModel`, `OrcamentoRequest`, `OrcamentoDTO`, `OrcamentoService`, repositório e rota `PUT /api/orcamentos/{id}/nota` em `BR/business/orcamentos/` (FR-002, FR-004)
- [x] T004 [C1] Campo, alerta e aviso em `APP/components/orcamento/CamposOrcamento.tsx`, usando o `tipoDocumento` do cliente, e sincronização em `APP/lib/orcamentos/`, com testes (FR-002, FR-003)

## Fase 2: Resumo e PDF (Cenários 2 e 3)

- [x] T005 [P] [C2] Testes das pendências, situação e autorização em `TS/resumofiscal/PendenciasTest.java` (FR-005, FR-006, FR-012, CA-5, CA-6)
- [x] T006 [P] [C3] Testes da montagem: materiais, serviços, total, valor unitário com dízima, instalação zero, em `TS/resumofiscal/MontagemTest.java` (FR-008, FR-009, FR-010, SC-001)
- [x] T007 [P] [C3] Testes do PDF: rótulos, rodapé literal, A4, 40 itens, em `TS/resumofiscal/ResumoPdfTest.java` (FR-007, FR-011, CA-7 a CA-12, SC-002, SC-003)
- [x] T008 [P] Teste de ausência de dados em log (FR-013, SC-004)
- [x] T009 [C3] Mover os utilitários de texto do `PropostaPdfGerador` para `BR/core/pdf/`, mantendo os testes da proposta verdes (FR-007) (feito em parte: criado `core/pdf/TextoPdf` com os utilitários de texto; o gerador da proposta não foi alterado)
- [x] T010 [C3] `ResumoFiscalService`, `ResumoFiscalPdfGerador` e `ResumoFiscalController` em `BR/business/resumofiscal/` e propriedades em `application.properties` (FR-005 a FR-012)
- [x] T011 [C2] Botão no relatório do orçamento Aprovado, lista de pendências e compartilhar ou baixar, em `APP/components/orcamento/` e `APP/lib/orcamentos/api.ts` (FR-006, FR-014)
- [x] T012 Atualizar `TS/ControllersProtegidosTest.java` (FR-012)

## Fase 3: Acabamento

- [x] T013 e2e em 320, 390 e 820 px (FR-003)
- [ ] T014 Executar o `quickstart.md`, mostrar um PDF de exemplo à contadora e abrir os pull requests
