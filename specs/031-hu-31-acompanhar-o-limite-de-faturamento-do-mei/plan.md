# Plano de implementação: HU-31

**Branch**: `031-hu-31-acompanhar-o-limite-de-faturamento-do-mei` | **Spec**: [spec.md](./spec.md)

## Resumo

Módulo `business/faturamento` com duas tabelas e uma consulta sobre orçamentos; no app, um cartão na tela Início e a página de faturamento. Sem dependências novas.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I | Atende: necessidade real, sem projeção ou imposto |
| II | Atende: 320, 390 e 820 px; último valor visível sem rede |
| III | Atende |
| IV | Atende: soma, percentual e limiares testados antes, `BigDecimal` |
| V | Atende: sem dado pessoal na resposta |
| VI | Atende |

## Fases

1. Cálculo. 2. Tabelas e rotas. 3. App. 4. Verificação.

## Riscos

- Critério de faturamento diferente do da contadora (D1).
- Recebimento não lançado no financeiro: fica fora do total; a venda por fora cobre o que não passa pelo sistema.
