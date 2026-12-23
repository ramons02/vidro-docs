# Tarefas: HU-19 Controlar o financeiro por obra

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/financeiro.md](./contracts/financeiro.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende de HU-15 (orçamento Aprovado) e lê `entregas_obra` da HU-18. Base `vidro-api/src/main/java/br/com/artevidros/` abreviada como `API/`.

## Fase 1: Base de dados

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V19_1__criar_lancamentos_financeiros.sql` (data-model.md), FR-004 e FR-009
- [x] T002 [P] Registrar a consulta de "obras" (orçamentos Aprovados com valor e situação por `entregas_obra`) em `API/business/financeiro/ObraFinanceiraRepository.java`, FR-010

## Fase 2: Testes primeiro (Cenários 1 a 6)

- [x] T003 [P] [C1] Teste do cálculo de receitas, despesas, lucro e margem com o caso de referência (38.450,00, 21.900,00, 16.550,00 e 43,0%), FR-002, CA-1 e SC-002, em `vidro-api/src/test/java/br/com/artevidros/financeiro/ResumoFinanceiroCalculatorTest.java`
- [x] T004 [P] [C1] Teste de margem: receitas zero resulta em nula, lucro negativo, arredondamento `HALF_UP` a 1 casa, FR-002, em `.../financeiro/MargemTest.java`
- [x] T005 [P] [C1] Teste de que receita prevista não entra no resultado e de que lançamento excluído não entra em nenhuma soma, FR-002 e FR-009, em `.../financeiro/SomenteRealizadoTest.java`
- [x] T006 [P] [C2] Teste da receita mensal: 6 meses cronológicos, meses sem receita com zero, independente do período, virada de ano, FR-003 e CA-2, em `.../financeiro/ReceitaMensalTest.java`
- [x] T007 [P] [C4] Teste do lucro por obra (5.300,00; 830,00; -150,00 com `prejuizo` verdadeiro) e da ordenação, FR-006 e CA-4, em `.../financeiro/LucroPorObraTest.java`
- [x] T008 [P] [C4] Teste de consistência: soma do lucro e da receita por obra igual aos totais do período, SC-004, em `.../financeiro/SomaPorObraTest.java`
- [x] T009 [P] [C5] Teste do saldo pendente (valor da obra menos recebido, mínimo zero), do próximo vencimento, de vencido, de obra sem previsão e de `totalAReceber()` igual à soma da lista, FR-007 e CA-5, em `.../financeiro/SaldoPendenteTest.java`
- [x] T010 [P] [C5] Teste das parcelas padrão: 3.150,00 resulta em 1.575,00 e 1.575,00; 1.850,01 resulta em 925,01 e 925,00; percentual fora de 1 a 99 e obra com receita (422), FR-008, em `.../financeiro/ParcelasPadraoTest.java`
- [x] T011 [P] [C5] Teste de "Receber": prevista vira realizada com data e o saldo diminui, FR-008, em `.../financeiro/ReceberParcelaTest.java`
- [x] T012 [P] [C3] Teste de validação do lançamento (valor zero, negativo, 3 casas e acima do limite; obra ausente; data futura; despesa prevista; orçamento não Aprovado), FR-004, em `.../financeiro/LancamentoValidationTest.java`
- [x] T013 [P] [C3] Teste de criação e do aviso "Receitas acima do valor da obra." sem bloqueio, FR-004 e FR-005, CA-3, em `.../financeiro/LancamentoControllerTest.java`
- [x] T014 [P] [C6] Teste de edição e de exclusão lógica idempotente com recálculo dos totais, FR-009 e CA-6, em `.../financeiro/EdicaoExclusaoTest.java`
- [x] T015 [P] [C1] Teste de período: atalhos e período inválido (400), FR-001, em `.../financeiro/PeriodoTest.java`
- [x] T016 [P] [C5] Teste de obra concluída (entrega assinada) aceitando lançamentos e mostrando situação, FR-010, em `.../financeiro/ObraConcluidaTest.java`
- [x] T017 [P] Teste de arquitetura: nenhum `double` ou `float` nas classes de cálculo e de valor, FR-013 e SC-005, em `.../financeiro/SemPontoFlutuanteTest.java`
- [x] T018 [P] Teste de segurança: rotas, inclusive as herdadas (`GET /api/lancamentos`), exigem Administrador; nenhum dado do cliente em log; inclusão no `ControllersProtegidosTest`, FR-012, em `.../financeiro/SegurancaTest.java`
- [x] T019 [P] Teste de repositório com Testcontainers: `CHECK` de previsto e realizado, valor positivo e somas em `NUMERIC` sem perda, e tempo da consulta com 2.000 lançamentos, FR-004 e SC-001, em `.../financeiro/RepositorioFinanceiroTest.java`

## Fase 3: Implementação da API

- [x] T020 [P] `TipoLancamento`, `SituacaoLancamento`, `LancamentoFinanceiroModel`, DTO, Request, Mapper e Repository com `JdbcTemplate` em `API/business/financeiro/`
- [x] T021 [C3] `LancamentoFinanceiroValidation` (valor, casas, data não futura, previsto, obra Aprovada), FR-004, em `API/business/financeiro/LancamentoFinanceiroValidation.java`
- [x] T022 [C3] `LancamentoFinanceiroService` estendendo `GenericService` (criar, editar, excluir lógico, receber), FR-005, FR-008 e FR-009, em `API/business/financeiro/LancamentoFinanceiroService.java`
- [x] T023 [C5] Geração das parcelas padrão, FR-008, em `LancamentoFinanceiroService.java`
- [x] T024 [C1] `ResumoFinanceiroCalculator` puro com `BigDecimal`, escala 2 e `HALF_UP`, FR-002 e FR-013, em `API/business/financeiro/ResumoFinanceiroCalculator.java`
- [x] T025 [C1] Consultas de soma por período, por mês, por obra e de saldo no repositório, FR-001, FR-003, FR-006 e FR-007, em `API/business/financeiro/LancamentoFinanceiroRepository.java`
- [x] T026 [C1] `FinanceiroResumoService` (resumo, obras, detalhe da obra) em `API/business/financeiro/FinanceiroResumoService.java`
- [x] T027 [C3] `LancamentoFinanceiroController` estendendo `GenericController`, com `@PreAuthorize("hasRole('ADMIN')")` na classe, `POST`, `PUT`, `DELETE` e `POST parcelas-padrao`, em `ApiResponse`, FR-012, em `API/business/financeiro/LancamentoFinanceiroController.java`
- [x] T028 [C1] `FinanceiroController` com `@PreAuthorize("hasRole('ADMIN')")` e rotas `GET resumo`, `GET obras` e `GET obras/{orcamentoId}`, FR-012, em `API/business/financeiro/FinanceiroController.java`
- [x] T029 [P] Expor `totalAReceber()` (soma dos saldos pendentes, `BigDecimal`) em `FinanceiroResumoService` para o indicador "a receber" da HU-23, FR-007, em `API/business/financeiro/FinanceiroResumoService.java`

**Ponto de verificação**: `mvn test` verde; `curl` do quickstart devolve lucro 16550.00 e margem 43.0.

## Fase 4: App (Cenários 1 a 6)

### Testes primeiro

- [x] T030 [P] [C3] Teste do formulário de lançamento (valor com vírgula e milhar convertido, validações, botão desabilitado durante o envio), FR-004, em `vidro-app/src/tests/LancamentoForm.test.tsx`
- [x] T031 [P] [C1] Teste do formato de moeda e data pt-BR e do prejuízo em vermelho, FR-006 e FR-013, em `vidro-app/src/tests/formato.test.ts`
- [x] T032 [P] [C1] Teste do aviso de falta de conexão com o digitado mantido, FR-011, em `vidro-app/src/tests/FinanceiroOffline.test.tsx`
- [x] T033 [P] [C1] Teste e2e: resumo, gráfico, lançar, parcelas, receber, editar e excluir, CA-1 a CA-6, em `vidro-app/e2e/financeiro.spec.ts`

### Implementação

- [x] T034 [P] Cliente da API e formatação de moeda e data em `vidro-app/src/lib/financeiro/api.ts` e `formato.ts`
- [x] T035 [C1] Tela Financeiro (porte de `prototipo/components/Screens.tsx`, `Financeiro`) com indicadores e seletor de período, CA-1 e FR-001, em `vidro-app/src/components/financeiro/Financeiro.tsx` e `vidro-app/src/app/sistema/financeiro/page.tsx`
- [x] T036 [C2] Gráfico de receita dos 6 meses com valor por mês, CA-2, em `vidro-app/src/components/financeiro/GraficoReceita.tsx`
- [x] T037 [C4] Lista "Lucro por obra" com prejuízo em vermelho e sinal, CA-4, em `Financeiro.tsx`
- [x] T038 [C5] Lista "Saldo pendente das obras" com vencimento, destaque de vencido e situação da obra, CA-5 e FR-010, em `Financeiro.tsx`
- [x] T039 [C3] Formulário de receita e despesa (obra, tipo, data, valor, descrição), CA-3, em `vidro-app/src/components/financeiro/LancamentoForm.tsx`
- [x] T040 [C5] "Gerar parcelas" e "Receber", FR-008, em `vidro-app/src/components/financeiro/ParcelasForm.tsx`
- [x] T041 [C6] Editar e excluir lançamento com confirmação e recálculo, CA-6, em `Financeiro.tsx` e `LancamentoForm.tsx`
- [x] T042 [C1] Aviso de falta de conexão preservando o digitado, FR-011, em `Financeiro.tsx` e `LancamentoForm.tsx`

## Fase 5: Verificação e acabamento

- [x] T043 [P] Conferir tela, gráfico e formulários em 320, 390 e 820 px e desktop, sem rolagem horizontal, SC-003
- [ ] T044 Executar o `quickstart.md` completo e medir a abertura da tela com 2.000 lançamentos, SC-001, registrando no pull request
- [ ] T045 Rodar a checagem de tipos (`tsc` sem emissão de arquivos), build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a ferramenta geradora)

## Fase: Contratos com outras HUs

- [x] T046 [P] Teste de `VinculoClienteVerificador` e `HistoricoClienteFonte` (HU-05): cliente com obra ou lançamento responde "em uso" e o histórico lista as obras, em `vidro-api/src/test/java/br/com/artevidros/financeiro/VinculoClienteTest.java`
- [x] T047 Implementar `VinculoClienteVerificador` e `HistoricoClienteFonte` em `vidro-api/src/main/java/br/com/artevidros/business/financeiro/vinculo/`

---

## Dependências

- T001 antes de T019, T020 e T025; T002 antes de T016 e T026.
- Testes T003 a T019 antes da implementação T020 a T029.
- T020 e T021 antes de T022; T024 antes de T026; T025 antes de T026; T027 e T028 antes de T034.
- T034 antes de T035 a T042; T045 por último.
