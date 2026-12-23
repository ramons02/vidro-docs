# Análise: HU-12 Montar orçamento com esquadria de alumínio

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/esquadrias.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC definidos na spec e confere a presença de cada identificador em `tasks.md`; recálculo manual dos vetores de teste; leitura cruzada de nomes de tabelas, campos e rotas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | A linha V8 dos vetores (troca para Linha 32 Pesada) estava incompleta e sem o resultado final | Alta | Recalculado: marco 640 cm, travessas 8 x 54,0 = 432, montantes 8 x 115,0 = 920, total 19,92 m, perfil R$ 1.274,88, item R$ 2.186,88; registrado em `research.md` e coberto por T005 |
| 1.2 | O quickstart usava Gold 30 na troca de linha sem conferir os números | Média | Conferência incluída no quickstart: travessa 200 / 4 + 3,5 = 53,5 e montante 120 - 4,5 = 115,5 |
| 1.3 | A precedência entre valores da linha e da tipologia (HU-09 permite editar na tipologia; HU-12 CA-6 manda usar os da nova linha) não estava escrita | Alta | FR-007 e D3 definem a regra; testes em T005 e T015 |
| 1.4 | O script confirmou os 16 FR, 6 CA e 5 SC presentes em `tasks.md` | Informativo | Nenhuma faltando |
| 1.5 | O valor do item gravado em `orcamento_itens.valor_item` (HU-11) precisa somar o perfil | Média | Regra em `data-model.md` e T025 integra ao `OrcamentoService` |
| 1.8 | Os nomes das colunas de `tipologias` na primeira versão (`num_folhas`, `marco_meia_esquadria`) divergiam da spec 008 (`folhas`, `meia_esquadria`), e a biblioteca de alumínio traz trespasse e desconto nulos | Alta | Nomes e precedência corrigidos em `data-model.md`, `research.md` D3, FR-007 e no contrato |
| 1.6 | Quantidade da lista de corte: por unidade ou total? | Média | D6: total (por unidade x quantidade do item), igual ao protótipo e útil para a HU-17 |

Depois das correções: todo FR, CA e SC aparece em `tasks.md`.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Trespasse, desconto e preço poderiam virar constantes do protótipo | IV | FR-008, SC-005 e T007 (varredura) proíbem valores fixos |
| 2.2 | Dinheiro e medidas em `double` | IV | `BigDecimal` exigido em FR-009 e T007; colunas `NUMERIC` |
| 2.3 | Esquadria offline exige linhas, tipologias e cores no aparelho | II | FR-014, D7 e T032 |
| 2.4 | Tabela de corte com 4 colunas em 320 px | II | T034 e T031 exigem leitura sem rolagem horizontal |
| 2.5 | Preço de linha mudou depois do envio | V e HU-07 CA-4 | Snapshot (D4) e T014 |
| 2.6 | FKs só para tabelas de HU de número menor: `linhas_aluminio` (07), `tipologias` (08/09), `orcamento_itens` (11) e `cores_aluminio` (12) | Convenção | Conferido |
| 2.7 | Novo controlador `CorAluminioController` precisa de `@PreAuthorize` e entrada no teste de controladores protegidos | V | T016 e T021 |
| 2.8 | Texto e unidades: cm, m, R$, ângulos com o símbolo de grau; sem emoji e sem referência a ferramentas externas | III | Varredura Python nesta pasta |

Coerência com HUs vizinhas: HU-11 (itens e `OrcamentoService`), HU-17 (consome `orcamento_item_cortes`), HU-16 (vidro por folha fica fora), HU-07 a HU-09 (campos assumidos abaixo).

## Rodada 3: consolidação

- Fórmulas, mensagens, nomes de tabelas, rotas e vetores V1 a V8 iguais em spec, pesquisa, contrato, quickstart e tarefas.
- Ordem das tarefas: vetores, testes, classe pura, API, app; nenhuma tarefa sem destino e nenhum requisito sem tarefa.
- Conferência com as specs paralelas já escritas: `linhas_aluminio` (007) e `tipologias` (008) usam os nomes de coluna deste documento, com duas correções feitas aqui: a tipologia chama `folhas` e `meia_esquadria` (não `num_folhas` nem `marco_meia_esquadria`), e `GET /api/tipologias` não tem parâmetro (o filtro de alumínio é no app). Também ajustamos a precedência: na biblioteca de alumínio `trespasse_cm` e `desconto_altura_cm` são nulos e valem os da linha. Rotas usadas: `GET /api/linhas-aluminio`, `GET /api/tipologias` e `GET /api/materiais?categoria=VIDRO`.

## Decisões tomadas (recomendação adotada)

1. **Precedência de parâmetros**: trespasse e desconto da tipologia valem só com a linha da própria tipologia; com outra linha valem os da linha (CA-6).
2. **Arredondamento**: peças a 1 casa HALF_UP, metros a 3 casas (exibidos com 2), dinheiro a 2 casas HALF_UP.
3. **Vidro da esquadria**: cobrado pela área do vão, como no protótipo.
4. **Cores**: tabela `cores_aluminio` com 4 cores iniciais, sem preço por cor e sem tela de cadastro.
5. **Quantidade na lista de corte**: total (por unidade x quantidade do item).
6. **Congelamento**: lista de corte e parâmetros gravados com o item e imutáveis depois do envio.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

Reuso: a lista de peças no app vem de `listaDeCorte` (HU-09); os parâmetros da linha são copiados para `item_esquadria` (precoMetro, trespasse, desconto), o que cumpre o requisito da HU-07 de congelar a linha por item.
