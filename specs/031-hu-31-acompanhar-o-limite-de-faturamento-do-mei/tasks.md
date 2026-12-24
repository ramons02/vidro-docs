# Tarefas: HU-31

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/faturamento.md](./contracts/faturamento.md)
**Pré-requisito**: HU-15 e HU-30. `BR` = `vidro-api/src/main/java/br/com/artevidros`, `TS` = `vidro-api/src/test/java/br/com/artevidros`, `APP` = `vidro-app/src`.

## Fase 1: API

- [x] T001 [P] [C1] Testes do cálculo: percentual, limiares 79,99, 80, 99,99 e 100, excedente, ano sem limite, em `TS/faturamento/CalculoFaturamentoTest.java` (FR-003, FR-004, SC-001)
- [x] T002 [P] [C1] Testes da consulta: conclusão no ano, sem data, externas, fuso, em `TS/faturamento/FaturamentoConsultaTest.java` (FR-001, FR-002, SC-002, CA-1 a CA-4)
- [x] T003 Migrações em `vidro-api/src/main/resources/db/migration/`, com número maior que o da última aplicada (FR-005, FR-006)
- [x] T004 [P] [C2] [C3] Testes de limites e vendas externas, autorização e log, em `TS/faturamento/` (FR-005, FR-006, FR-008, CA-5 a CA-7)
- [x] T005 `CalculoFaturamento`, `FaturamentoConsulta`, serviço, repositórios e `FaturamentoController` em `BR/business/faturamento/` (FR-001 a FR-006, FR-008)
- [x] T006 Atualizar `TS/ControllersProtegidosTest.java` (FR-008)

## Fase 2: App

- [x] T007 [C1] Testes e componente `APP/components/faturamento/CartaoFaturamento.tsx` na tela Início, com os três estados, obras sem data e último valor sem rede (FR-002, FR-004, FR-007, CA-1 a CA-4)
- [x] T008 [C2] [C3] Página `APP/app/sistema/faturamento/page.tsx` com limites e vendas externas, aviso de não lançar venda que já tem orçamento, item em `components/Mais.tsx` (FR-005, FR-006, FR-009)

## Fase 3: Acabamento

- [x] T009 e2e em 320, 390 e 820 px (FR-009)
- [x] T010 Executar o `quickstart.md` e abrir os pull requests
