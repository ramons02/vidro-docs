# Plano de implementação: HU-03 Recuperar a senha

**Branch**: `003-hu-03-recuperar-senha` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Recuperação de senha por e-mail: pedido que responde sempre igual, link de uso único válido por 30 minutos, tela de nova senha com as regras da HU-02 e revogação de todas as sessões ao concluir. A API ganha um controlador público próprio, uma tabela de pedidos e o envio de e-mail por SMTP; o app ganha duas telas e reutiliza o checklist de senha.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 e HU-02; nova: `spring-boot-starter-mail` (SMTP) e execução assíncrona (`@EnableAsync`).
- **Armazenamento**: PostgreSQL (`recuperacoes_senha`); nada novo no aparelho.
- **Testes**: JUnit 5 e MockMvc, Testcontainers, servidor SMTP de teste em memória (GreenMail) na API; Vitest e Testing Library no app; Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose em servidor Linux; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: e-mail em até 1 minuto; resposta do pedido sem depender da conta (SC-002).
- **Restrições**: exige conexão; rotas públicas mínimas; sem emoji; sem dado pessoal em log.
- **Escala**: 2 usuários iniciais; limite de 3 pedidos por hora por e-mail.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só o Administrador recupera a própria conta; sem novo perfil. |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820; exige conexão, como a constituição prevê para o acesso. |
| III Identidade e pt-BR | Atende: telas e e-mail em português, identidade Arte Vidros, sem emoji. |
| IV Cálculos testados | Não se aplica; prazo de validade, uso único e limite ganham testes antes da implementação. |
| V Segurança | Atende: token de 256 bits só em hash, resposta que não revela contas, sem segredo em log, HTTPS. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/003-hu-03-recuperar-senha/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/recuperacao-senha.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── pom.xml  (spring-boot-starter-mail, greenmail de teste)
├── src/main/java/br/com/artevidros/business/auth/
│   ├── RecuperacaoSenhaController, RecuperacaoSenhaService, RecuperacaoSenhaRepository,
│   ├── RecuperacaoSenhaModel, RecuperarSenhaRequest, RedefinirSenhaRequest, TokenRequest
│   └── EmailService
├── src/main/resources/db/migration/  (V3_1__criar_recuperacoes_senha.sql)
└── src/test/java/br/com/artevidros/auth/  (testes da recuperação, ControllersProtegidosTest)

vidro-app/
└── src/
    ├── app/sistema/recuperar-senha/page.tsx, app/sistema/redefinir-senha/page.tsx
    ├── components/  (RecuperarSenha.tsx, RedefinirSenha.tsx; usa RegrasSenha.tsx da HU-02)
    ├── lib/auth/api.ts
    └── tests/

vidro-infra/
└── .env.exemplo  (SMTP_HOST, SMTP_PORTA, SMTP_USUARIO, SMTP_SENHA, SMTP_REMETENTE, APP_URL_PUBLICA; sem valores reais)
```

**Decisão de estrutura**: estende o módulo `auth`; controlador público separado do `AuthController` para manter cada exceção de segurança explícita. O Spec Kit e a spec ficam só no `vidro-docs`.

## Fases

1. **Base**: migração `V3_1`, dependência de e-mail, variáveis de infra.
2. **API**: serviço de pedido (limite, invalidação, assíncrono), validação do link, redefinição, e-mail, controlador público.
3. **App**: telas de pedido e de nova senha, mensagens, estado sem conexão.
4. **Verificação**: e2e com caixa de e-mail de teste, conferência em 320/390/820, quickstart e pull request.

## Riscos

- Sem SMTP configurado na implantação, ninguém recebe o e-mail: caminho alternativo é a HU-04; o quickstart inclui conferir a configuração.
- E-mail pode cair em spam; o remetente e o texto devem ser sóbrios e curtos (T015).
- A rota de pedido é pública: o limite por e-mail e o envio assíncrono contêm abuso; o limite por origem (IP) fica a cargo do proxy da `vidro-infra`, fora desta HU.
