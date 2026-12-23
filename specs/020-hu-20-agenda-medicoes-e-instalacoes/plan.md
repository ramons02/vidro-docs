# Plano de implementação: HU-20 Agendar medições e instalações

**Branch**: `020-hu-20-agenda-medicoes-e-instalacoes` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Agenda de compromissos (medição e instalação) por data e hora, com cliente, endereço e orçamento opcional. A API valida datas e vínculos, avisa conflito de horário, cancela sem apagar e oferece listagens para a Agenda, para o Início (próximos) e para o orçamento. O app porta a tela Agenda do protótipo e acrescenta formulário e componentes reutilizados em outras telas.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; sem biblioteca nova.
- **Armazenamento**: PostgreSQL (`agendamentos`); leitura de `clientes` e `orcamentos`.
- **Testes**: JUnit 5 com `Clock` fixo, MockMvc e Testcontainers; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA.
- **Desempenho**: Agenda em até 2 s com 500 compromissos (SC-001).
- **Restrições**: exige conexão; fuso America/Sao_Paulo; sem emoji; sem menção a ferramenta geradora.
- **Escala**: dezenas de compromissos por mês.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem responsável, duração, recorrência ou integração (YAGNI). |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820 e alvos de toque confortáveis; agenda exige conexão (D9), fora do escopo offline da HU-22. |
| III Identidade e pt-BR | Atende: dd/mm/aaaa e HH:mm, textos em português, sem emoji. |
| IV Cálculos testados | Não se aplica (sem cálculo monetário); regras de data e ordenação têm testes antes. |
| V Segurança | Atende: Administrador; nome do cliente e endereço fora de log (LGPD). |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/020-hu-20-agenda-medicoes-e-instalacoes/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/agendamentos.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/agendamentos/
│   (AgendamentoController, AgendaService, AgendamentoValidation, AgendamentoMapper, AgendamentoRepository,
│    Model, DTO, Request, enums TipoAgendamento e SituacaoAgendamento)
├── src/main/java/br/com/artevidros/config/RelogioConfig.java   (Clock America/Sao_Paulo)
├── src/main/resources/db/migration/  (V20_1)
└── src/test/java/br/com/artevidros/agendamentos/

vidro-app/
└── src/
    ├── app/sistema/agenda/page.tsx
    ├── components/agenda/Agenda.tsx, AgendamentoForm.tsx, ProximosCompromissos.tsx, AgendamentosDoOrcamento.tsx
    ├── lib/agenda/api.ts, rotulos.ts
    └── tests/ e e2e/
```

**Decisão de estrutura**: `ProximosCompromissos` e `AgendamentosDoOrcamento` são componentes independentes, consumidos pelo Início (HU-23) e pela tela do orçamento (HU-11 e HU-15) sem duplicar regra.

## Fases

1. **Base**: migração e relógio.
2. **Testes** (antes da implementação).
3. **API**: validação, serviço, controlador.
4. **App**: Agenda, formulário, componentes reutilizáveis.
5. **Verificação**: quickstart, 320/390/820 px, pull request.

## Riscos

- Telas de Início e de orçamento pertencem a outras HUs; esta HU entrega os componentes e o ponto de uso, e a integração final acontece no pull request da HU que as montar.
- Campos `endereco` e `cidade` do cliente (HU-05) são suposição do `ESBOCO.md`.
- Mudança de horário de verão não afeta, pois data e hora são locais sem fuso.
