# Tarefas: HU-01 Entrar no sistema

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/auth.md](./contracts/auth.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: a API e o app ainda não existem; as tarefas de base criam os projetos. Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base da API

- [ ] T001 Criar o projeto Spring Boot (Java 25, Maven) em `vidro-api/pom.xml` com web, jdbc, flyway, postgresql, security, argon2 (`bcprov`) e dependências de teste
- [ ] T002 Gerar o `core/`, `config/DatabaseConfig` e `application.properties` com a skill `java-arquitetura` em `vidro-api/src/main/java/br/com/artevidros/core/`
- [ ] T003 [P] Configurar o Testcontainers PostgreSQL em `vidro-api/src/test/java/br/com/artevidros/TestContainersConfig.java`
- [ ] T004 Criar `vidro-api/src/main/resources/db/migration/V1__criar_usuarios.sql` (data-model.md)
- [ ] T005 Criar `vidro-api/src/main/resources/db/migration/V2__criar_sessoes.sql` (data-model.md)
- [ ] T006 [P] Gerar o módulo `usuarios` mínimo em `vidro-api/src/main/java/br/com/artevidros/business/usuarios/` (campos de `UsuarioModel` do data-model.md)

## Fase 2: Segurança e autenticação (Cenários 1 e 3)

### Testes primeiro

- [ ] T007 [P] [C1] Teste de login com sucesso, FR-001, em `vidro-api/src/test/java/br/com/artevidros/auth/LoginSucessoTest.java`
- [ ] T008 [P] [C1] Teste de credencial inválida com mesma mensagem para e-mail inexistente e senha errada, FR-002, CA-2 e SC-002, em `.../auth/LoginInvalidoTest.java`
- [ ] T009 [P] [C1] Teste de e-mail em formato inválido (400), FR-003, em `.../auth/LoginValidacaoTest.java`
- [ ] T010 [P] [C1] Teste de usuário desativado: 403 com senha correta e 401 genérico com senha errada, FR-004, CA-4, em `.../auth/LoginDesativadoTest.java`
- [ ] T011 [P] [C1] Teste de senha provisória: token com escopo `TROCA_SENHA` (autoridade `ROLE_TROCA_SENHA`), 403 nas demais rotas e provisória vencida recusada (HU-02), FR-005, CA-5, em `.../auth/SessaoRestritaTest.java`
- [ ] T012 [P] [C1] Teste de bloqueio após 5 falhas, retorno 429 e liberação após 15 min, FR-009, em `.../auth/BloqueioTest.java`
- [ ] T013 [P] [C3] Teste de renovação com giro de token, reuso de token revogado e expirações de 12 h e 30 dias, FR-010, em `.../auth/RenovacaoTest.java`
- [ ] T014 [P] [C3] Teste de saída: revoga a sessão, apaga o cookie e é idempotente, FR-007 e SC-005, em `.../auth/SairTest.java`
- [ ] T015 [P] [C1] Teste que nenhuma senha, e-mail ou token aparece nos registros, FR-012 e SC-004, em `.../auth/SemSegredoEmLogTest.java`
- [ ] T016 [P] Teste `ControllersProtegidosTest` com `PUBLICOS = {AuthController}`, FR-014, em `.../ControllersProtegidosTest.java`
- [ ] T040 [P] Teste de que não existe rota de cadastro aberto (`POST /api/usuarios` sem sessão responde 401 e não há `/api/auth/cadastro`), FR-011, em `.../auth/SemCadastroAbertoTest.java`

### Implementação

- [ ] T017 `JwtProperties` e `JwtService` (emitir e validar token de acesso, claim `escopo`; o filtro consulta `ativo` e `senha_provisoria` do usuário a cada requisição, conforme a HU-04) em `vidro-api/src/main/java/br/com/artevidros/config/` e `business/auth/`
- [ ] T018 `SecurityConfig` sem estado com `@EnableMethodSecurity`, filtro JWT, CORS desnecessário (mesma origem), tratamento 401 e 403 no `GlobalExceptionHandler` em `vidro-api/src/main/java/br/com/artevidros/config/SecurityConfig.java`
- [ ] T019 Gerar `PerfilHerdadoConfig` com `gerar.py seguranca` em `vidro-api/src/main/java/br/com/artevidros/config/`
- [ ] T020 Hash Argon2id e `normalizarEmail` em `business/usuarios/UsuarioService.java` e `UsuarioValidation.java`
- [ ] T021 `SessaoModel`, `SessaoRepository` e emissão e giro de token de renovação (SHA-256) em `business/auth/`
- [ ] T022 `AuthService`: login, bloqueio por tentativas, renovar, sair, eu, em `business/auth/AuthService.java`
- [ ] T023 `AuthController` com `@PreAuthorize` onde aplicável, cookie `HttpOnly; Secure; SameSite=Strict` e envelope `ApiResponse`, em `business/auth/AuthController.java`
- [ ] T024 Carga inicial do administrador padrão `admin@artevidros.com` com senha provisória vinda de `ADMIN_INICIAL_SENHA` (o e-mail pode ser alterado por `ADMIN_INICIAL_EMAIL`), feita na inicialização da API em `vidro-api/src/main/java/br/com/artevidros/config/CargaInicialAdministradores.java`, sem segredos no git; os donos criam os seus logins pela HU-04

**Ponto de verificação**: `mvn test` verde; login, renovação e saída funcionam por `curl`.

## Fase 3: App, tela de login (Cenários 1, 2 e 4)

### Testes primeiro

- [x] T025 [P] [C1] Teste do formulário: e-mail inválido mostra mensagem e não chama a API, FR-003, em `vidro-app/src/tests/Login.test.tsx`
- [x] T026 [P] [C2] Teste de Mostrar e Ocultar a senha, FR-006, em `vidro-app/src/tests/Login.test.tsx`
- [x] T027 [P] [C1] Teste do botão desabilitado durante o envio (duplo toque) e do aviso "Sem conexão. Conecte-se para entrar.", FR-015, em `vidro-app/src/tests/Login.test.tsx`
- [x] T028 [P] [C1] Teste e2e: login, credencial inválida, desativado, provisória, sair e Voltar do navegador, CA-1 a CA-7, em `vidro-app/e2e/login.spec.ts`

### Implementação

- [ ] T029 Criar o projeto Next.js (App Router, TypeScript estrito, PWA) em `vidro-app/`
- [x] T030 Portar `Login.tsx` do protótipo (`vidro-docs/prototipo/components/Login.tsx`) com Mostrar/Ocultar, "Manter conectado", "Esqueci minha senha" e "Voltar ao site" (FR-006, FR-008) para `vidro-app/src/components/Login.tsx` (CA-3, CA-6, CA-8)
- [x] T031 [P] Cliente da API e tratamento das respostas e mensagens em `vidro-app/src/lib/auth/api.ts`
- [x] T032 [P] Armazenamento da sessão (perfil no armazenamento local, token de acesso em memória) e renovação em segundo plano em `vidro-app/src/lib/auth/sessao.ts` (FR-010, FR-015)
- [x] T033 Guarda de rota em `/sistema` e redirecionamento para a troca de senha quando `senhaProvisoria` (FR-005) em `vidro-app/src/app/sistema/layout.tsx`
- [x] T034 Menu da conta com "Sair" que chama `/api/auth/sair`, limpa o armazenamento e volta ao login; offline, avisa e adia a revogação para quando a conexão voltar, e alerta se houver rascunhos ainda não sincronizados (FR-007) em `vidro-app/src/components/AppShell.tsx`
- [ ] T035 Estado offline: indicador local de sessão (perfil guardado) que mantém o app aberto após recarregar sem rede, service worker sem cache das respostas de `/api/auth`, aviso no login, e manter o app já autenticado utilizável com a sessão guardada, em `vidro-app/src/lib/auth/sessao.ts` e `vidro-app/src/components/Login.tsx`

## Fase 4: Infra e acabamento

- [ ] T036 [P] Proxy HTTPS com `/api` para a API e `/` para o app, mesma origem, em `vidro-infra/proxy/` e variáveis JWT em `vidro-infra/.env.exemplo` (sem valores reais) (FR-013)
- [x] T037 [P] Conferir a tela de login em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)
- [ ] T038 Executar o roteiro de `quickstart.md` completo, medir o tempo do login em rede 4G (SC-001, até 3 s) e registrar o resultado no pull request
- [ ] T039 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji, sem menção a IA)

## Dependências

- T001 antes de T002 a T006; T002 antes de T017 a T023; T004 e T005 antes de T021.
- Testes T007 a T016 e T040 antes da implementação T017 a T023.
- T029 antes de T030 a T035; T023 antes de T031.
- T036 depende de T023 e T029; T038 e T039 por último.
