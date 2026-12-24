# Tarefas: HU-30

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/dados-fiscais.md](./contracts/dados-fiscais.md)
**Formato**: `[ID] [P] [Cn] descrição`. Testes antes da implementação. `BR` = `vidro-api/src/main/java/br/com/artevidros`, `TS` = `vidro-api/src/test/java/br/com/artevidros`, `APP` = `vidro-app/src`.

## Fase 1: Base

- [x] T001 Criar as três migrações em `vidro-api/src/main/resources/db/migration/`, com número maior que o da última aplicada, e teste de que dados existentes continuam abrindo (FR-003, SC-004)
- [~] T002 [P] Testes de CPF e CNPJ (numérico, alfanumérico, `12ABC34501DE35`, caracteres iguais, pontuação) em `TS/clientes/DocumentoFiscalTest.java`, com os mesmos vetores em `APP/lib/clientes/documento.test.ts` (FR-002, SC-001) (parte do app feita no PR 38 do vidro-app; falta a API)
- [~] T003 [P] Testes do total com desconto e limites, mesmos vetores nos dois lados, em `TS/orcamentos/DescontoCalculoTest.java` e no teste de `APP/lib/orcamentos/calculo.ts` (FR-006, FR-007, SC-002) (parte do app feita no PR 38 do vidro-app; falta a API)
- [x] T004 `DocumentoFiscal` em `BR/business/clientes/DocumentoFiscal.java` e `APP/lib/clientes/documento.ts` (FR-002) (parte do app feita no PR 38 do vidro-app; falta a API)
- [x] T005 `CalculoOrcamento.java` e `calculo.ts` passam a receber o desconto (FR-006) (parte do app feita no PR 38 do vidro-app; falta a API)

## Fase 2: Cliente (Cenário 1)

- [x] T006 [C1] Testes de API: campos opcionais, validação por campo, lista sem o número do documento, nada em log (FR-001, FR-003, FR-004, SC-003, CA-1 a CA-3)
- [x] T007 [C1] Ampliar `ClienteModel`, `ClienteRequest`, DTOs, `ClienteValidation`, mapper e `ClienteRepositoryImpl` em `BR/business/clientes/` (FR-001, FR-004)
- [x] T008 [C1] Campos novos em `APP/components/ClienteForm.tsx`, `ClienteDetalhe.tsx`, `APP/lib/clientes/api.ts` e `cache.ts` (sem o número), com testes (FR-001, FR-004, FR-013)

## Fase 3: Vidraçaria (Cenário 2)

- [x] T009 [C2] Testes de `GET` e `PUT /api/vidracaria`: registro único, obrigatórios, autorização (FR-005, FR-012, CA-4, CA-5)
- [x] T010 [C2] Módulo `BR/business/vidracaria/` pelo padrão da arquitetura, só com as duas rotas (FR-005, FR-012)
- [x] T011 [C2] Página `APP/app/sistema/vidracaria/page.tsx`, item em `APP/components/Mais.tsx` e título em `AppShell.tsx` (FR-005, FR-014)

## Fase 4: Desconto, pagamento e proposta (Cenário 3)

- [x] T012 [C3] Testes de API: gravar, faixa, itens que reduzem o subtotal, enviado 409, proposta e mensagem com total líquido (FR-007 a FR-010, CA-6 a CA-8)
- [x] T013 [C3] `OrcamentoModel`, `OrcamentoRequest`, `OrcamentoDTO`, `OrcamentoService`, `OrcamentoRepositoryImpl` e enum `FormaPagamento` (FR-006, FR-008, FR-009)
- [x] T014 [C3] `PropostaDTO`, `PropostaService` e `PropostaPdfGerador` com as duas linhas (FR-010)
- [x] T015 [C3] `APP/components/orcamento/CamposOrcamento.tsx`, `ResumoOrcamento.tsx`, `APP/lib/orcamentos/{tipos,local,sincronia,resumo}.ts` e tela da proposta (FR-008, FR-010, FR-013)

## Fase 5: Data de conclusão (Cenário 4, depois da HU-15)

- [x] T016 [C4] Testes da rota de conclusão: situação, faixa da data, valores inalterados (FR-011, CA-9, CA-10)
- [~] T017 [C4] Rota `PUT /api/orcamentos/{id}/conclusao` e campo no relatório do orçamento Aprovado no app (FR-011) (parte do app feita no PR 38 do vidro-app: campo no relatório do aprovado; falta a rota da API)

## Fase 6: Acabamento

- [x] T018 Atualizar `TS/ControllersProtegidosTest.java` (FR-012)
- [ ] T019 e2e em 320, 390 e 820 px, incluindo rascunho offline com desconto (FR-013, FR-014) (parte do app feita no PR 38: layout em 320, 390 e 820 px de cliente e vidraçaria; falta e2e do rascunho offline com desconto)
- [ ] T020 Executar o `quickstart.md`, `mvn test`, `typecheck`, build e abrir os pull requests

> Legenda: `[x]` feito; `[~]` parte da API feita (PR vidro-api #37), falta a parte do app. T018 confere pelo teste que varre os controllers (o controller novo declara `@PreAuthorize`). Em T001, T004 e T005 só a API; a parte do app, quando houver, fica nas tarefas T002, T003, T008, T011, T015 e T017.
