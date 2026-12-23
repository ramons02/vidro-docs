# Tarefas: HU-02 Trocar a senha no primeiro acesso

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/troca-senha.md](./contracts/troca-senha.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (login, sessão restrita, `usuarios`, `sessoes`, guarda de rota). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base da API

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V2_1__senha_provisoria_validade.sql` (data-model.md, FR-008)
- [x] T002 Acrescentar `senhaProvisoriaExpiraEm` em `vidro-api/src/main/java/br/com/artevidros/business/usuarios/UsuarioModel.java` e no `UsuarioRepository` (FR-008)

## Fase 2: API da troca (Cenários 1, 2 e 3)

### Testes primeiro

- [x] T003 [P] [C2] Teste unitário de `SenhaPolitica` (8 a 128 caracteres, letra e número, igual à atual, confirmação), FR-002, CA-2, em `vidro-api/src/test/java/br/com/artevidros/usuarios/SenhaPoliticaTest.java`
- [x] T004 [P] [C1] Teste de troca com sucesso (hash novo, `senha_provisoria = false`, validade nula, `LoginDTO`, cookie, "Senha alterada com sucesso."), FR-004, CA-4, em `.../auth/TrocarSenhaSucessoTest.java`
- [x] T005 [P] [C2] Teste de regras violadas (400 com `erros` por campo e mensagem literal), FR-002 e FR-012, CA-2 e SC-002, em `.../auth/TrocarSenhaValidacaoTest.java`
- [x] T006 [P] [C1] Teste de que a provisória é recusada após a troca e de que as sessões anteriores foram revogadas, FR-005, CA-5 e SC-002, em `.../auth/TrocarSenhaProvisoriaRecusadaTest.java`
- [x] T007 [P] [C1] Teste de escopo: sessão restrita só alcança troca e sair (403 nas demais), sessão completa recebe 403 na troca, sem token recebe 401, FR-009 e SC-005, em `.../auth/TrocarSenhaEscopoTest.java`
- [x] T008 [P] [C1] Teste de provisória vencida: login 403 com senha correta e 401 genérico com senha errada, FR-008, em `.../auth/ProvisoriaVencidaTest.java`
- [x] T009 [P] [C3] Teste de cancelar e sair: `sair` com token restrito revoga a sessão e mantém `senha_hash` e a provisória, FR-006, CA-6, em `.../auth/CancelarTrocaTest.java`
- [x] T010 [P] [C1] Teste de que nenhuma senha aparece nos registros e de que a resposta envia `Cache-Control: no-store`, FR-010 e SC-004, em `.../auth/TrocarSenhaSemSegredoEmLogTest.java`

### Implementação

- [x] T011 `SenhaPolitica` (regras de tamanho, composição e diferença) em `vidro-api/src/main/java/br/com/artevidros/business/usuarios/SenhaPolitica.java` (FR-002)
- [x] T012 `JwtService` e filtro JWT: escopo `TROCA_SENHA` recebe só `ROLE_TROCA_SENHA` em `vidro-api/src/main/java/br/com/artevidros/business/auth/JwtService.java` e `config/SecurityConfig.java` (FR-009)
- [x] T013 `UsuarioService.trocarSenha` (hash Argon2id, zera provisória e validade, revoga sessões da conta) em `business/usuarios/UsuarioService.java` (FR-004, FR-005)
- [x] T014 `AuthService.trocarSenha` e verificação de vencimento da provisória no `login` em `business/auth/AuthService.java` (FR-008)
- [x] T015 `TrocarSenhaRequest` e `POST /api/auth/trocar-senha` com `@PreAuthorize("hasRole('TROCA_SENHA')")`, `Cache-Control: no-store` e erros por campo, em `business/auth/AuthController.java` (FR-004, FR-010, FR-012)
- [ ] T016 Atualizar `vidro-infra/scripts/criar-administradores.sh` para gravar a validade de 7 dias da provisória (FR-008)
- [x] T017 Regressão da HU-01: rodar `LoginSucessoTest`, `SessaoRestritaTest` e `ControllersProtegidosTest` e ajustar o que o vencimento e a autoridade nova alterarem (FR-009)

**Ponto de verificação**: `mvn test` verde; troca funciona por `curl` com o token restrito.

## Fase 3: App, tela de troca (Cenários 1 a 4)

### Testes primeiro

- [ ] T018 [P] [C2] Teste de `politicaSenha.ts` (cada regra reprova e libera o botão), FR-002 e FR-003, CA-2 e CA-3, em `vidro-app/src/tests/politicaSenha.test.ts`
- [ ] T019 [P] [C2] Teste de `TrocarSenha.tsx`: checklist em tempo real, botão desabilitado, resposta em menos de 100 ms, FR-003 e SC-001, em `vidro-app/src/tests/TrocarSenha.test.tsx`
- [ ] T020 [P] [C4] Teste de Mostrar e Ocultar nos dois campos, FR-007, CA-7, em `vidro-app/src/tests/TrocarSenha.test.tsx`
- [ ] T021 [P] [C1] Teste de guarda de rota: sessão restrita é redirecionada à troca; conta já trocada vai ao Início, FR-001, CA-1, em `vidro-app/src/tests/guardaDeRota.test.tsx`
- [ ] T022 [P] [C1] Teste de duplo toque e de aviso "Sem conexão. Conecte-se para salvar a senha." com campos preservados, FR-011, em `vidro-app/src/tests/TrocarSenha.test.tsx`
- [ ] T023 [P] [C1] Teste e2e: provisória, troca com sucesso, provisória recusada depois, cancelar e sair, vencida, CA-1 a CA-7, em `vidro-app/e2e/trocar-senha.spec.ts`

### Implementação

- [ ] T024 [P] `vidro-app/src/lib/auth/politicaSenha.ts` com as quatro regras e o limite de 128 (FR-002)
- [ ] T025 [P] `vidro-app/src/components/RegrasSenha.tsx`, checklist reutilizável (a HU-03 usa o mesmo), com marca de cumprida e pendente, FR-003, CA-3
- [ ] T026 Portar `vidro-docs/prototipo/components/TrocarSenha.tsx` para `vidro-app/src/components/TrocarSenha.tsx` (campos, Mostrar e Ocultar, "Salvar e entrar", "Cancelar e sair"), FR-002, FR-006, FR-007, CA-2, CA-6 e CA-7
- [ ] T027 Rota `vidro-app/src/app/sistema/trocar-senha/page.tsx` e `trocarSenha` em `vidro-app/src/lib/auth/api.ts`, mostrando "Senha alterada com sucesso" no Início, FR-004, CA-4
- [ ] T028 Guarda de rota em `vidro-app/src/app/sistema/layout.tsx`: sessão restrita só vê a troca; sessão completa não vê a troca, FR-001, CA-1
- [ ] T029 Substituir a sessão pelo `LoginDTO` da troca e limpar da memória a provisória em `vidro-app/src/lib/auth/sessao.ts` (FR-004, FR-005)
- [ ] T030 "Cancelar e sair" chama `/api/auth/sair`, limpa a sessão e volta ao login (FR-006, CA-6) em `TrocarSenha.tsx`
- [ ] T031 Estado sem conexão: aviso, campos preservados e service worker sem cache das respostas de `/api/auth/trocar-senha`, FR-011, em `TrocarSenha.tsx` e `vidro-app/src/lib/auth/sessao.ts`

## Fase 4: Acabamento

- [ ] T032 [P] Conferir a tela de troca em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)
- [ ] T033 Executar o roteiro de `quickstart.md` completo e registrar o resultado no pull request (SC-001 a SC-005)
- [ ] T034 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- T001 antes de T002; T002 antes de T013 e T014; T011 antes de T013 e T015.
- Testes T003 a T010 antes da implementação T011 a T016.
- T012 antes de T015; T015 antes de T027; T017 depois de T014 e T015.
- Testes T018 a T023 antes de T024 a T031; T024 e T025 antes de T026; T026 antes de T027.
- T032 a T034 por último.
