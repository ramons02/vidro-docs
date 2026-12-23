# Plano de implementação: HU-04 Gerenciar usuários

**Branch**: `004-hu-04-gerenciar-usuarios` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Tela e API para o Administrador listar, criar, redefinir a senha, desativar e reativar administradores. A API completa o módulo `usuarios` (nascido mínimo na HU-01) com rotas explícitas, geração segura de senha provisória, revogação de sessões e recusa imediata do token de quem foi desativado. O app porta a tela `Usuarios` do protótipo, sem a geração de senha insegura dele.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as das HU-01 e HU-02; nenhuma nova.
- **Armazenamento**: PostgreSQL (`usuarios` e `sessoes`, sem migração nova); nada no aparelho (a senha provisória só vive na memória da tela).
- **Testes**: JUnit 5 e MockMvc, Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose em servidor Linux; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista em até 2 s em 4G (SC-001); poucos usuários.
- **Restrições**: exige conexão; sem emoji; sem senha ou e-mail em log.
- **Escala**: 2 usuários iniciais, dezenas no máximo.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: perfil fixo Administrador, sem novo perfil, sem cadastro aberto. |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820; gestão de usuários exige conexão, como a constituição prevê. |
| III Identidade e pt-BR | Atende: textos em português, sem emoji. |
| IV Cálculos testados | Não se aplica; regras de situação, senha gerada e desativação ganham testes antes da implementação. |
| V Segurança | Atende: hash forte, senha provisória exibida uma vez e sem log, ninguém desativa a si mesmo, desativado perde acesso imediatamente. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/004-hu-04-gerenciar-usuarios/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/usuarios.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/
│   ├── config/  (filtro JWT consulta ativo e senha_provisoria)
│   └── business/usuarios/
│       UsuarioController, UsuarioService, UsuarioValidation, UsuarioMapper,
│       UsuarioCriarRequest, UsuarioListaDTO, SenhaProvisoriaDTO, GeradorSenhaProvisoria
└── src/test/java/br/com/artevidros/usuarios/  (testes) e ControllersProtegidosTest

vidro-app/
└── src/
    ├── app/sistema/usuarios/page.tsx
    ├── components/Usuarios.tsx  (porte do protótipo)
    ├── lib/usuarios/  (api.ts, geradorSenha.ts)
    └── tests/
```

**Decisão de estrutura**: sem migração e sem módulo novo; reaproveita `SenhaPolitica` (HU-02) e a revogação de sessões (HU-01). O Spec Kit e a spec ficam só no `vidro-docs`.

## Fases

1. **API**: gerador de senha, serviço (criar, redefinir, desativar, reativar), controlador, rotas herdadas controladas, filtro JWT.
2. **App**: lista, formulário, aviso da senha provisória, ações por usuário, estado sem conexão.
3. **Verificação**: e2e, conferência em 320/390/820, quickstart e pull request.

## Riscos

- O filtro JWT passa a consultar o banco a cada requisição; com poucos usuários o custo é desprezível, mas o teste de regressão da HU-01 deve rodar inteiro (T016).
- As rotas herdadas do `GenericController` podem expor exclusão ou alternância sem regra: `ControllersProtegidosTest` e T008 e T009 cobrem.
- A senha provisória exibida pode ser fotografada ou copiada: o aviso da tela e a validade de 7 dias reduzem o risco.
