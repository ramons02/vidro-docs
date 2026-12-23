# Análise: HU-19 Controlar o financeiro por obra

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/financeiro.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23, depois de conferir as specs já escritas das HUs vizinhas (HU-11, HU-15, HU-18 e HU-23).

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e procura cada identificador em `tasks.md`; recálculo manual dos números de exemplo (margem 16.550 / 38.450 = 43,04%, parcelas 3.150,00 e 1.850,01).

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O exemplo do contrato usava o mês de dezembro como período, mas o gráfico mostrava só 9.000,00 em dezembro contra receitas de 38.450,00 no período | Média | Período do exemplo trocado para o ano atual; nota de que as listas estão abreviadas |
| 1.2 | O cenário 1 dizia "lançamentos no mês", incoerente com o período do quickstart (ano) | Baixa | Texto trocado para "no período" |
| 1.3 | Quickstart, passo 11: texto confuso sobre parcela vencida | Baixa | Reescrito: criar previsão com vencimento anterior a hoje e ver "vencida" |
| 1.4 | O indicador "a receber" da HU-23 depende desta HU e não havia tarefa | Média | Criada T029 (expor o saldo pendente) |
| 1.5 | Nenhum teste cobria as restrições `CHECK` de previsto e realizado | Média | Criada T019 |
| 1.6 | A HU-23 (pesquisa D2) espera `FinanceiroResumoService.totalAReceber()`; a primeira versão chamava o serviço de `FinanceiroService` e não definia o método | Média | Serviço renomeado e T029 define `totalAReceber()`; T009 testa que ele fecha com a lista |
| 1.7 | `orcamentos.numero` é inteiro na HU-11 e o contrato exibe "#0144" | Baixa | Premissa da spec registra o formato; o DTO formata |
| 1.8 | O arredondamento da entrada (925,005 para 925,01) precisava de caso de teste | Média | T010 inclui 1.850,01 |

Depois das correções: todos os 13 FR, os 6 CA e os 5 SC têm ao menos uma tarefa (script rodado, sem faltas).

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Valor monetário em `double` por engano em soma ou JSON | IV | `NUMERIC(14,2)`, `BigDecimal`, texto decimal no JSON, teste T017 e T019 |
| 2.2 | Valor com 3 casas poderia ser arredondado em silêncio | IV | Recusa com mensagem (FR-004, T012) |
| 2.3 | Margem com receita zero daria divisão por zero | IV | Margem nula exibida "-" (FR-002, T004) |
| 2.4 | A soma por obra poderia divergir do total | IV | SC-004 e teste T008 |
| 2.5 | Uso offline: edição offline do financeiro é exclusão da HU-22 | II | FR-011 e T032: exige conexão e mantém o digitado |
| 2.6 | `GET /api/lancamentos` herdado do `GenericController` sem proteção | V | `@PreAuthorize` na classe, `PerfilHerdadoConfig` e teste T018 |
| 2.7 | Dados do cliente em log | V | FR-012 e T018 |
| 2.8 | FK para tabela de HU maior | Arquitetura | Só `orcamentos` e `usuarios`; `entregas_obra` (HU-18, menor) lida por consulta |
| 2.9 | Obra como tabela própria seria cópia de dados do orçamento | I | D1: obra é o orçamento Aprovado, sem tabela |
| 2.10 | Data futura em lançamento realizado distorceria o lucro | IV | Regra e mensagem em FR-004 e T012 |
| 2.11 | Emoji e menção a ferramenta geradora | III e Fluxo | Varredura final: nenhuma ocorrência |
| 2.12 | Coerência com HU-18 (obra concluída) e HU-23 (indicadores) | Vizinhas | FR-010 e T029; registrado em Suposições |

Conformidade: sem violação de princípio.

## Rodada 3: consolidação

- Documentos coerentes: tabela `lancamentos_financeiros`, rotas `/api/financeiro` e `/api/lancamentos`, mensagens, limites e valores do caso de referência iguais em todos os arquivos.
- Ordem das tarefas: migração, testes do cálculo, validação, serviços, controladores, app.
- Sem requisito sem tarefa e sem tarefa sem arquivo de destino.
- Nenhuma decisão de negócio pendente.

## Suposições sobre HUs vizinhas

- Conferido na HU-11: `orcamentos` tem `numero` (inteiro), `cliente_id`, `descricao`, `status` (`APROVADO`) e `valor_total` `NUMERIC(14,2)`; na HU-15, Aprovado é final.
- Conferido na HU-18: `entregas_obra` (uma por orçamento) define a obra "Concluída".
- Conferido na HU-22: o financeiro é fora do uso offline e fora do cache do service worker (FR-012 e FR-017 dela), coerente com FR-011 desta HU.
- O `GenericController` e o `GenericService` do `core/` oferecem criar, editar, listar, buscar por id e exclusão lógica; se a exclusão for só por `toggle-status`, o `DELETE` do contrato chama o mesmo serviço.
- Conferido na HU-23: ela chama `FinanceiroResumoService.totalAReceber()` para "a receber" e calcula sozinha "aprovado no mês" e "obras em andamento" sobre `orcamentos` e `entregas_obra`.

## Decisões tomadas (recomendação adotada)

1. **Forma de parcelamento**: padrão entrada de 50% e restante na entrega, por ação "Gerar parcelas" com percentual de 1 a 99 e vencimentos informados; parcelas são receitas previstas editáveis; qualquer outra forma se faz editando.
2. **Obra**: é o orçamento Aprovado, sem tabela própria; lançamento sempre ligado a uma obra.
3. **Resultado**: só lançamentos realizados entram em receitas, despesas, lucro e margem; previsto só alimenta o saldo e o vencimento.
4. **Período**: atalhos Este mês (padrão), Mês anterior, Últimos 90 dias e Ano atual; gráfico sempre com 6 meses.
5. **Arredondamento**: 2 casas `HALF_UP` em dinheiro, 1 casa na margem; entrada com mais de 2 casas é recusada.
6. **Data**: lançamento realizado não pode ser futuro.
7. **Obra concluída**: continua aceitando lançamentos até zerar o saldo.
8. **Offline**: o financeiro exige conexão.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

Implementa os contratos de vínculo exigidos pelas HU-05 e HU-06 (cliente e histórico), registrados nas tarefas T046 e T047.
