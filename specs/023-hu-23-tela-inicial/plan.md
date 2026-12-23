# Plano de implementação: HU-23 Ver a tela Início

**Branch**: `023-hu-23-tela-inicial` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Tela Início com saudação, quatro indicadores (aprovado no mês, orçamentos abertos, a receber, obras em andamento), atalhos, últimos orçamentos, próximas medições e instalações e o botão "+" global. A API ganha o módulo de leitura `business/inicio` com uma única rota agregadora, sem tabelas; o app porta a tela `Home` do protótipo, com layout de uma coluna no celular e duas no tablet, e guarda o último resumo para uso offline.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; nenhuma nova.
- **Armazenamento**: sem tabelas novas; leitura de `orcamentos`, `clientes` e `entregas_obra`, e dos serviços do financeiro (HU-19) e da agenda (HU-20); IndexedDB `resumoInicio` no aparelho (HU-22).
- **Testes**: JUnit 5, MockMvc e Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose; PWA em celular e tablet.
- **Desempenho**: resumo em até 2 s em 4G (SC-001); abertura offline em 3 s (SC-004).
- **Restrições**: sem emoji; sem menção a IA; sem log de dados de clientes; sem backup.
- **Escala**: dezenas de orçamentos; consultas diretas bastam.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador; sem gráficos nem recursos especulativos. |
| II Celular e tablet, offline | Atende: 1 coluna no celular, 2 no tablet, verificado em 320/390/820; abre offline com o último resumo. |
| III Identidade e pt-BR | Atende: R$ com vírgula, datas dd/mm/aaaa, índigo e ciano, sem emoji. |
| IV Cálculos testados | Atende: somas em `BigDecimal` com testes escritos antes, incluindo virada de mês e fuso. |
| V Segurança e LGPD | Atende: rota protegida, sem log de nomes e valores, resumo local mínimo. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/023-hu-23-tela-inicial/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/inicio.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/inicio/
│   (InicioController, InicioService, ResumoOrcamentosQuery, InicioDTO, IndicadoresDTO, OrcamentoResumoDTO, CompromissoResumoDTO)
└── src/test/java/br/com/artevidros/inicio/

vidro-app/
└── src/
    ├── app/sistema/page.tsx                (tela Início)
    ├── components/inicio/                  (Saudacao, Indicadores, Atalhos, UltimosOrcamentos, ProximosCompromissos, BotaoNovoOrcamento)
    ├── components/AppShell.tsx             (botão "+" global; navegação inferior e lateral)
    ├── lib/inicio/                         (api.ts, formatar.ts, resumoLocal.ts)
    └── tests/ e e2e/
```

`vidro-infra` não muda.

## Fases

1. **API**: consultas, serviço agregador, controlador e testes (fuso, virada de mês).
2. **App**: componentes da tela, layout responsivo e botão "+".
3. **Offline**: resumo local, atalhos e avisos sem conexão.
4. **Verificação**: 320/390/820, e2e, quickstart.

## Riscos

- As HUs 15, 19 e 20 ainda podem nomear campos e serviços de outra forma (`decidido_em`, `FinanceiroResumoService`, `AgendaService`): ajustar só o `InicioService` e a consulta de aprovados.
- A definição de obra em andamento segue a HU-18 (`entregas_obra`); se a HU-19 criar tabela própria de obras com situação, trocar a consulta, sem mudar o contrato.
