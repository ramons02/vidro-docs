# Tarefas: HU-03 Recuperar a senha

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/recuperacao-senha.md](./contracts/recuperacao-senha.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-01 (login, sessões, bloqueio), da HU-02 (`SenhaPolitica`, `RegrasSenha.tsx`, `politicaSenha.ts`) e da HU-04 (caminho alternativo). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base

- [x] T001 Criar `vidro-api/src/main/resources/db/migration/V3_1__criar_recuperacoes_senha.sql` (data-model.md)
- [x] T002 [P] Acrescentar `spring-boot-starter-mail` e `greenmail` (teste) em `vidro-api/pom.xml` e habilitar `@EnableAsync` em `vidro-api/src/main/java/br/com/artevidros/config/AsyncConfig.java`
- [ ] T003 [P] Acrescentar `SMTP_HOST`, `SMTP_PORTA`, `SMTP_USUARIO`, `SMTP_SENHA`, `SMTP_REMETENTE` e `APP_URL_PUBLICA` (sem valores reais) em `vidro-infra/.env.exemplo` e a caixa de e-mail de teste (Mailpit) em `vidro-infra/docker-compose.dev.yml` (FR-004)

## Fase 2: API da recuperação (Cenários 1, 2 e 3)

### Testes primeiro

- [x] T004 [P] [C1] Teste de pedido com e-mail ativo: cria pedido, envia e-mail com o link e o prazo de 30 minutos, FR-004 e FR-013, CA-4, em `vidro-api/src/test/java/br/com/artevidros/auth/RecuperarSenhaSucessoTest.java`
- [x] T005 [P] [C1] Teste de resposta idêntica (status, corpo, formato) para e-mail inexistente, desativado, ativo e acima do limite, FR-003 e SC-002, CA-3, em `.../auth/RecuperarSenhaRespostaIgualTest.java`
- [x] T006 [P] [C1] Teste de e-mail inválido (400, "Informe um e-mail válido.") e de normalização (maiúsculas e espaços), FR-002, CA-2, em `.../auth/RecuperarSenhaValidacaoTest.java`
- [x] T007 [P] [C1] Teste do limite de 3 pedidos por hora e da invalidação dos links anteriores, FR-005 e FR-009, em `.../auth/RecuperarSenhaLimiteTest.java`
- [x] T008 [P] [C3] Teste do link: válido, usado, vencido (30 min), substituído e inexistente (410 com a mensagem), FR-005, CA-5 e SC-005, em `.../auth/LinkRecuperacaoTest.java`
- [x] T009 [P] [C2] Teste de redefinição: grava hash, zera provisória, bloqueio e tentativas, marca o link como usado, revoga todas as sessões, não abre sessão, FR-007 e SC-005, CA-4, em `.../auth/RedefinirSenhaSucessoTest.java`
- [x] T010 [P] [C2] Teste de regras violadas na redefinição (400 por campo), FR-004, CA-4, em `.../auth/RedefinirSenhaValidacaoTest.java`
- [x] T011 [P] [C1] Teste de que e-mail, token, link e senha não aparecem nos registros, que a resposta tem `Cache-Control: no-store` e que o tempo de resposta não depende da conta (envio assíncrono), FR-008, FR-010, FR-012 e SC-004, em `.../auth/RecuperacaoSemSegredoEmLogTest.java`
- [x] T012 [P] Teste do texto do e-mail: português, assunto, prazo, aviso de ignorar, sem emoji, FR-013, em `.../auth/EmailRecuperacaoTest.java`
- [x] T013 [P] Atualizar `ControllersProtegidosTest` com `PUBLICOS = {AuthController, RecuperacaoSenhaController}` e conferir que só as três rotas são públicas, FR-012, em `.../ControllersProtegidosTest.java`

### Implementação

- [x] T014 `RecuperacaoSenhaModel` e `RecuperacaoSenhaRepository` (criar pedido, invalidar anteriores, contar na última hora, buscar válido por hash) em `vidro-api/src/main/java/br/com/artevidros/business/auth/`
- [x] T015 `EmailService` (SMTP, texto e HTML simples, assunto "Recuperação de senha - Arte Vidros") em `business/auth/EmailService.java` (FR-013)
- [x] T016 `RecuperacaoSenhaService`: pedir (consulta, limite, token de 256 bits, hash SHA-256 e envio, tudo assíncrono depois de responder), validar link, redefinir (transação com troca de senha, revogação e bloqueio zerado) em `business/auth/RecuperacaoSenhaService.java` (FR-003, FR-004, FR-005, FR-007, FR-009, FR-010)
- [x] T017 `RecuperarSenhaRequest`, `TokenRequest`, `RedefinirSenhaRequest` e `RecuperacaoSenhaController` público com `Cache-Control: no-store` e mapeamento 410 em `business/auth/` (FR-002, FR-008, FR-012)
- [x] T018 Garantir que a falha de envio de e-mail vai ao registro técnico sem e-mail do usuário nem link, em `business/auth/EmailService.java` (FR-008)

**Ponto de verificação**: `mvn test` verde; fluxo completo por `curl` e Mailpit.

## Fase 3: App, telas de recuperação (Cenários 1 a 4)

### Testes primeiro

- [x] T019 [P] [C1] Teste de `RecuperarSenha.tsx`: e-mail inválido mostra a mensagem sem chamar a API, mensagem única de sucesso, duplo toque, FR-002 e FR-003, CA-1 a CA-3, em `vidro-app/src/tests/RecuperarSenha.test.tsx`
- [x] T020 [P] [C1] Teste do aviso "Sem conexão. Conecte-se para recuperar a senha." com e-mail preservado, FR-011, em `vidro-app/src/tests/RecuperarSenha.test.tsx`
- [x] T021 [P] [C2] Teste de `RedefinirSenha.tsx`: checklist em tempo real, botão desabilitado, remoção do token da URL, CA-4, FR-004, em `vidro-app/src/tests/RedefinirSenha.test.tsx`
- [x] T022 [P] [C3] Teste da tela com link inválido: aviso e acesso ao novo pedido, FR-005, CA-5, em `vidro-app/src/tests/RedefinirSenha.test.tsx`
- [x] T023 [P] [C4] Teste de "Voltar para o login", FR-006, CA-6, em `vidro-app/src/tests/RecuperarSenha.test.tsx`
- [x] T024 [P] [C1] Teste e2e com Mailpit: pedir, abrir o link, redefinir, entrar, link repetido recusado, CA-1 a CA-6, em `vidro-app/e2e/recuperar-senha.spec.ts`

### Implementação

- [x] T025 [P] Funções `recuperarSenha`, `validarLink` e `redefinirSenha` e mensagens em `vidro-app/src/lib/auth/api.ts` (FR-003, FR-005)
- [x] T026 Portar o modo "recuperar" de `vidro-docs/prototipo/components/Login.tsx` para `vidro-app/src/components/RecuperarSenha.tsx` e `vidro-app/src/app/sistema/recuperar-senha/page.tsx`, com "Voltar para o login" (FR-001, FR-002, FR-003, FR-006, CA-1, CA-2, CA-3, CA-6)
- [x] T027 Ligar "Esqueci minha senha" do `Login.tsx` à rota `/sistema/recuperar-senha` (FR-001, CA-1) em `vidro-app/src/components/Login.tsx`
- [x] T028 `vidro-app/src/components/RedefinirSenha.tsx` e `vidro-app/src/app/sistema/redefinir-senha/page.tsx` com `RegrasSenha.tsx`, Mostrar e Ocultar, `Referrer-Policy: no-referrer` e remoção do token da barra de endereço, mensagem de link inválido e sucesso levando ao login (FR-004, FR-005, FR-007, CA-4, CA-5)
- [x] T029 Estado sem conexão e service worker sem cache das respostas de `/api/auth/recuperar-senha` e `/api/auth/redefinir-senha`, em `RecuperarSenha.tsx`, `RedefinirSenha.tsx` e `vidro-app/src/lib/auth/sessao.ts` (FR-011)

## Fase 4: Acabamento

- [ ] T030 [P] Conferir as duas telas em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-003)
- [ ] T031 Executar o roteiro de `quickstart.md` completo, medir o tempo até o e-mail chegar e registrar o resultado no pull request (SC-001 e SC-002)
- [ ] T032 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- T001 antes de T014; T002 e T003 antes de T015 e T016; T014 e T015 antes de T016; T016 antes de T017.
- Testes T004 a T013 antes da implementação T014 a T018.
- T017 antes de T025; testes T019 a T024 antes de T025 a T029; T025 antes de T026 e T028; T026 antes de T027.
- T030 a T032 por último.
