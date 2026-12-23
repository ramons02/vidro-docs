# Análise: HU-08 Consultar a biblioteca de tipologias

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/tipologias.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere a presença de cada um em `tasks.md`, e que confere se todo cenário (C1 a C4) tem tarefa; mais conferência manual de nomes entre os documentos.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 14 FR, 5 CA e 5 SC, todos citados em `tasks.md`; os 4 cenários têm tarefas | Informativa | Nenhuma necessária |
| 1.2 | Primeira redação do `data-model.md` trazia o nome de uma restrição com acento (`ck_tipologias_alumínio_campos`), inválido como identificador SQL sem aspas, e uma observação solta sobre isso | Média | Nome corrigido para `ck_tipologias_aluminio_campos` e a observação removida |
| 1.3 | Restrição `ck_tipologias_propria_aluminio`: toda própria de alumínio exige linha e trespasse, mas a biblioteca de alumínio tem esses campos nulos | Média | A restrição só vale para `propria = true`; a carga de amostra (`V8_2`) usa `propria = false`; T004 testa as duas situações |
| 1.4 | FR-004 (endereço de "Usar") depende de HU-11 e HU-12, que ainda não leem `?tipologia=<id>` | Alta | Registrado como requisito cruzado (plano, Riscos; tasks, Dependências); T018 testa o lado desta HU; as HU-11 e HU-12 devem consumir o parâmetro |
| 1.5 | CA-3 (linhas no filtro Alumínio) precisa de linhas da HU-07 e não tinha estado para "sem linhas" | Baixa | FR-003 e T016 cobrem o estado vazio com atalho "Configurar linhas" |
| 1.6 | Ao ler a spec 009: a HU-09 passa a aceitar `DELETE` em tipologias próprias, o que contradiria o teste T007 desta HU se ele fosse mantido para sempre | Média | T007 e o contrato passam a registrar que a HU-09 atualiza o caso de `DELETE` (tarefa T010 da spec 009); a biblioteca segue sem exclusão (422) |

Depois das correções: sem requisito sem tarefa e sem tarefa sem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A HU-22 já define o banco `vidro-offline` com os armazéns `tipologias` e `linhas`; esta HU criaria um cache paralelo | II e coerência | T022 e research D7 passam a ser um adaptador sobre esses armazéns |
| 2.2 | O contrato de sincronização da HU-22 lista `tipologias` só com `id`, `nome` e `folhas`, insuficiente para a biblioteca offline (categoria, modelo, própria, linha, valores) | II | Requisito para a HU-22 registrado em research D7 e no plano (Riscos); as tarefas desta HU não dependem dele para a leitura online |
| 2.3 | Regra de valores: a HU-12 define que trespasse e desconto da tipologia só valem com a linha da própria tipologia | Coerência | FR-014 e research D2 alinhados a essa regra |
| 2.4 | Decimais em JSON | IV | String com ponto, igual às HU-07, HU-11 e HU-22 (contrato) |
| 2.5 | Rotas herdadas do controlador genérico permitiriam `PUT` e `DELETE` na biblioteca | V e arquitetura | T007 e T012: apenas `GET`; 405 nas demais; `PerfilHerdadoConfig` cobre as herdadas |
| 2.6 | Migração com FK só para tabela de HU de número menor | Convenção | `V8_1` referencia `linhas_aluminio` (HU-07) |
| 2.7 | Filtros no servidor quebrariam o uso offline | II | Filtros no aparelho (D3, FR-002, SC-002) |
| 2.8 | Tela em 320, 390 e 820 px com chips de filtro que poderiam rolar na horizontal | II | FR-012: chips quebram linha; T031 confere as larguras |
| 2.9 | Texto: emoji, travessões e hifens duplos | III e Fluxo | Varredura por script nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: tabela `tipologias`, categorias `VIDRO_TEMPERADO`, `VIDRO_COMUM`, `ALUMINIO`, modelos `JANELA`, `PORTA`, `BOX`, `VIDRO_FIXO`, rota `/api/tipologias`, endereço `/sistema/orcamentos/novo?tipologia=<id>`.
- A tabela `tipologias` é completa nesta HU; a HU-09 só acrescenta o cadastro, a exclusão lógica e o índice de nome único (`V9_1`).
- Ordem das tarefas: migrações e módulo, testes de leitura, implementação, app com testes antes, acabamento.
- Suposições sobre outras HU: HU-01 (core, segurança, app), HU-07 (`GET /api/linhas-aluminio?somenteAtivas=true`), HU-22 (armazéns offline e base completa de tipologias), HU-11 e HU-12 (consumo do parâmetro `tipologia`).

## Decisões tomadas (recomendação adotada)

1. **Amostra inicial**: 12 tipologias (lista em `data-model.md`); a meta de 50 ou mais esquadrias é crescimento de conteúdo por novas migrações de dados, sem mudar o código.
2. **Tabela completa nesta HU**: `tipologias` já traz linha, trespasse, desconto e meia esquadria, usados pelas próprias (HU-09).
3. **Alumínio da biblioteca**: campos de linha e descontos nulos; valem os da linha escolhida no orçamento. Alumínio próprio guarda os seus (precedência definida na HU-12).
4. **Filtros no aparelho**: a API devolve a lista completa de ativas e o app filtra.
5. **Desenho em SVG** gerado de modelo e número de folhas, sem imagens armazenadas.
6. **"Usar"**: abre `/sistema/orcamentos/novo?tipologia=<id>`; vidro leva ao orçamento de vidro, alumínio ao de esquadria; offline, o rascunho é local.
7. **Somente leitura**: nenhuma escrita na biblioteca; `PUT` e `DELETE` respondem 405.
8. **Sem busca por texto** na biblioteca (YAGNI; a HU não pede).

## Lacunas em aberto

Nenhuma. As medidas e os nomes das demais esquadrias (até a meta de 50) serão informados pelos donos e entram como novas cargas de dados.

## Alinhamento entre HUs (2026-12-23)

A HU-09 libera `DELETE` para as tipologias próprias e atualiza o teste `TipologiaSomenteLeituraTest` (HU-09, T010); `PUT` segue 405.
