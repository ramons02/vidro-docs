# Tarefas: HU-26 Gerar a lista de compras por fornecedor

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/lista-compras.md](./contracts/lista-compras.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: a API e as HU de origem dos dados (HU-06, HU-15, HU-16, HU-17, HU-21 e HU-25) já existem quando esta HU for implementada. Não há migração. `BR` abrevia `vidro-api/src/main/java/br/com/artevidros` e `TS` abrevia `vidro-api/src/test/java/br/com/artevidros`.

## Fase 1: Base da API

- [x] T001 Adicionar `org.dhatim:fastexcel` e, em escopo de teste, `fastexcel-reader` em `vidro-api/pom.xml`
- [x] T002 [P] Criar `NecessidadeMaterial` e as interfaces `PlanoCorteConsulta`, `ProjetoTemperaConsulta`, `ItensMaterialConsulta`, `OrcamentoConsulta` e `EstoqueConsulta` em `BR/business/listacompras/fonte/` (FR-002, FR-003, FR-004, FR-007)
- [x] T003 Criar os adaptadores das interfaces chamando os serviços dos módulos de plano de corte, projeto para têmpera, orçamentos e estoque, em `BR/business/listacompras/fonte/` (FR-002, FR-003, FR-004, FR-007)
- [x] T004 [P] Criar os DTOs `ListaComprasDTO`, `GrupoFornecedorDTO` e `LinhaListaComprasDTO` em `BR/business/listacompras/dto/` (contrato)

## Fase 2: Cálculo e exportação na API (Cenários 1 a 4)

### Testes primeiro

- [x] T005 [P] [C1] Teste de agrupamento por fornecedor com material, quantidade, unidade, preço e subtotal, FR-001 e CA-1, em `TS/listacompras/AgrupamentoTest.java`
- [x] T006 [P] [C1] Teste de perfis: quantidade igual ao número de barras do plano de corte, somando o mesmo material uma só vez, FR-002 e CA-2, em `TS/listacompras/PerfisBarrasTest.java`
- [x] T007 [P] [C1] Teste de vidros: m² do projeto para têmpera arredondado para cima em 2 casas, FR-003 e CA-3, em `TS/listacompras/VidrosAreaTest.java`
- [x] T008 [P] [C1] Teste de ferragens e acessórios (aparecem só quando o orçamento os tem), FR-004, em `TS/listacompras/FerragensTest.java`
- [x] T009 [P] [C1] Teste de subtotal, total por fornecedor e total geral com `BigDecimal` e meio para cima, sem diferença de centavos, FR-005, FR-013, CA-4 e SC-002, em `TS/listacompras/TotaisTest.java`
- [x] T010 [P] [C3] Teste de abatimento: necessário, em estoque, a comprar (mínimo 0), chave desligada e estoque maior que o necessário, FR-007, em `TS/listacompras/AbatimentoEstoqueTest.java`
- [x] T011 [P] [C4] Teste de material sem fornecedor (grupo "Sem fornecedor" por último, aviso com contagem) e de perfil ou vidro sem material cadastrado (preço 0 e aviso), FR-008 e FR-017, em `TS/listacompras/SemFornecedorTest.java`
- [x] T012 [P] [C1] Teste de situação do orçamento: só Aprovado gera, demais recebem 422, inexistente 404, FR-009, em `TS/listacompras/StatusOrcamentoTest.java`
- [x] T013 [P] [C1] Teste de preço atual do cadastro e de recálculo a cada chamada, sem gravação, FR-010 e FR-011, em `TS/listacompras/PrecoAtualTest.java`
- [x] T014 [P] [C2] Teste do Excel: lê o .xlsx e compara linhas, totais por fornecedor e total geral com a lista, valores numéricos, nome do arquivo e cabeçalhos HTTP, FR-006, CA-5 e SC-004, em `TS/listacompras/ExcelExportTest.java`
- [x] T015 [P] [C2] Teste de privacidade: nem o .xlsx nem o JSON contêm nome, telefone ou endereço do cliente, FR-015 e SC-005, em `TS/listacompras/SemDadosPessoaisTest.java`
- [x] T016 [P] Atualizar `TS/ControllersProtegidosTest.java` para incluir `ListaComprasController`, FR-014

### Implementação

- [x] T017 `CalculoListaCompras` (somar necessidades por material, abater estoque, arredondar, subtotais e totais) em `BR/business/listacompras/CalculoListaCompras.java` (FR-005, FR-007, FR-013, FR-017)
- [x] T018 `ListaComprasService`: validar orçamento Aprovado, reunir as fontes, buscar preço e fornecedor em `materiais` e `fornecedores`, agrupar e montar avisos, em `BR/business/listacompras/ListaComprasService.java` (FR-001, FR-002, FR-003, FR-004, FR-008, FR-009, FR-010, FR-011)
- [x] T019 `ExcelExportService` com `fastexcel`: título, cabeçalho, grupos, totais e formatos numéricos, sem gravar em disco, em `BR/business/listacompras/ExcelExportService.java` (FR-006, FR-015)
- [x] T020 `ListaComprasController` com `@PreAuthorize("hasRole('ADMIN')")` na classe, rotas do contrato, resposta binária com `Content-Disposition` e `Cache-Control: no-store`, em `BR/business/listacompras/ListaComprasController.java` (FR-014)
- [x] T021 Mapear 404, 422 e falha ao gerar o arquivo (500 com mensagem fixa) no `GlobalExceptionHandler`, em `BR/core/exception/GlobalExceptionHandler.java` (FR-009)

**Ponto de verificação**: `mvn test` verde; a lista e o .xlsx saem por `curl`.

## Fase 3: App, tela de lista de compras (Cenários 1 a 4)

### Testes primeiro

- [x] T022 [P] [C1] Teste de formatação em pt-BR de moeda e quantidades (R$ com vírgula, inteiro para barra), FR-016, em `vidro-app/src/tests/formatoCompras.test.ts`
- [x] T023 [P] [C1] Teste da lista: grupos, totais, grupo "Sem fornecedor" com aviso e linha "Material não cadastrado", FR-001, FR-005, FR-008 e FR-017, em `vidro-app/src/tests/ListaCompras.test.tsx`
- [x] T024 [P] [C3] Teste da chave "Abater do estoque" (recarrega a lista com `abaterEstoque`) e do aviso de que o estoque não é reservado, FR-007, em `vidro-app/src/tests/ListaCompras.test.tsx`
- [x] T025 [P] [C2] Teste e2e: escolher orçamento aprovado, ver a lista, exportar e conferir o arquivo baixado, CA-1 a CA-5, em `vidro-app/e2e/compras.spec.ts`

### Implementação

- [x] T026 [P] Cliente da API com download autenticado do .xlsx (`fetch` com token, salvar o arquivo) em `vidro-app/src/lib/compras/api.ts` (FR-006)
- [x] T027 [C1] `SeletorOrcamento.tsx` listando só orçamentos Aprovados em `vidro-app/src/components/compras/SeletorOrcamento.tsx` (FR-009)
- [x] T028 [C1] `ListaCompras.tsx` e `GrupoFornecedor.tsx` portando a tela `Compras` do protótipo (`vidro-docs/prototipo/components/Screens2.tsx`), com necessário, em estoque, a comprar, preço, subtotal e totais, em `vidro-app/src/components/compras/` (CA-1 a CA-4, FR-001, FR-005, FR-016)
- [x] T029 [C3] Chave "Abater do estoque" (padrão ligada) e aviso de reserva em `vidro-app/src/components/compras/ListaCompras.tsx` (FR-007)
- [x] T030 [C2] Botão "Exportar para Excel" com mensagem de falha "Não foi possível gerar o arquivo. Tente novamente." em `vidro-app/src/components/compras/ListaCompras.tsx` (CA-5, FR-006)
- [x] T031 Rota `vidro-app/src/app/sistema/compras/page.tsx`, entrada "Lista de compras" no menu Mais (`vidro-app/src/components/AppShell.tsx`) e atalho a partir do relatório do orçamento aprovado
- [x] T032 Estado offline: aviso "Sem conexão. A lista de compras exige conexão.", ações desabilitadas e service worker sem cache de `/api/lista-compras`, em `vidro-app/src/components/compras/ListaCompras.tsx` e na configuração do PWA (FR-012)
- [x] T033 [P] Conferir tela e exportação em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)

## Fase 4: Verificação e acabamento

- [ ] T034 Medir SC-001 (lista de cerca de 30 materiais em até 3 s em 4G) e registrar o resultado no pull request
- [ ] T035 Executar o roteiro de `quickstart.md` completo
- [ ] T036 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem assinatura de ferramentas)

## Dependências

- T001 antes de T014 e T019; T002 antes de T003 e T017; T004 antes de T018.
- Testes T005 a T016 antes da implementação T017 a T021.
- T020 antes de T026; testes T022 a T025 antes de T026 a T032.
- T027 e T028 antes de T029 e T030; T031 depende de T027 a T030; T035 e T036 por último.
