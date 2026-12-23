# Análise: HU-30

Três rodadas entre spec, plano, modelo, contrato, pesquisa, guia e tarefas, em 2026-12-23, conferidas contra o código da `dev` de `vidro-api` e `vidro-app`.

## Rodada 1: coerência

Método: script que confere cada FR, CA e SC da spec nas tarefas, mais leitura cruzada com o código.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | 14 FR, 10 CA e 4 SC presentes em `tasks.md` | Informativo | Nenhuma |
| 1.2 | A HU permitia mudar o desconto em orçamento Enviado, mas a API congela o orçamento no envio e o PDF fica guardado | Alta | HU corrigida (critérios 6 e 8) e FR-009 |
| 1.3 | A data de conclusão não cabe no salvamento do orçamento, que só aceita Rascunho | Alta | Rota própria no contrato e T017 |
| 1.4 | O cadastro de cliente tem só `endereco` e `cidade` | Média | `endereco` vira logradouro (D1) |

## Rodada 2: constituição, offline e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A cópia local de clientes (`clientes/cache.ts`) guarda a lista inteira da API | V | Lista devolve só o tipo do documento (FR-004) |
| 2.2 | Cálculo do total existe na API e no app | IV e II | Mesmos vetores nos dois lados (T003) |
| 2.3 | Migrações V30 aplicadas antes das de número menor fariam o Flyway recusar a subida | Arquitetura | D7 e nota no modelo de dados |
| 2.4 | Validação só numérica recusaria CNPJ novo | IV | FR-002 e vetor alfanumérico |
| 2.5 | Varredura de emoji e de menção a ferramenta | III e Fluxo | Nenhuma ocorrência |

## Rodada 3: consolidação

Campos, rotas, mensagens e faixas iguais em todas as peças; ordem das tarefas com testes primeiro.

## Decisões tomadas (recomendação adotada)

1. Desconto e forma de pagamento só em Rascunho; para mudar depois do envio, fazer novo orçamento.
2. Campos novos do cliente são opcionais; só o resumo fiscal (HU-29) os exige.
3. Documento duplicado é aceito.
4. Data de conclusão entre a aprovação e hoje.
5. Dados da vidraçaria no banco, editáveis na tela.

## Lacunas em aberto

Nenhuma.
