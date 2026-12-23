# Plano de implementação: HU-11 Montar orçamento com itens de vidro

**Branch**: `011-hu-11-orcamento-com-vidro` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Orçamento em Rascunho com itens de vidro, resumo com instalação percentual, validade, numeração sequencial e salvamento local com sincronização idempotente. O cálculo é regra crítica: classes puras com `BigDecimal` (API) e `decimal.js` (app), escritas a partir de testes e de um arquivo de vetores compartilhado. A API recalcula tudo ao gravar; o app mostra a prévia na hora, inclusive offline.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: Spring Boot, JDBC, Flyway, PostgreSQL; Next.js App Router, `decimal.js`, IndexedDB (módulo offline da HU-22).
- **Armazenamento**: PostgreSQL (`orcamentos`, `orcamento_itens`, sequência); IndexedDB no aparelho para rascunhos.
- **Testes**: JUnit 5 (cálculo puro, sem Spring), MockMvc, Testcontainers PostgreSQL; Vitest e Testing Library; Playwright (320, 390, 820 px, e offline).
- **Plataforma**: PWA em celular e tablet; Docker Compose no servidor.
- **Desempenho**: resumo em até 200 ms (SC-001); poucos usuários.
- **Restrições**: decimal exato; HTTPS; offline; sem emoji.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador, sem multiempresa. |
| II Celular e tablet, offline | Atende: rascunho local com sincronização; telas verificadas em 320/390/820. |
| III Identidade e pt-BR | Atende: R$, cm, m², dd/mm/aaaa, sem emoji. |
| IV Cálculos testados | Atende: testes primeiro, `BigDecimal`, arredondamento definido (D1), vetores compartilhados. |
| V Segurança e privacidade | Atende: ADMIN, sem dados pessoais em log. |
| VI Especificação antes do código | Atende: decisões em `analise.md`. |

Sem violações; tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/011-hu-11-orcamento-com-vidro/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/orcamentos.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/src/main/java/br/com/artevidros/business/orcamentos/
├── OrcamentoModel, OrcamentoItemModel, OrcamentoDTO, OrcamentoRequest, OrcamentoMapper
├── OrcamentoRepository, OrcamentoService, OrcamentoValidation, OrcamentoController
└── calculo/ (Arredondamento, CalculoVidro, CalculoOrcamento)
vidro-api/src/main/resources/db/migration/ (V11_1, V11_2)
vidro-api/src/test/resources/calculo/vetores-calculo.json
vidro-app/src/app/sistema/orcamentos/ (novo, [ref])
vidro-app/src/components/orcamento/ (ItemVidro, ResumoOrcamento, DesenhoPeca)
vidro-app/src/lib/orcamentos/ (calculo.ts, api.ts, local.ts)
vidro-app/src/tests/fixtures/vetores-calculo.json (cópia idêntica)
```

**Decisão de estrutura**: o cálculo fica em classes puras para ser testado sem banco e espelhado no app; serviço e repositório só orquestram.

## Fases

1. **Cálculo (testes primeiro)**: vetores, `Arredondamento`, `CalculoVidro`, `CalculoOrcamento` na API e no app.
2. **API**: migrações, módulo orçamentos, idempotência, versão, parâmetros.
3. **App**: tela do orçamento, itens, resumo, desenho, rascunho local.
4. **Verificação**: offline, larguras 320/390/820, quickstart.

## Riscos

- Tabelas de clientes e materiais dependem das HUs 05 e 06 (nomes assumidos).
- Divergência entre cálculo do app e da API: mitigada pelo arquivo de vetores e pelo recálculo no servidor.
- Fila de sincronização depende da HU-22; aqui só o contrato e o formato local.
