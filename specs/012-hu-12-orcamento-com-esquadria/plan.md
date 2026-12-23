# Plano de implementação: HU-12 Montar orçamento com esquadria de alumínio

**Branch**: `012-hu-12-orcamento-com-esquadria` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Item de esquadria no orçamento: tipologia, linha e cor, lista de corte com marco em meia esquadria e folhas em corte reto, metros de perfil e valor (vidro mais perfil). É regra crítica: classes puras `BigDecimal` na API e espelho no app, parametrizadas por linha e tipologia, escritas a partir de vetores de teste compartilhados. A lista de corte é gravada com o item e alimenta a HU-17.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: Spring Boot, JDBC, Flyway, PostgreSQL; Next.js, `decimal.js`.
- **Armazenamento**: PostgreSQL (`cores_aluminio`, `orcamento_itens_esquadria`, `orcamento_item_cortes`); cache local de linhas, tipologias e cores (HU-22).
- **Testes**: JUnit 5 (cálculo puro), MockMvc, Testcontainers; Vitest; Playwright em 320, 390 e 820 px, com e sem rede.
- **Plataforma**: PWA; Docker Compose.
- **Desempenho**: atualização em até 200 ms (SC-002).
- **Restrições**: decimal exato; nada fixo no código; sem emoji.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem multiempresa, sem novo perfil. |
| II Celular e tablet, offline | Atende: cálculo local, tabela de corte legível em 320 px. |
| III Identidade e pt-BR | Atende: cm, m, R$, ângulos com grau, sem emoji. |
| IV Cálculos testados | Atende: testes primeiro, parametrizado por linha e tipologia, arredondamento em D1. |
| V Segurança | Atende: ADMIN, sem log de medidas ou dados pessoais. |
| VI Especificação antes do código | Atende: decisões em `analise.md`. |

Sem violações.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/012-hu-12-orcamento-com-esquadria/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/esquadrias.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/src/main/java/br/com/artevidros/business/
├── cores/ (CorAluminioModel, DTO, Repository, Service, Controller)
└── orcamentos/
    ├── esquadria/ (ItemEsquadriaModel, CorteModel, EsquadriaRepository, EsquadriaService, EsquadriaValidation)
    └── calculo/ (ParametrosEsquadria, CalculoEsquadria)
vidro-api/src/main/resources/db/migration/ (V12_1, V12_2, V12_3)
vidro-api/src/test/resources/calculo/vetores-esquadria.json
vidro-app/src/components/orcamento/ (ItemEsquadria, TabelaCorte)
vidro-app/src/lib/orcamentos/ (calculoEsquadria.ts, parametros.ts)
vidro-app/src/tests/fixtures/vetores-esquadria.json (cópia idêntica)
```

**Decisão de estrutura**: o cálculo recebe um objeto de parâmetros (já resolvido por linha e tipologia) e não conhece o banco, o que o deixa testável e parametrizado.

## Fases

1. **Cálculo (testes primeiro)**: vetores V1 a V8, `CalculoEsquadria` na API e no app.
2. **API**: migrações, cores, serviço de esquadria integrado ao `OrcamentoService`.
3. **App**: item de esquadria, tabela de corte, troca de linha, offline.
4. **Verificação**: larguras, offline, quickstart.

## Riscos

- Campos de linhas e tipologias vêm das HUs 07 a 09 (assumidos).
- Divergência de arredondamento entre app e API: vetores compartilhados e recálculo no servidor.
- Valores reais das linhas dependem dos donos; o sistema funciona com qualquer valor cadastrado.
