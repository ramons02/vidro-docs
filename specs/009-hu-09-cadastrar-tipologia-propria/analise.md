# Análise: HU-09 Cadastrar tipologia própria

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/tipologias-proprias.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere a presença de cada um em `tasks.md`, e confere que todo cenário (C1 a C3) tem tarefa; mais conferência manual de nomes e valores entre os documentos.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 18 FR, 7 CA e 5 SC, todos citados em `tasks.md`; os 3 cenários têm tarefas | Informativa | Nenhuma necessária |
| 1.2 | A condição "desconto maior ou igual ao vão" (montante de medida zero ou negativa) tinha mensagem "Desconto maior que o vão de exemplo.", que não cobre o caso de igualdade | Baixa | Mensagem passou a "Desconto igual ou maior que o vão de exemplo." na spec e no contrato (vetor P9) |
| 1.3 | Os vetores do contrato usavam vírgulas como separador de colunas e como vírgula decimal (3,5, 4,5), o que tornava a linha P7 ambígua | Baixa | Colunas separadas por ponto e vírgula |
| 1.4 | O teste da HU-08 que exige 405 em `DELETE` deixa de valer quando esta HU cria a exclusão | Média | Tarefa T010 atualiza o teste; plano, Riscos, e o contrato registram a mudança |
| 1.5 | CA-5 pede a prévia da lista de corte; conferido que a spec define as peças, as fórmulas e o arredondamento (FR-008 e FR-009), com vetores P1 a P9 no contrato e testes antes de tudo (T001 a T003) | Informativa | Sem divergência |

Depois das correções: sem requisito sem tarefa e sem tarefa sem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Fórmula de corte é regra crítica; precisa de teste antes, decimal exato e parâmetros nunca fixos | IV | Fase 1 de `tasks.md` (T001 a T003) vem antes do restante; `decimal.js`; HALF_UP a 1 casa (53,25 vira 53,3, diferente do arredondamento bancário); varredura de valores fixos em T002 |
| 2.2 | A spec 012 (HU-12) define as mesmas fórmulas (D1) e os vetores V1 a V8 | Coerência | P1, P3, P4, P5 e P6 equivalem a V1, V3, V4, V5 e V6; a HU-12 deve reaproveitar `listaCorte.ts` em vez de reescrever; registrado em research D3 e no plano |
| 2.3 | A HU-12 define a precedência: trespasse e desconto da tipologia valem só com a linha da própria tipologia | Coerência | Premissa da spec e research D2 alinhadas |
| 2.4 | Offline: o cadastro de biblioteca não está no escopo offline da constituição, mas o formulário e a prévia precisam funcionar sem rede para não perder o que foi digitado | II | FR-016, D6 e T021: usa as linhas do armazém da HU-22; salvar e excluir exigem conexão |
| 2.5 | O cliente poderia enviar `propria = false` ou `ativo` e criar "tipologia de biblioteca" | V | `propria` nunca vem do corpo (D7); T006 testa que o valor enviado é ignorado |
| 2.6 | Rotas herdadas do controlador genérico poderiam expor `PUT` e outras escritas | V e arquitetura | T009 e T014: `PUT` sem mapeamento (405); `ControllersProtegidosTest` estendido |
| 2.7 | Migração `V9_1` só cria índice sobre tabela da HU-08; sem FK para tabela de HU de número maior | Convenção | Conferido |
| 2.8 | Orçamentos que usaram a tipologia excluída | Coerência | A HU-12 guarda snapshot (FR-010 da spec 012); excluir é lógico; FR-013 e T008 |
| 2.9 | Texto: emoji, travessões e hifens duplos | III e Fluxo | Varredura por script nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: rota `/api/tipologias` (`POST` e `DELETE`), `TipologiaRequest`, índice `uk_tipologias_nome_ativo`, função `listaDeCorte`, mensagens literais.
- Ordem das tarefas: cálculo com testes, API com testes, app com testes, acabamento.
- Suposições sobre outras HU: HU-08 (tabela e restrições `ck_tipologias_*`, `DesenhoTipologia`, `CartaoTipologia`, página da biblioteca), HU-07 (`GET /api/linhas-aluminio?somenteAtivas=true`), HU-22 (armazéns `linhas` e `tipologias`), HU-11 (adoção de `decimal.js`), HU-12 (precedência, snapshot e reaproveitamento de `listaCorte.ts`).
- O plano de corte em barras de 6 m (HU-17) consome os descontos gravados aqui, via HU-12.

## Decisões tomadas (recomendação adotada)

1. **Sem edição**: tipologia própria salva não é editada (fora do escopo); corrige-se excluindo e cadastrando de novo.
2. **Excluir**: exclusão lógica, só para próprias, com confirmação; orçamentos existentes não mudam.
3. **Nome**: de 1 a 80 caracteres, único entre tipologias ativas (próprias e biblioteca), sem diferenciar maiúsculas.
4. **Padrões do formulário**: categoria Alumínio, 2 folhas, modelo Janela, primeira linha ativa, meia esquadria marcada (como no protótipo).
5. **Descontos**: copiados da linha ao escolher e editáveis; trocar a linha substitui a edição.
6. **Prévia**: cálculo local com `decimal.js`, vão de exemplo 200 x 120 cm, 1 casa decimal HALF_UP, vetores compartilhados com a HU-12.
7. **Modelo do desenho**: Janela, Porta, Box e Vidro fixo valem para qualquer categoria.
8. **Offline**: formulário e prévia funcionam; salvar e excluir exigem conexão.
9. **Categoria de vidro**: campos de alumínio descartados (API e app).

## Lacunas em aberto

Nenhuma.
