# Tarefas: HU-08 Consultar a biblioteca de tipologias

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/tipologias.md](./contracts/tipologias.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende do `core/`, da segurança e do app da HU-01 e das linhas da HU-07. `.../` abrevia `vidro-api/src/test/java/br/com/artevidros/tipologias/`.

## Fase 1: Base da API

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V8_1__criar_tipologias.sql` (data-model.md)
- [x] T002 Criar `vidro-api/src/main/resources/db/migration/V8_2__carga_biblioteca_inicial.sql` com as 12 tipologias de amostra (FR-007)
- [x] T003 [P] Criar com a skill `java-arquitetura` o módulo `vidro-api/src/main/java/br/com/artevidros/business/tipologias/` (Model, DTO, Mapper, Repository, Service, Controller) com os campos do data-model.md

## Fase 2: Leitura na API (Cenário 1)

### Testes primeiro

- [x] T004 [P] [C1] Teste da migração com Testcontainers: 12 tipologias de amostra, as 3 categorias presentes, folhas entre 1 e 8, nomes únicos, restrições de alumínio e FK para `linhas_aluminio`, FR-007 e SC-004, em `.../TipologiaMigracaoTest.java`
- [x] T005 [P] [C1] Teste de listagem: só ativas, ordem (próprias primeiro, depois biblioteca por id), campos do DTO e `linhaAluminioNome`, FR-001, FR-013 e CA-1, em `.../TipologiaListagemTest.java`
- [x] T006 [P] [C1] Teste de busca por id: 200, 404 para inexistente ou inativa, em `.../TipologiaBuscaTest.java`
- [x] T007 [P] [C1] Teste de somente leitura: `PUT` responde 405 e `DELETE` responde 405 até a HU-09 liberá-lo só para as tipologias próprias e a biblioteca não é alterável, FR-008 e FR-010, em `.../TipologiaSomenteLeituraTest.java` (a HU-09 atualiza o caso de `DELETE`, tarefa T010 da spec 009)
- [x] T008 [P] Incluir `TipologiaController` em `vidro-api/src/test/java/br/com/artevidros/ControllersProtegidosTest.java` e testar 401 sem sessão e 403 com token restrito, FR-010

### Implementação

- [x] T009 `TipologiaModel`, `TipologiaDTO` e `TipologiaMapper` com enums de categoria e modelo em `vidro-api/src/main/java/br/com/artevidros/business/tipologias/`
- [x] T010 `TipologiaRepository` com `JdbcTemplate` (listar ativas com junção do nome da linha, buscar por id) em `business/tipologias/TipologiaRepository.java`
- [x] T011 `TipologiaService` de leitura em `business/tipologias/TipologiaService.java` (FR-001, FR-013)
- [x] T012 `TipologiaController` em `/api/tipologias` com `@PreAuthorize("hasRole('ADMIN')")` na classe, apenas `GET`, sem mapeamento de `PUT` e `DELETE`, em `business/tipologias/TipologiaController.java` (FR-008, FR-010)

**Ponto de verificação**: `mvn test` verde; `curl` lista as 12 tipologias.

## Fase 3: App (Cenários 1 a 4)

### Testes primeiro

- [x] T013 [P] [C1] Teste dos filtros: Todas, Minhas, categorias e filtro sem resultado ("Nenhuma tipologia nesta categoria."), sem chamada de rede, CA-2, FR-002 e SC-002, em `vidro-app/src/tests/tipologias/filtros.test.ts`
- [x] T014 [P] [C1] Teste do desenho: 1 a 8 folhas e os quatro modelos, contorno mais grosso em alumínio, as 12 de amostra, FR-006 e SC-004, em `vidro-app/src/tests/tipologias/DesenhoTipologia.test.tsx`
- [x] T015 [P] [C1] Teste do cartão: desenho, nome, categoria e etiqueta "Minha", CA-1 e FR-001, em `vidro-app/src/tests/tipologias/CartaoTipologia.test.tsx`
- [x] T016 [P] [C3] Teste da faixa de linhas no filtro Alumínio, com e sem linhas ativas, CA-3 e FR-003, em `vidro-app/src/tests/tipologias/PainelLinhas.test.tsx`
- [x] T017 [P] [C4] Teste da orientação do filtro Minhas vazio e do botão "+ Nova tipologia", CA-5 e FR-005, em `vidro-app/src/tests/tipologias/MinhasVazio.test.tsx`
- [x] T018 [P] [C2] Teste do "Usar": endereço `/sistema/orcamentos/novo?tipologia=<id>`, toque duplo abre um só orçamento, CA-4, FR-004 e FR-014, em `vidro-app/src/tests/tipologias/usar.test.ts`
- [x] T019 [P] [C1] Teste do cache offline: com a rede desligada a biblioteca e as linhas vêm do aparelho; sem cópia local mostra a mensagem de conexão; falha de carga mostra "Tentar de novo", FR-009, FR-011 e SC-001, em `vidro-app/src/tests/tipologias/cache.test.ts`
- [x] T020 [P] [C1] Teste e2e: abrir, filtrar, ver linhas, Usar em vidro e em alumínio, e Minhas vazio, CA-1 a CA-5, em `vidro-app/e2e/tipologias.spec.ts`

### Implementação

- [x] T021 [P] Tipos e cliente da API (`GET /api/tipologias`) em `vidro-app/src/lib/tipologias/tipos.ts` e `vidro-app/src/lib/tipologias/api.ts`
- [ ] T022 Adaptador de leitura offline sobre os armazéns `tipologias` e `linhas` do banco `vidro-offline` (HU-22, `vidro-app/src/lib/offline/`), atualizado a cada leitura com conexão, em `vidro-app/src/lib/tipologias/cache.ts` (FR-009)
- [x] T023 [P] Função de filtro e rótulos de categoria e modelo em `vidro-app/src/lib/tipologias/filtros.ts` (FR-002)
- [x] T024 [P] `DesenhoTipologia` portado de `Desenho` do protótipo (`vidro-docs/prototipo/components/Screens2.tsx`), com 1 a 8 folhas, em `vidro-app/src/components/tipologias/DesenhoTipologia.tsx` (FR-006)
- [x] T025 `CartaoTipologia` com desenho, nome, categoria, etiqueta "Minha" e botão "Usar" em `vidro-app/src/components/tipologias/CartaoTipologia.tsx` (FR-001, FR-004)
- [x] T026 `FiltrosTipologia` (chips que quebram linha) em `vidro-app/src/components/tipologias/FiltrosTipologia.tsx` (FR-002, FR-012)
- [x] T027 `PainelLinhas` com as linhas ativas lidas da HU-07 e atalho "Configurar linhas" em `vidro-app/src/components/tipologias/PainelLinhas.tsx` (FR-003)
- [x] T028 Página `vidro-app/src/app/sistema/tipologias/page.tsx` com grade, estados de carregando, vazio e erro, orientação de Minhas e botão "+ Nova tipologia" (FR-005, FR-011, FR-012)
- [ ] T029 Função de "Usar" que abre `/sistema/orcamentos/novo?tipologia=<id>` e, offline, cria o rascunho local, em `vidro-app/src/lib/tipologias/usar.ts` (FR-004, FR-009)
- [x] T030 Entrada "Tipologias" no menu "Mais" em `vidro-app/src/components/Mais.tsx` e `vidro-app/src/components/AppShell.tsx`

## Fase 4: Acabamento

- [x] T031 [P] Conferir a tela em 320, 390 e 820 px e desktop, sem rolagem horizontal, grade de 2 colunas no celular (SC-003, FR-012)
- [ ] T032 Executar o roteiro de `quickstart.md`, medir a abertura em 4G (SC-001) e conferir SC-005 (um toque em "Usar")
- [ ] T033 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- HU-01 e HU-07 concluídas antes de T003 e T021.
- T001 antes de T002; T001 e T002 antes de T004; T003 antes de T009 a T012.
- Testes T004 a T008 antes da implementação T009 a T012; T013 a T020 antes de T021 a T030.
- T012 antes de T021; T022 antes de T028; T024 a T027 antes de T028; T029 depende de T028.
- A HU-11 e a HU-12 passam a ler o parâmetro `tipologia` (registrado em `analise.md`).
- T031 a T033 por último.
