# Análise: HU-31

Três rodadas em 2026-12-23, conferidas contra o código da `dev` e as specs 015, 019, 023 e 030.

## Rodada 1: coerência

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 9 FR, 7 CA e 2 SC presentes em `tasks.md` | Informativo | Nenhuma |
| 1.2 | A HU dependia da HU-19 sem definir o que conta como faturamento | Alta | Critério por data de conclusão (D1); dependências ajustadas |
| 1.3 | Obra aprovada sem data de conclusão sumiria do total sem aviso | Alta | FR-002 e novo critério na HU |

## Rodada 2: constituição, offline e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Percentual arredondado poderia disparar o aviso antes (79,96% vira 80,0%) | IV | FR-004 compara valores exatos |
| 2.2 | A tela Início (HU-23) ainda não existe | Arquitetura | D4 |
| 2.3 | Migrações indicativas | Arquitetura | Nota no modelo de dados |
| 2.4 | Varredura de emoji e de menção a ferramenta | III | Nenhuma ocorrência |

## Rodada 3: consolidação

Rotas, campos e mensagens coerentes. A carga inicial dos limites é dado editável, não regra no código.

## Decisões tomadas (recomendação adotada)

1. Faturamento pela data de conclusão, não pelo recebimento.
2. Obras sem data aparecem à parte.
3. Vendas externas em tabela própria.
4. Avisos em 80% e 100%.

## Lacunas em aberto

1. A contadora conta o faturamento por conclusão, recebimento ou emissão da nota?
2. Qual é o limite proporcional se o MEI abriu no meio do ano (informar o valor à mão no limite do ano).
3. A vigência dos novos limites depende de condição orçamentária citada por uma fonte.
