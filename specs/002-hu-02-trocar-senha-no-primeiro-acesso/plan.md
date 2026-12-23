# Plano de implementação: HU-02 Trocar a senha no primeiro acesso

**Branch**: `002-hu-02-trocar-senha-no-primeiro-acesso` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Tela e rota de troca de senha para quem entra com a senha provisória: sessão restrita (escopo `TROCA_SENHA`, da HU-01) só alcança a troca e o sair; a troca grava o novo hash, revoga as demais sessões e devolve uma sessão completa. A provisória passa a vencer em 7 dias. As regras de senha ficam em uma política única, reutilizada pelas HU-03 e HU-04.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 (Spring Security, Argon2, JDBC, Flyway); nenhuma nova.
- **Armazenamento**: PostgreSQL (`usuarios` ganha `senha_provisoria_expira_em`); nada novo no aparelho (a senha nunca é guardada localmente).
- **Testes**: JUnit 5 e MockMvc, Testcontainers (API); Vitest e Testing Library (app); Playwright para o fluxo em 320, 390 e 820 px.
- **Plataforma**: Docker Compose em servidor Linux; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: troca concluída em até 2 minutos (SC-001); checklist em menos de 100 ms.
- **Restrições**: exige conexão; sem emoji; sem senha em log.
- **Escala**: 2 usuários iniciais, dezenas no máximo.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só o Administrador troca a própria senha; sem novo perfil. |
| II Celular e tablet, offline | Atende: tela verificada em 320/390/820; troca exige conexão, como a constituição prevê para login e acesso. |
| III Identidade e pt-BR | Atende: textos em português, identidade da tela de login, sem emoji. |
| IV Cálculos testados | Não se aplica; as regras de senha e o vencimento ganham testes antes da implementação. |
| V Segurança | Atende: mínimo de 8, letra e número, diferente da provisória, Argon2id, sem log de senha. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/002-hu-02-trocar-senha-no-primeiro-acesso/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/troca-senha.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/
│   ├── usuarios/   (SenhaPolitica, UsuarioService.trocarSenha, UsuarioModel com validade)
│   └── auth/       (AuthController.trocarSenha, AuthService, TrocarSenhaRequest, JwtService com ROLE_TROCA_SENHA)
├── src/main/resources/db/migration/  (V2_1__senha_provisoria_validade.sql)
└── src/test/java/br/com/artevidros/  (auth, usuarios)

vidro-app/
└── src/
    ├── app/sistema/trocar-senha/page.tsx
    ├── components/  (TrocarSenha.tsx, RegrasSenha.tsx)
    ├── lib/auth/    (politicaSenha.ts, api.ts, sessao.ts)
    └── tests/       (unitários e e2e)

vidro-infra/
└── scripts/criar-administradores.sh  (grava a validade da provisória)
```

**Decisão de estrutura**: sem módulo novo; estende `auth` e `usuarios` criados na HU-01. O Spec Kit e a spec ficam só no `vidro-docs`.

## Fases

1. **Base**: migração `V2_1` e campo de validade em `UsuarioModel`.
2. **API**: política de senha, autoridade `ROLE_TROCA_SENHA`, serviço de troca, vencimento no login, rota `trocar-senha`.
3. **App**: política de senha, checklist reutilizável, tela de troca, guarda de rota, cancelar e sair.
4. **Verificação**: e2e, conferência em 320/390/820, quickstart e pull request.

## Riscos

- Mudar o login da HU-01 (vencimento) exige regressão dos testes da HU-01; cobertos por T008 e pelo `mvn test` completo.
- A guarda de rota é compartilhada com a HU-01 (`layout.tsx`); alteração coordenada para não quebrar o login.
- Se a HU-04 não gravar a validade, a provisória não vence; a tarefa T016 grava a validade na carga inicial, e a HU-04 repete o teste para criação e redefinição.
