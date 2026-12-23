# Pesquisa e decisões: HU-01 Entrar no sistema

## D1. Mecanismo de sessão
- **Decisão**: JWT de acesso (15 min) em memória no app + token de renovação opaco guardado no banco (somente o hash) e enviado em cookie `HttpOnly; Secure; SameSite=Strict`.
- **Por quê**: o `ESBOCO.md` e a constituição pedem JWT com renovação; token de acesso curto limita o dano se vazar; o cookie `HttpOnly` impede leitura por script.
- **Alternativas**: sessão por cookie de servidor (descartada: o app é PWA com uso offline e API separada); JWT longo único (descartada: sem como revogar ao sair).
- **Requisito**: o proxy HTTPS (vidro-infra) serve app e API na mesma origem (`/api`), o que permite `SameSite=Strict`.

## D2. Hash de senha
- **Decisão**: Argon2id (Spring Security `Argon2PasswordEncoder`). Alternativa aceita pela constituição: bcrypt.
- **Por quê**: resistente a GPU; dependência `bcprov` necessária para o Argon2 do Spring Security.

## D3. Segurança da API
- **Decisão**: `spring-boot-starter-security`, filtro JWT sem estado, `@EnableMethodSecurity`, `@PreAuthorize("hasRole('ADMIN')")` na classe de todo controlador, e o `PerfilHerdadoConfig` do comando `seguranca` da skill `java-arquitetura`, para proteger também as rotas herdadas do `GenericController`.
- **Por quê**: sem isso, o Spring Security ignora a anotação nas rotas herdadas (listar, buscar por id, toggle-status).
- Tratar `AccessDeniedException` (403) e `AuthenticationException` (401) no `GlobalExceptionHandler`, senão viram 500.
- Controladores públicos de propósito: apenas `AuthController` (login e renovação), listado em `PUBLICOS` no `ControllersProtegidosTest`.

## D4. Sessão restrita para senha provisória
- **Decisão**: quando `senha_provisoria = true`, o login emite um token com a claim `escopo = TROCA_SENHA`, que o Spring Security traduz na única autoridade `ROLE_TROCA_SENHA` (sem `ROLE_ADMIN`, conforme a HU-02), aceito apenas pelo endpoint de troca de senha (HU-02) e pelo de sair.
- **Por quê**: cumpre FR-005 sem dar acesso ao resto do sistema por uma senha conhecida por outra pessoa.

## D5. Bloqueio por tentativas
- **Decisão**: contador `tentativas_falhas` e `bloqueado_ate` na própria tabela `usuarios`; 5 falhas bloqueiam 15 min; sucesso zera o contador. Para e-mail inexistente a resposta é igual e nenhum estado é gravado.
- **Por quê**: poucos usuários, sem necessidade de cache distribuído (constituição I, YAGNI).
- **Risco aceito**: bloqueio permite que alguém trave a conta de um dono de propósito; mitigação é o bloqueio curto.

## D6. Mensagem de usuário desativado
- **Decisão**: mostrar "Usuário desativado..." somente se a senha estiver correta; senha errada devolve a mensagem genérica.
- **Por quê**: o critério de aceite pede a mensagem específica, mas dizê-la sem validar a senha revelaria quais e-mails existem.

## D7. Uso offline
- **Decisão**: o login exige conexão. Depois de autenticado, o app guarda o perfil do usuário no armazenamento local e usa o token de acesso enquanto válido; offline, a expiração do token de acesso NÃO derruba o app: as telas offline continuam e a renovação é tentada ao voltar a conexão. Se a renovação falhar por sessão inválida, o app volta ao login mantendo os rascunhos locais.
- **Por quê**: constituição, Princípio II (visita técnica sem sinal).

## D8. Estrutura do código
- **API**: pacote base `br.com.artevidros` (decidido; `groupId` `br.com.artevidros`). Módulos `business/auth` e `business/usuarios` estendendo o `core/` gerado por `python gerar.py core ...`. SQL com `JdbcTemplate`, sem JPA, Flyway para o schema.
- **App**: Next.js App Router; porta da tela `Login.tsx` do protótipo; guarda de rota em `/sistema`.
- O módulo `usuarios` nasce aqui só com o necessário ao login; HU-04 o completa.

## D9. Validação de e-mail
- Formato simples no app e na API (`GenericValidation.validarEmail`); normalização: `trim` e minúsculas.
