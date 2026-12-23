# Tarefas: HU-05 Cadastrar clientes

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/clientes.md](./contracts/clientes.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (segurança e base da API) e, para o uso offline, da HU-22 (base local e fila). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base da API

- [ ] T001 Criar `vidro-api/src/main/resources/db/migration/V5_1__criar_clientes.sql` (data-model.md)
- [ ] T002 [P] Gerar o módulo `clientes` com a skill `java-arquitetura` em `vidro-api/src/main/java/br/com/artevidros/business/clientes/` (Model, DTO, Request, Mapper, Repository, Service, Validation, Controller) com os campos do data-model.md
- [ ] T003 [P] Criar as interfaces `VinculoClienteVerificador` e `HistoricoClienteFonte` e `HistoricoItemDTO` em `business/clientes/` (FR-007, FR-008)

## Fase 2: API de clientes (Cenários 1, 2, 4 e 5)

### Testes primeiro

- [ ] T004 [P] [C1] Teste unitário de normalização (nome sem acento e em minúsculas, telefone só dígitos, e-mail em minúsculas, vazio vira nulo) com casos compartilhados com o app, FR-002 e FR-004, CA-2, em `vidro-api/src/test/java/br/com/artevidros/clientes/NormalizacaoClienteTest.java`
- [ ] T005 [P] [C1] Teste de listagem e busca (nome com e sem acento, parte do telefone, só ativos, ordem, lista vazia), FR-001 e FR-002, CA-1 e CA-2, em `.../clientes/ListarBuscarClientesTest.java`
- [ ] T006 [P] [C2] Teste de cadastro com sucesso (completo e só com nome), FR-003 e FR-004, CA-3, em `.../clientes/CadastrarClienteTest.java`
- [ ] T007 [P] [C2] Teste de validações (nome vazio, tamanhos, telefone fora de 10 ou 11 dígitos, e-mail inválido) sem eco do valor digitado, FR-004 e FR-014, CA-3, em `.../clientes/CadastrarClienteValidacaoTest.java`
- [ ] T008 [P] [C2] Teste de cadastro idempotente por `idLocal` (201 e depois 200 sem duplicar), FR-012 e SC-005, em `.../clientes/CadastroIdempotenteTest.java`
- [ ] T009 [P] [C2] Teste de edição (mesmas validações, 404) e de desativar e reativar (some da lista padrão, aparece com `incluirDesativados`), FR-008 e FR-010, em `.../clientes/EditarDesativarClienteTest.java`
- [ ] T010 [P] [C5] Teste de remoção: sem vínculo apaga de fato; com vínculo (verificador simulado) responde 409 com a mensagem e `podeDesativar`, FR-008 e FR-009, CA-6, em `.../clientes/RemoverClienteTest.java`
- [ ] T011 [P] [C4] Teste do histórico: junta as fontes simuladas, ordena por data decrescente, lista vazia sem fontes, 404, FR-006 e FR-007, CA-5, em `.../clientes/HistoricoClienteTest.java`
- [ ] T012 [P] [C1] Teste de que nenhum dado pessoal aparece nos registros nem nas mensagens de erro e de que as respostas enviam `Cache-Control: no-store`, FR-014, FR-015 e SC-004, em `.../clientes/ClientesSemDadoPessoalEmLogTest.java`
- [ ] T013 [P] Teste de que o controlador exige Administrador (401 sem token, 403 com token `TROCA_SENHA`) e entra em `ControllersProtegidosTest`, FR-015, em `.../ControllersProtegidosTest.java`

### Implementação

- [ ] T014 `ClienteValidation` e normalização (`nome`, `nome_busca` com `java.text.Normalizer`, telefone, e-mail) em `business/clientes/ClienteValidation.java` e `ClienteMapper.java` (FR-002, FR-004)
- [ ] T015 `ClienteRepository` (JdbcTemplate: lista, busca, por id, por `id_local`, inserir, atualizar, alternar situação, apagar) em `business/clientes/ClienteRepository.java` (FR-001, FR-002, FR-012)
- [ ] T016 `ClienteService`: cadastro idempotente, edição, desativar, reativar, remover com consulta a `List<VinculoClienteVerificador>` (e violação de chave estrangeira tratada como vínculo, 409) e histórico a partir de `List<HistoricoClienteFonte>`, em `business/clientes/ClienteService.java` (FR-003, FR-007 a FR-010, FR-012)
- [ ] T017 `ClienteController` com `@PreAuthorize("hasRole('ADMIN')")` na classe, rotas do contrato, 409 de vínculo e `Cache-Control: no-store`, em `business/clientes/ClienteController.java` (FR-015)

**Ponto de verificação**: `mvn test` verde; cadastro, busca, remoção e histórico funcionam por `curl`.

## Fase 3: App, tela Clientes online (Cenários 1 a 5)

### Testes primeiro

- [ ] T018 [P] [C1] Teste de `normalizarBusca.ts` e `telefone.ts` com os mesmos casos de T004 (acento, caixa, máscara, formatação), FR-002 e FR-004, em `vidro-app/src/tests/normalizarBusca.test.ts`
- [ ] T019 [P] [C1] Teste de `Clientes.tsx`: lista, busca, "Nenhum cliente encontrado.", "Mostrar desativados", CA-1 e CA-2, FR-001, em `vidro-app/src/tests/Clientes.test.tsx`
- [ ] T020 [P] [C2] Teste de `ClienteForm.tsx`: obrigatório só o nome, mensagens, máscara de telefone, duplo toque, FR-003 e FR-004, CA-3, em `vidro-app/src/tests/ClienteForm.test.tsx`
- [ ] T021 [P] [C3] Teste do ícone do WhatsApp (`https://wa.me/55...`, nova aba, desabilitado sem telefone), FR-005, CA-4, em `vidro-app/src/tests/Clientes.test.tsx`
- [ ] T022 [P] [C4] Teste de `ClienteDetalhe.tsx`: dados, histórico e "Nenhum orçamento ou obra ainda.", FR-006, CA-5, em `vidro-app/src/tests/ClienteDetalhe.test.tsx`
- [ ] T023 [P] [C5] Teste de remoção recusada com a oferta de "Desativar" e de remoção sem vínculo, FR-008 e FR-009, CA-6, em `vidro-app/src/tests/ClienteDetalhe.test.tsx`

### Implementação

- [ ] T024 [P] `vidro-app/src/lib/clientes/normalizarBusca.ts` e `telefone.ts` (formatar, extrair dígitos, validar 10 ou 11), FR-002 e FR-004
- [ ] T025 [P] `vidro-app/src/lib/clientes/api.ts` (listar, buscar, criar, editar, desativar, reativar, remover, histórico) com as mensagens do contrato (FR-003, FR-008, FR-010)
- [ ] T026 Portar `Clientes` de `vidro-docs/prototipo/components/Screens.tsx` para `vidro-app/src/components/Clientes.tsx` com busca, lista, ícone do WhatsApp, "Mostrar desativados" e "+ Novo cliente" (FR-001, FR-002, FR-005, CA-1, CA-2, CA-4)
- [ ] T027 `vidro-app/src/components/ClienteForm.tsx` com campos, validação no aparelho e mensagens, usado para cadastrar e editar (FR-003, FR-004, FR-010, CA-3)
- [ ] T028 `vidro-app/src/components/ClienteDetalhe.tsx` com dados, histórico, editar, desativar, reativar e remover com a oferta de desativar (FR-006, FR-008, FR-009, CA-5, CA-6)
- [ ] T029 Rota `vidro-app/src/app/sistema/clientes/page.tsx` e atalho no `vidro-app/src/components/AppShell.tsx` (FR-001)

## Fase 4: Uso offline (Cenários 1 e 2)

### Testes primeiro

- [ ] T030 [P] [C1] Teste de `repositorioClientes.ts` offline: lista e busca na base local (nome, telefone, sem e-mail), FR-011 e FR-013, CA-1 e CA-2, em `vidro-app/src/tests/repositorioClientes.test.ts`
- [ ] T031 [P] [C2] Teste de cadastro offline: aparece na lista com "Aguardando sincronização", entra na fila como `CRIAR_CLIENTE` com `idLocal`, é enviado ao voltar a rede sem duplicar, FR-011 e FR-012, CA-3 e SC-005, em `vidro-app/src/tests/repositorioClientes.test.ts`
- [ ] T032 [P] [C2] Teste de que editar, desativar, reativar e remover offline avisam "Sem conexão. Conecte-se para alterar este cliente." sem perder o que foi digitado, FR-011, em `vidro-app/src/tests/ClienteDetalhe.test.tsx`
- [ ] T033 [P] [C2] Teste e2e online e offline: buscar, cadastrar, WhatsApp, remover com vínculo, sair e conferir a base local apagada, CA-1 a CA-6, FR-013, em `vidro-app/e2e/clientes.spec.ts`

### Implementação

- [ ] T034 `vidro-app/src/lib/clientes/repositorioClientes.ts`, sobre `vidro-app/src/lib/offline/repositorios.ts` (HU-22): escolhe API ou base local, grava `clientes` na base local (nome, telefone, cidade, endereço, `pendente`) e enfileira `CRIAR_CLIENTE` com `idLocal` (FR-011, FR-012, FR-013)
- [ ] T035 Marca "Aguardando sincronização" e avisos de conexão em `vidro-app/src/components/Clientes.tsx` e `ClienteDetalhe.tsx` (FR-011)
- [ ] T036 Service worker sem cache de `/api/clientes` e limpeza da base local de clientes ao sair, em `vidro-app/src/lib/auth/sessao.ts` e na configuração do service worker (FR-013, FR-016)

## Fase 5: Acabamento

- [ ] T037 [P] Conferir lista, formulário e detalhe em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)
- [ ] T038 Executar o roteiro de `quickstart.md` completo, medir lista e busca e registrar o resultado no pull request (SC-001 e SC-002)
- [ ] T039 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem dado real de cliente)

## Dependências

- T001 antes de T002 e T015; T002 e T003 antes de T014 a T017.
- Testes T004 a T013 antes da implementação T014 a T017.
- T017 antes de T025; testes T018 a T023 antes de T024 a T029; T024 e T025 antes de T026 a T028.
- T034 depende de T029 e da base local e da fila da HU-22; testes T030 a T033 antes de T034 a T036.
- T037 a T039 por último.
