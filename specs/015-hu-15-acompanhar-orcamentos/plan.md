# Plano de implementação: HU-15 Acompanhar os orçamentos

**Branch**: `015-hu-15-acompanhar-orcamentos` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Tela Orçamentos com lista paginada, filtro por status e busca por cliente ou número (também offline), decisão Aprovado ou Recusado com confirmação e registro de data e usuário, e relatório do orçamento aprovado com quatro abas. Fecha a máquina de estados do orçamento (Rascunho, Enviado, Aprovado, Recusado) e bloqueia as rotas herdadas que a contornariam.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: Spring Boot, JDBC, Flyway, PostgreSQL; Next.js.
- **Armazenamento**: PostgreSQL (colunas novas em `orcamentos`); IndexedDB para a lista local.
- **Testes**: JUnit 5, MockMvc, Testcontainers (busca com acentos); Vitest; Playwright em 320, 390 e 820 px, com e sem rede.
- **Plataforma**: PWA; Docker Compose.
- **Desempenho**: primeira página em até 2 s com 100 orçamentos (SC-001); filtro offline em até 300 ms (SC-002).
- **Restrições**: decisão exige conexão; sem emoji; nomes e valores fora de log.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: só Administrador, sem recurso de venda. |
| II Celular e tablet, offline | Atende: lista e busca offline; telas verificadas em 320/390/820; decisão exige conexão (registrado). |
| III Identidade e pt-BR | Atende: mensagens em português, R$, datas dd/mm/aaaa, sem emoji. |
| IV Cálculos testados | Não há cálculo novo; matriz de estados tem testes. |
| V Segurança e privacidade | Atende: ADMIN, consulta parametrizada, rotas herdadas bloqueadas, sem dados pessoais em log. |
| VI Especificação antes do código | Atende: decisões em `analise.md`. |

Sem violações.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/015-hu-15-acompanhar-orcamentos/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/acompanhamento.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/src/main/java/br/com/artevidros/business/orcamentos/
├── OrcamentoController (acrescenta GET lista, POST aprovar e recusar; bloqueia rotas herdadas)
├── OrcamentoListagemRepository, OrcamentoResumoDTO, DecisaoService
vidro-api/src/main/resources/db/migration/V15_1__acrescentar_decisao_ao_orcamento.sql
vidro-app/src/app/sistema/orcamentos/page.tsx
vidro-app/src/app/sistema/orcamentos/[ref]/relatorio/page.tsx
vidro-app/src/components/orcamento/ (ListaOrcamentos, StatusPill, ConfirmarDecisao)
vidro-app/src/lib/orcamentos/ (busca.ts, listaLocal.ts, relatorio/abas.ts)
```

**Decisão de estrutura**: a consulta da lista fica em repositório próprio para não misturar leitura filtrada com a gravação do orçamento; a decisão tem serviço dedicado e curto.

## Fases

1. **API (testes primeiro)**: migração, lista com filtro e busca, aprovar e recusar, bloqueio de rotas herdadas.
2. **App**: lista, filtros, busca, confirmação, navegação por status, relatório com abas.
3. **Offline**: lista local, filtro e busca locais, rascunhos pendentes.
4. **Verificação**: larguras, offline, quickstart.

## Riscos

- A busca depende de `clientes.nome_busca` (HU-05) e da mesma função de normalização no app e na API.
- Abas de têmpera, plano de corte e guia dependem das HUs 16 a 18; até lá mostram "Disponível em breve.".
- Dependência das HUs 11, 13 e 14 para estados, envio e assinatura.
