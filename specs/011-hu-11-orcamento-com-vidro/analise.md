# Análise: HU-11 Montar orçamento com itens de vidro

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/orcamentos.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC definidos na spec e confere a presença de cada identificador em `tasks.md`; leitura cruzada de nomes de tabelas, campos e rotas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O vetor de teste "0,1 x 0,1 cm" dava área 0,000001 m², que na escala de 4 casas vira 0,0000 e não 0,0001; o valor esperado 0,04 estava errado | Alta | Vetor trocado por 15,5 x 15,5 cm (área 0,024025 vira 0,0240, valor 9,12) em `research.md` |
| 1.2 | A instalação de exemplo 43,469 não exercitava o HALF_UP; um arredondamento bancário passaria no teste | Alta | Incluído o caso 10,30 a 15% = 1,545, que vira 1,55 em HALF_UP (bancário daria 1,54), exigido em T002 |
| 1.3 | O exemplo do contrato (866,40 mais 15%) foi recalculado: instalação 129,96 e total 996,36, coerentes com `research.md` | Baixa | Sem correção, conferido |
| 1.4 | O script confirmou os 16 FR, 6 CA e 5 SC presentes em `tasks.md` | Informativo | Nenhuma faltando |
| 1.5 | `valor_item` do item de esquadria não tinha dono definido | Média | Registrado em `data-model.md`: a HU-12 grava o perfil em tabela própria e soma em `valor_item` |
| 1.6 | A tarefa de congelar (T024) existe, mas quem a chama é a HU-13; sem esse vínculo o congelamento ficaria sem uso | Média | `OrcamentoService.congelar` exposto e testado em T017; a HU-13 o chama no envio |

Depois das correções: todo FR, CA e SC aparece em `tasks.md`.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Rascunho novo offline não tem número, o que pode confundir o usuário | II | FR-009 e T040: "Sem número" e "Aguardando sincronização" |
| 2.2 | Sincronização repetida duplicaria orçamentos | II | `id_local` único e POST idempotente (D6, T014) |
| 2.3 | Cálculo duplicado em app e API pode divergir | IV | Arquivo único de vetores, teste de igualdade dos arquivos (T007) e recálculo no servidor (FR-016) |
| 2.4 | Dinheiro em `double` por descuido | IV | T005 varre as classes de cálculo; colunas `NUMERIC` |
| 2.5 | Rotas novas poderiam ficar sem `@PreAuthorize` | V | `OrcamentoController` anotado e coberto por `ControllersProtegidosTest` (T019) |
| 2.6 | Nome do cliente e valores em log violam a LGPD | V | FR-014 e teste de log em T019 |
| 2.7 | FK de `orcamentos` para `clientes` e `materiais` só aponta para HUs de número menor (05 e 06) | Convenção | Conferido; nenhuma FK para tabela de HU maior |
| 2.10 | Rotas herdadas do `GenericController` (inativar e excluir) deixariam tirar um orçamento da lista sem passar pelo status | V e arquitetura | T026 passa a bloquear essas rotas; o teste dedicado está na HU-15 (T009) |
| 2.8 | Exclusão lógica: itens removidos viram `ativo = false`; orçamento não tem exclusão nesta HU | Arquitetura | D8 e fora do escopo na spec |
| 2.9 | Mensagens, R$, cm, m², sem emoji e sem referência a ferramentas externas | III | Varredura Python nos arquivos desta pasta |

Coerência com HUs vizinhas: HU-12 usa `orcamento_itens` e `OrcamentoService`; HU-13 usa `congelado_em` e `validade_dias`; HU-15 lista por `status`.

## Rodada 3: consolidação

- Nomes de tabelas, campos, rotas, mensagens e valores (15%, 15 dias, 4 casas, 2 casas HALF_UP, 1 a 999) iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas: testes de cálculo, depois classe pura, depois API, depois app; sem tarefa sem arquivo de destino e sem requisito sem tarefa.
- Conferência com as specs paralelas já escritas: `clientes` (005) e `materiais` (006) têm `id BIGINT`, `materiais.categoria = VIDRO` com `unidade = M2` e `preco NUMERIC(12,2)`; a HU-22 já usa `idLocal`, `versao` e `OrcamentoLocal` como definidos aqui. Dependência restante: módulo de fila offline da HU-22.

## Decisões tomadas (recomendação adotada)

1. **Percentual de instalação**: padrão 15%, parâmetro de configuração da API, alterável em cada orçamento de 0 a 100 (duas casas), gravado no orçamento.
2. **Validade**: padrão 15 dias, alterável por orçamento de 1 a 90, contada a partir do envio (a data final é calculada na HU-13).
3. **Numeração**: sequência do PostgreSQL atribuída pelo servidor, formato #0001; rascunho offline fica "Sem número" até sincronizar; lacunas aceitas.
4. **Arredondamento**: área com 4 casas e dinheiro com 2 casas, ambos HALF_UP, arredondando por item e na instalação; total é a soma dos valores arredondados.
5. **Congelamento de preço**: rascunho recalcula ao salvar; ao enviar, o orçamento é congelado e somente leitura (também resolve o "a confirmar" da HU-06).
6. **Conflito de edição**: controle por versão e a última alteração vale, com aviso (alinhado à sugestão da HU-22).

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

Reconciliação com as HUs 05, 06, 08, 09, 10 e 22: a HU-11 estende o módulo de cálculo e os vetores da HU-10 em vez de recriá-los (T001 a T003, T006 a T009); passa a implementar os verificadores de vínculo e o histórico do cliente (T046, T047); lê os parâmetros de entrada vindos da calculadora e da biblioteca de tipologias e aceita `clienteIdLocal` (T048).
