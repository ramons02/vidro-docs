# Tarefas: HU-04 Gerenciar usuários

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/usuarios.md](./contracts/usuarios.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (módulo `usuarios` mínimo, sessões, filtro JWT) e da HU-02 (`SenhaPolitica`, validade da provisória). Sem migração nova. Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: API de usuários (Cenários 1 a 4)

### Testes primeiro

- [x] T001 [P] [C2] Teste unitário de `GeradorSenhaProvisoria` (10 caracteres, alfabeto sem ambíguos, ao menos 1 letra e 1 número, sem repetição previsível em 1000 gerações), FR-004 e FR-006, CA-4, em `vidro-api/src/test/java/br/com/artevidros/usuarios/GeradorSenhaProvisoriaTest.java`
- [x] T002 [P] [C1] Teste de listagem: campos, ordem (próprio primeiro), situação calculada, `provisoriaVencida`, ausência de hash, FR-001 e FR-013, CA-1, em `.../usuarios/ListarUsuariosTest.java`
- [x] T003 [P] [C2] Teste de criação com sucesso: Aguardando 1º acesso, validade de 7 dias, hash Argon2id, senha não devolvida, perfil `ADMIN` mesmo com `perfil` no corpo, FR-002, FR-009 e FR-012, CA-2, em `.../usuarios/CriarUsuarioTest.java`
- [x] T004 [P] [C2] Teste de validações da criação (nome vazio, nome longo, e-mail inválido, e-mail duplicado com maiúsculas e espaços, provisória curta ou longa) e da corrida de e-mail duplicado, FR-003, CA-3, em `.../usuarios/CriarUsuarioValidacaoTest.java`
- [x] T005 [P] [C3] Teste de redefinição: senha nova de 10 caracteres devolvida uma vez, hash gravado, provisória e validade, sessões revogadas, tentativas e bloqueio zerados, FR-006, CA-6, em `.../usuarios/RedefinirSenhaUsuarioTest.java`
- [x] T006 [P] [C3] Teste de que redefinir a própria senha retorna 422 e de que usuário inexistente retorna 404, FR-006 e SC-002, em `.../usuarios/RedefinirSenhaUsuarioTest.java`
- [x] T007 [P] [C4] Teste de desativar e reativar: login recusado, sessões revogadas, token de acesso antigo recebe 401 na próxima requisição, reativar zera bloqueio, FR-007, CA-7 e SC-005, em `.../usuarios/DesativarReativarTest.java`
- [x] T008 [P] [C4] Teste de que desativar a si mesmo retorna 422, inclusive pela rota herdada `toggle-status`, FR-008, CA-8 e SC-002, em `.../usuarios/NaoDesativarASiMesmoTest.java`
- [x] T009 [P] [C4] Teste de que `DELETE`, `PUT` e `PATCH` em `/api/usuarios/{id}` respondem 405 e o usuário permanece, FR-010, em `.../usuarios/SemExclusaoTest.java`
- [x] T010 [P] Teste de que nenhuma resposta ou log contém hash, senha ou e-mail (exceto a senha da redefinição, uma vez) e de que todas enviam `Cache-Control: no-store`, FR-011 e FR-012, SC-004, em `.../usuarios/UsuariosSemSegredoEmLogTest.java`
- [x] T011 [P] Teste de que a classe do controlador exige Administrador e de que o token `TROCA_SENHA` recebe 403, FR-011, em `.../ControllersProtegidosTest.java` e `.../usuarios/UsuariosAcessoTest.java`
- [x] T012 [P] Teste do filtro JWT: conta desativada ou com provisória usando token de sessão completa recebe 401, FR-007, em `.../auth/FiltroJwtContaTest.java`

### Implementação

- [x] T013 `GeradorSenhaProvisoria` (`SecureRandom`, 10 caracteres, alfabeto sem `0 O 1 l I`) em `vidro-api/src/main/java/br/com/artevidros/business/usuarios/GeradorSenhaProvisoria.java` (FR-004, FR-006)
- [x] T014 `UsuarioCriarRequest`, `UsuarioListaDTO`, `SenhaProvisoriaDTO`, `UsuarioMapper` e `UsuarioValidation` (nome, e-mail normalizado, provisória de 8 a 128) em `business/usuarios/` (FR-002, FR-003, FR-009)
- [x] T015 `UsuarioService`: listar, criar, redefinir, desativar, reativar, cálculo de situação e `voce`, regra de não desativar a si mesmo, revogação de sessões e tratamento da violação de e-mail único, em `business/usuarios/UsuarioService.java` (FR-001, FR-006, FR-007, FR-008)
- [x] T016 Filtro JWT consulta `ativo` e `senha_provisoria` do usuário do token a cada requisição, em `vidro-api/src/main/java/br/com/artevidros/config/SecurityConfig.java` (ou `JwtAuthFilter.java`); rodar a regressão completa da HU-01 e da HU-02 (FR-007)
- [x] T017 `UsuarioController` com `@PreAuthorize("hasRole('ADMIN')")` na classe, rotas explícitas, rota herdada de alteração de situação sob a regra do serviço, exclusão e edição herdadas com 405 e `Cache-Control: no-store`, em `business/usuarios/UsuarioController.java` (FR-008, FR-010, FR-011)

**Ponto de verificação**: `mvn test` verde; criar, redefinir, desativar e reativar funcionam por `curl`.

## Fase 2: App, tela Usuários (Cenários 1 a 4)

### Testes primeiro

- [ ] T018 [P] [C2] Teste de `geradorSenha.ts` (10 caracteres, alfabeto, letra e número, usa `crypto.getRandomValues`), FR-004, CA-4, em `vidro-app/src/tests/geradorSenha.test.ts`
- [ ] T019 [P] [C1] Teste de `Usuarios.tsx`: lista, "(você)", situações e "Provisória vencida", FR-001 e FR-013, CA-1, em `vidro-app/src/tests/Usuarios.test.tsx`
- [ ] T020 [P] [C2] Teste do formulário: perfil travado, mensagens de erro, "Gerar", duplo toque em "Criar", FR-002, FR-003 e FR-009, CA-2 a CA-4, em `vidro-app/src/tests/Usuarios.test.tsx`
- [ ] T021 [P] [C2] Teste de que a senha provisória aparece uma vez, some em "Entendi" e na navegação e não vai para `localStorage`, `sessionStorage` nem cache, FR-005 e SC-004, CA-5, em `vidro-app/src/tests/Usuarios.test.tsx`
- [ ] T022 [P] [C4] Teste de que o próprio usuário não tem "Desativar" nem "Redefinir senha" e de que os demais têm, FR-008, CA-8 e SC-002, em `vidro-app/src/tests/Usuarios.test.tsx`
- [ ] T023 [P] [C1] Teste do aviso "Sem conexão. A gestão de usuários exige conexão." sem dados em cache, FR-014, em `vidro-app/src/tests/Usuarios.test.tsx`
- [ ] T024 [P] [C2] Teste e2e: criar, entrar com a provisória, redefinir, desativar (com outro aparelho logado), reativar, CA-1 a CA-8, em `vidro-app/e2e/usuarios.spec.ts`

### Implementação

- [ ] T025 [P] `vidro-app/src/lib/usuarios/geradorSenha.ts` com `crypto.getRandomValues` e o mesmo alfabeto da API (FR-004)
- [ ] T026 [P] `vidro-app/src/lib/usuarios/api.ts` (listar, criar, redefinir, desativar, reativar) com tratamento das mensagens (FR-003, FR-006, FR-007)
- [ ] T027 Portar `Usuarios` de `vidro-docs/prototipo/components/Screens2.tsx` para `vidro-app/src/components/Usuarios.tsx` com lista, etiquetas de situação, formulário e ações por usuário (FR-001, FR-002, FR-003, FR-007, FR-008, FR-009, FR-013, CA-1 a CA-3, CA-7, CA-8)
- [ ] T028 Aviso da senha provisória mostrada uma vez, só em estado do componente, com o texto do aviso da troca e botão "Entendi", em `vidro-app/src/components/Usuarios.tsx` (FR-005, FR-006, CA-5, CA-6)
- [ ] T029 Rota `vidro-app/src/app/sistema/usuarios/page.tsx` e atalho "Usuários" no menu "Mais" em `vidro-app/src/components/AppShell.tsx` (FR-001)
- [ ] T030 Estado sem conexão e service worker sem cache de `/api/usuarios`, FR-014, em `vidro-app/src/components/Usuarios.tsx` e `vidro-app/src/lib/auth/sessao.ts`

## Fase 3: Acabamento

- [ ] T031 [P] Conferir a tela e o formulário em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)
- [ ] T032 Executar o roteiro de `quickstart.md` completo, medir o tempo da lista em rede 4G e registrar o resultado no pull request (SC-001)
- [ ] T033 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- T013 e T014 antes de T015; T015 e T016 antes de T017.
- Testes T001 a T012 antes da implementação T013 a T017.
- T017 antes de T026; testes T018 a T024 antes de T025 a T030; T025 e T026 antes de T027; T027 antes de T028 e T029.
- T031 a T033 por último.
