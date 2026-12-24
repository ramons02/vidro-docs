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

1. Faturamento pelo recebimento (decisão do Ramon, 24/12/2026), substituindo a data de conclusão. O aviso de obras sem data deixou de existir.
2. Vendas externas em tabela própria.
3. Avisos em 80% e 100%.
4. Limite proporcional no ano de abertura: parametrizado pela data de abertura do MEI informada pelo administrador (meses até dezembro, mês da abertura inteiro).
5. Vigência dos novos limites: parametrizada, com data de vigência opcional por limite.

## Lacunas decididas

1. Momento que conta como faturamento: recebimento. Recibos não são somados, para não duplicar.
2. Limite proporcional na abertura: parametrizado (FR-011).
3. Vigência dos novos limites: parametrizada (FR-010).

Restam a confirmar com a contadora apenas os valores dos limites e a condição orçamentária da LC 238/2026, ambos editáveis.
