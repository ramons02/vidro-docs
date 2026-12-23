# Plano de implementação: HU-19 Controlar o financeiro por obra

**Branch**: `019-hu-19-financeiro-por-obra` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Lançamentos de receita e despesa por obra (orçamento Aprovado), com parcelas previstas para o saldo a receber. A API calcula, com `BigDecimal`, receitas, despesas, lucro, margem, receita dos últimos 6 meses, lucro por obra e saldo pendente. O app porta a tela Financeiro do protótipo e acrescenta formulários de lançamento e de parcelas.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; sem biblioteca nova.
- **Armazenamento**: PostgreSQL (`lancamentos_financeiros`); leitura de `orcamentos` e `entregas_obra`.
- **Testes**: JUnit 5 para o cálculo (puro), MockMvc e Testcontainers para a API e as agregações SQL; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA.
- **Desempenho**: tela em até 2 s com 2.000 lançamentos (SC-001).
- **Restrições**: `BigDecimal` em todo valor; exige conexão; sem emoji; sem menção a ferramenta geradora.
- **Escala**: dezenas de lançamentos por mês.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem categorias, sem despesas gerais, sem conciliação (YAGNI). |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820; financeiro exige conexão (HU-22 o exclui do offline). |
| III Identidade e pt-BR | Atende: R$ com vírgula, dd/mm/aaaa, sem emoji. |
| IV Cálculos testados | Atende: lucro, margem, saldo e parcelas com testes antes; `BigDecimal`, escala 2 e `HALF_UP` definidos. |
| V Segurança | Atende: Administrador, dados do cliente fora de log. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/019-hu-19-financeiro-por-obra/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/financeiro.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/financeiro/
│   (LancamentoFinanceiroController, FinanceiroController, LancamentoFinanceiroService, FinanceiroResumoService,
│    ResumoFinanceiroCalculator, LancamentoFinanceiroValidation, Mapper, Repository, Models, DTOs, Requests, enums)
├── src/main/resources/db/migration/  (V19_1)
└── src/test/java/br/com/artevidros/financeiro/

vidro-app/
└── src/
    ├── app/sistema/financeiro/page.tsx
    ├── components/financeiro/Financeiro.tsx, GraficoReceita.tsx, LancamentoForm.tsx, ParcelasForm.tsx
    ├── lib/financeiro/api.ts, formato.ts
    └── tests/ e e2e/
```

**Decisão de estrutura**: `ResumoFinanceiroCalculator` recebe valores já somados e calcula lucro, margem, saldo e parcelas, sem banco, para testar primeiro; as somas ficam em consultas SQL do repositório.

## Fases

1. **Base**: migração.
2. **Testes do cálculo e da API** (antes da implementação).
3. **API**: lançamentos (CRUD e parcelas), resumo, obras.
4. **App**: tela, gráfico, formulários.
5. **Verificação**: quickstart, 320/390/820 px, pull request.

## Riscos

- `orcamentos.valor_total` e `status` são suposições das HUs 11 e 13; ajustar nomes na implementação.
- Soma por SQL deve usar `NUMERIC`; conferir no teste de repositório que não há conversão para ponto flutuante.
- O indicador "a receber" da HU-23 reutiliza `saldoPendente`; expor a mesma consulta ao módulo Início.
