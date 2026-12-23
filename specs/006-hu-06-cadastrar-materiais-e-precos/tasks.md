# Tarefas: HU-06 Cadastrar materiais e preços

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/materiais.md](./contracts/materiais.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (segurança e base da API) e, para a leitura offline, da HU-22 (base local). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base da API

- [ ] T001 Criar `vidro-api/src/main/resources/db/migration/V6_1__criar_materiais.sql` (data-model.md)
- [ ] T002 [P] Gerar o módulo `materiais` com a skill `java-arquitetura` em `vidro-api/src/main/java/br/com/artevidros/business/materiais/` (Model, DTO, Request, Mapper, Repository, Service, Validation, Controller) com os campos do data-model.md e criar `CategoriaMaterial`, `UnidadeMaterial` e `VinculoMaterialVerificador` (FR-002, FR-003, FR-007)
- [ ] T003 [P] Acrescentar `archunit-junit5` (teste) em `vidro-api/pom.xml` (FR-006)

## Fase 2: API de materiais (Cenários 1 a 4)

### Testes primeiro

- [ ] T004 [P] [C2] Teste unitário de `MaterialValidation`: preço de 1000 valores (com 0, 1 e 2 casas, limites 0,01 e 999.999,99), mais de 2 casas recusado sem arredondar, formato inválido, vazio, SC-002, FR-004, CA-6, em `vidro-api/src/test/java/br/com/artevidros/materiais/PrecoValidacaoTest.java`
- [ ] T005 [P] [C1] Teste de listagem e busca (nome com e sem acento, só ativos, `incluirInativos`, filtro de categoria, ordem, lista vazia), FR-001 e FR-009, CA-1, em `.../materiais/ListarBuscarMateriaisTest.java`
- [ ] T006 [P] [C2] Teste de cadastro com sucesso (cada categoria e unidade) com `preco` devolvido como texto decimal, FR-002 e FR-004, CA-2, em `.../materiais/CadastrarMaterialTest.java`
- [ ] T007 [P] [C2] Teste de validações (nome vazio ou longo, categoria e unidade inválidas, pareamento vidro e m², nome repetido com outra caixa e sem acento, inclusive inativo), FR-003 e FR-010, CA-2, em `.../materiais/CadastrarMaterialValidacaoTest.java`
- [ ] T008 [P] [C2] Teste de que o `CHECK` do banco recusa categoria e unidade incompatíveis e preço fora do limite mesmo sem a validação da API, FR-003 e FR-004, em `.../materiais/RestricoesBancoTest.java`
- [ ] T009 [P] [C3] Teste de alteração de preço: grava o novo valor, atualiza `preco_atualizado_em` só se mudou, 404, FR-005 e FR-011, CA-3, em `.../materiais/AlterarPrecoTest.java`
- [ ] T010 [P] [C3] Teste de edição de material em uso (só nome e preço), com verificador simulado, FR-011, em `.../materiais/EditarMaterialEmUsoTest.java`
- [ ] T011 [P] [C4] Teste de inativar e reativar (some da lista padrão e da escolha, nada muda em orçamentos simulados), FR-009, em `.../materiais/InativarMaterialTest.java`
- [ ] T012 [P] [C3] Teste de arquitetura (ArchUnit): `business.materiais` não depende de `business.orcamentos`, FR-006, SC-004, CA-4, em `.../materiais/IsolamentoDeOrcamentosTest.java`
- [ ] T013 [P] [C3] Teste de que alterar o preço grava somente em `materiais` (nenhuma outra tabela) e de que um orçamento congelado simulado mantém nome e preço, FR-006, SC-004, CA-4, em `.../materiais/AlterarPrecoNaoAfetaOrcamentoTest.java`
- [ ] T014 [P] [C4] Teste de remoção: sem uso apaga de fato; com uso (verificador simulado) e com violação de chave estrangeira responde 409 com `podeInativar`, FR-007, FR-008 e SC-005, CA-5, em `.../materiais/RemoverMaterialTest.java`
- [ ] T015 [P] [C1] Teste de que nomes e preços não aparecem nos registros e de que as respostas enviam `Cache-Control: no-store`, FR-014, em `.../materiais/MateriaisSemDadoEmLogTest.java`
- [ ] T016 [P] Teste de que o controlador exige Administrador (401 sem token, 403 com token `TROCA_SENHA`) e entra em `ControllersProtegidosTest`, FR-014, em `.../ControllersProtegidosTest.java`

### Implementação

- [ ] T017 `MaterialValidation` (nome, categoria, unidade, pareamento, preço por padrão `^[0-9]{1,6}(\.[0-9]{1,2})?$` com `BigDecimal` e escala 2) e `MaterialMapper` com `nome_busca` por `java.text.Normalizer`, em `business/materiais/` (FR-002, FR-003, FR-004, FR-010)
- [ ] T018 `MaterialRepository` (JdbcTemplate: lista, busca, por id, inserir, atualizar, alternar situação, apagar; `NUMERIC` lido como `BigDecimal`), em `business/materiais/MaterialRepository.java` (FR-001, FR-004, FR-005)
- [ ] T019 `MaterialService`: cadastro, edição com data do preço, restrição em material em uso, inativar, reativar, remover com consulta a `List<VinculoMaterialVerificador>` e violação de chave estrangeira tratada como uso (409), em `business/materiais/MaterialService.java` (FR-005, FR-007 a FR-011)
- [ ] T020 `MaterialController` com `@PreAuthorize("hasRole('ADMIN')")` na classe, rotas do contrato, 409 de uso e `Cache-Control: no-store`, em `business/materiais/MaterialController.java` (FR-014)

**Ponto de verificação**: `mvn test` verde; cadastro, alteração de preço, inativação e remoção funcionam por `curl`.

## Fase 3: App, tela Materiais online (Cenários 1 a 4)

### Testes primeiro

- [ ] T021 [P] [C2] Teste de `dinheiro.ts` (`parsePreco` e formatação) com 1000 valores, milhar, vírgula, ponto decimal recusado, mais de 2 casas recusado, limites, exibição R$ 1.234,56, SC-002, FR-004 e FR-012, CA-6, em `vidro-app/src/tests/dinheiro.test.ts`
- [ ] T022 [P] [C1] Teste de `Materiais.tsx`: lista com nome, unidade e preço, busca sem acento, "Nenhum material encontrado.", "Mostrar inativos", FR-001, CA-1, em `vidro-app/src/tests/Materiais.test.tsx`
- [ ] T023 [P] [C2] Teste de `MaterialForm.tsx`: campos, unidades conforme a categoria, teclado numérico, mensagens de erro, duplo toque, FR-002, FR-003 e FR-012, CA-2 e CA-6, em `vidro-app/src/tests/MaterialForm.test.tsx`
- [ ] T024 [P] [C3] Teste da edição de preço (novo valor na lista) e do bloqueio de categoria e unidade em material em uso, FR-005 e FR-011, CA-3, em `vidro-app/src/tests/MaterialForm.test.tsx`
- [ ] T025 [P] [C4] Teste de remoção recusada com a oferta de "Inativar", remoção sem uso e inativar e reativar, FR-007 a FR-009, CA-5, em `vidro-app/src/tests/Materiais.test.tsx`

### Implementação

- [ ] T026 [P] `vidro-app/src/lib/dinheiro.ts` (`parsePreco`, `formatarPreco`) sem usar `double` para a gravação (FR-004, FR-012)
- [ ] T027 [P] `vidro-app/src/lib/materiais/api.ts` (listar, buscar, criar, editar, inativar, reativar, remover) com as mensagens do contrato (FR-002, FR-007)
- [ ] T028 Portar `Materiais` de `vidro-docs/prototipo/components/Screens.tsx` para `vidro-app/src/components/Materiais.tsx` com busca, lista, filtro por categoria, "Mostrar inativos" e botão de novo material (FR-001, FR-009, FR-012, CA-1)
- [ ] T029 `vidro-app/src/components/MaterialForm.tsx` com nome, categoria, unidade por categoria, preço com `inputMode="decimal"`, validação no aparelho e mensagens, usado para cadastrar e editar (FR-002, FR-003, FR-004, FR-011, FR-012, CA-2, CA-3, CA-6)
- [ ] T030 Ações de inativar, reativar e remover com a oferta de "Inativar" quando em uso, em `Materiais.tsx` (FR-007, FR-008, FR-009, CA-5)
- [ ] T031 Rota `vidro-app/src/app/sistema/materiais/page.tsx` e atalho no `vidro-app/src/components/AppShell.tsx` (FR-001)

## Fase 4: Uso offline (Cenário 1)

### Testes primeiro

- [ ] T032 [P] [C1] Teste de `repositorioMateriais.ts` offline: lista, busca e preços na base local somente leitura, FR-013, CA-1, em `vidro-app/src/tests/repositorioMateriais.test.ts`
- [ ] T033 [P] [C1] Teste de que cadastrar, editar, inativar e remover offline avisam "Sem conexão. Conecte-se para alterar materiais." sem perder o que foi digitado, FR-013, em `vidro-app/src/tests/MaterialForm.test.tsx`
- [ ] T034 [P] [C3] Teste e2e online e offline: buscar, cadastrar com vírgula, alterar preço, remover em uso, inativar, ficar offline e consultar, CA-1 a CA-6, em `vidro-app/e2e/materiais.spec.ts`

### Implementação

- [ ] T035 `vidro-app/src/lib/materiais/repositorioMateriais.ts`, sobre `vidro-app/src/lib/offline/repositorios.ts` (HU-22): escolhe API ou base local e mantém os preços como texto decimal (FR-013)
- [ ] T036 Avisos de conexão nos botões de alteração em `Materiais.tsx` e `MaterialForm.tsx`, e service worker sem cache de `/api/materiais`, em `vidro-app/src/components/` e na configuração do service worker (FR-013, FR-015)

## Fase 5: Infra e acabamento

- [ ] T037 [P] Script de exemplo `vidro-infra/scripts/exemplo-materiais.sql` com os tipos de vidro do protótipo e preços fictícios, só para desenvolvimento (premissas)
- [ ] T038 [P] Conferir lista e formulário em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)
- [ ] T039 Executar o roteiro de `quickstart.md` completo, medir lista e busca e registrar o resultado no pull request (SC-001, SC-004 e SC-005)
- [ ] T040 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem preço real)

## Dependências

- T001 antes de T002 e T018; T002 e T003 antes de T017 a T020.
- Testes T004 a T016 antes da implementação T017 a T020.
- T020 antes de T027; testes T021 a T025 antes de T026 a T031; T026 e T027 antes de T028 e T029; T028 antes de T030.
- T035 depende de T031 e da base local da HU-22; testes T032 a T034 antes de T035 e T036.
- T038 a T040 por último.
