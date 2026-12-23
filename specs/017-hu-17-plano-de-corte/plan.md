# Plano de implementação: HU-17 Gerar o plano de corte

**Branch**: `017-hu-17-plano-de-corte` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Plano de corte calculado na API: parte da lista de corte da HU-12, agrupa por perfil e cor, encaixa as peças em barras de 6 m pelo método first-fit decrescente com perda de serra parametrizada e devolve barras com uso e sobra. O app mostra a aba "Plano de corte" no relatório do orçamento Aprovado e envia o plano em PDF.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 e Apache PDFBox 3 (a mesma da HU-13).
- **Armazenamento**: PostgreSQL (`parametros_producao`, `envios_plano_corte`); plano e PDF não são guardados.
- **Testes**: JUnit 5 para o encaixe (puro, sem banco), MockMvc e Testcontainers; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA.
- **Desempenho**: aba em até 2 s com 20 itens (SC-001).
- **Restrições**: `BigDecimal` sempre; testes antes; envio exige conexão; sem emoji.
- **Escala**: centenas de peças no máximo por orçamento.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem estoque de sobras nem otimização entre obras (YAGNI). |
| II Celular e tablet, offline | Atende: aba verificada em 320/390/820; produção exige conexão (D8). |
| III Identidade e pt-BR | Atende: cm com vírgula, ângulo com grau, sem emoji. |
| IV Cálculos testados | Atende: encaixe e perda de serra com testes antes; barra e serra parametrizadas; `BigDecimal` e `HALF_UP`. |
| V Segurança | Atende: rotas de Administrador; sem dados do cliente em log. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/017-hu-17-plano-de-corte/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/plano-corte.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/planocorte/
│   (PlanoCorteController, PlanoCorteService, EncaixeBarrasService, PlanoCortePdf,
│    ParametrosProducaoController, ParametrosProducaoService, repositórios, Models, DTOs, Requests)
├── src/main/resources/db/migration/  (V17_1, V17_2)
└── src/test/java/br/com/artevidros/planocorte/

vidro-app/
└── src/
    ├── components/relatorio/PlanoCorte.tsx, BarraCorte.tsx, ParametrosCorte.tsx
    ├── lib/planoCorte/api.ts
    ├── lib/orcamentos/relatorio/abas.ts   (registro da aba)
    └── tests/ e e2e/
```

**Decisão de estrutura**: `EncaixeBarrasService` é uma função pura (peças e parâmetros entram, barras saem), o que permite testar primeiro e reutilizar no PDF.

## Fases

1. **Base**: migrações e parâmetros de produção.
2. **Testes do encaixe e da API** (antes da implementação).
3. **API**: encaixe, serviço, PDF, controladores.
4. **App**: aba, barras, parâmetros, envio.
5. **Verificação**: quickstart, 320/390/820 px, pull request.

## Riscos

- A lista de corte é lida de `orcamento_item_cortes` (HU-12); se o formato mudar na implementação, só o adaptador de entrada muda (T019).
- Perda de serra real depende da serralheria; é parâmetro.
- Compartilhamento de arquivo varia por aparelho; contingência é baixar o PDF.
