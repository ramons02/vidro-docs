# Plano de implementação: HU-01 Entrar no sistema

**Branch**: `001-hu-01-entrar-no-sistema` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Autenticação por e-mail e senha com sessão JWT (acesso curto + renovação por cookie), bloqueio por tentativas, sessão restrita para senha provisória e saída com revogação. A API nasce com o `core/` da arquitetura Java Engenharia e o módulo `auth`; o app porta a tela de login do protótipo e a guarda de rota.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: Spring Boot, `spring-boot-starter-security`, JDBC, Flyway, PostgreSQL, Argon2 (`bcprov`); Next.js App Router no app.
- **Armazenamento**: PostgreSQL (`usuarios`, `sessoes`); no aparelho, perfil do usuário em armazenamento local (sem senha, sem token de renovação).
- **Testes**: JUnit 5 e MockMvc (API), Testcontainers PostgreSQL para o repositório; Vitest e Testing Library (app); Playwright para o fluxo de login em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: login em até 3 s em 4G (SC-001); poucos usuários simultâneos.
- **Restrições**: HTTPS; uso offline após o login; sem backup; sem emoji; sem menção a IA.
- **Escala**: 2 usuários iniciais, dezenas no máximo.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador, sem cadastro aberto. |
| II Celular e tablet, offline | Atende: login responsivo e verificado em 320/390/820; sessão guardada para uso offline (D7). |
| III Identidade e pt-BR | Atende: textos em português, logo oficial, sem emoji. |
| IV Cálculos testados | Não se aplica (sem cálculo); regras de bloqueio e expiração ganham testes mesmo assim. |
| V Segurança | Atende: hash forte, sem log de segredos, desativado nega acesso, HTTPS. |
| VI Especificação antes do código | Atende: esta pasta; decisões abertas em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/001-hu-01-entrar-no-sistema/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/auth.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── pom.xml
├── src/main/java/br/com/artevidros/
│   ├── core/                         (gerado pela skill java-arquitetura)
│   ├── config/SecurityConfig.java, JwtProperties.java
│   └── business/
│       ├── usuarios/                 (Model, DTO, Request, Mapper, Repository, Service, Validation)
│       └── auth/                     (AuthController, AuthService, JwtService, SessaoRepository, LoginRequest, LoginDTO)
├── src/main/resources/db/migration/  (V1__criar_usuarios.sql, V2__criar_sessoes.sql)
└── src/test/java/br/com/artevidros/  (auth, usuarios, ControllersProtegidosTest)

vidro-app/
└── src/
    ├── app/sistema/                  (página, guarda de rota)
    ├── components/Login.tsx          (porte do protótipo)
    ├── lib/auth/                     (cliente da API, armazenamento da sessão, renovação)
    └── tests/                        (unitários e e2e)

vidro-infra/
└── proxy: rota /api para a API e / para o app, mesma origem (variáveis JWT em .env fora do git)
```

**Decisão de estrutura**: três repositórios tocados, com a documentação em `vidro-docs`. O Spec Kit e a spec ficam só no `vidro-docs`.

## Fases

1. **Base da API**: `core/` gerado, segurança, Flyway, usuários mínimos.
2. **Autenticação**: login, renovação, saída, eu, bloqueio, sessão restrita.
3. **App**: tela de login, cliente da API, guarda de rota, estado offline.
4. **Infra e verificação**: proxy mesma origem, variáveis, teste e2e e conferência em 320/390/820.

## Riscos

- Pacote base e `groupId` ainda não definidos (usar o assumido e ajustar).
- Valores de bloqueio e sessão aguardam os donos (premissas da spec).
- Cookie `SameSite=Strict` exige mesma origem; em desenvolvimento usar o proxy do Next para `/api`.
