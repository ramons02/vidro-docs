# Análise: HU-33

Três rodadas em 2026-12-24, conferidas contra o código da `dev` (API e app) e contra as specs 006, 008, 012, 026 e 028.

## Rodada 1: coerência

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O pedido citava "ESQUADRIA e tipologias de esquadria"; o orçamento só aceita tipologia ALUMINIO (`EsquadriaService`), e box, porta pivotante, guarda-corpo, espelho e tampo temperados entram como item de VIDRO | Alta | Família deduzida do nome do material e "Ver como" (D2, FR-010) |
| 1.2 | O DTO público não traz `modelo`; tipologia própria com nome livre ficaria sem pista | Média | `modelo` e `categoria` no item (D4, FR-008, T001 e T002) |
| 1.3 | A lista pedia "vínculo com materiais"; `ItensMaterialAdaptador` (HU-26) confirma que o orçamento não guarda ferragens | Média | Lista sugerida e vínculo por palavra-chave (D3, FR-007) |
| 1.4 | Tabela de famílias, FR-002 e tarefas T008 a T013 batem: 21 famílias | Informativo | Nenhuma |
| 1.5 | Ordem dos critérios 1 a 11 coberta por FR e por tarefas | Informativo | Nenhuma |

## Rodada 2: constituição e convenções

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O endpoint público não pode ganhar dado pessoal (LGPD, HU-32): só `modelo` e `categoria` | V | FR-008, SC-002, T001 |
| 2.2 | A lista pública não pode trazer preço, custo nem fornecedor; o vínculo com Materiais só no sistema | V | FR-007, CA-11 |
| 2.3 | Proporção e sobreposição das folhas precisam de teste antes do código | IV | T007 |
| 2.4 | Celular de entrada: limite de peças e reuso de geometrias | II | FR-012 |
| 2.5 | Offline: o 3D já exige conexão (HU-28); nenhuma mudança | II | Nenhuma |
| 2.6 | Sem migração: a última é V34_6 e nenhuma é criada | Arquitetura | `data-model.md` |
| 2.7 | Varredura de emoji, travessão e menção a ferramenta de IA | III | Nenhuma ocorrência |

## Rodada 3: consolidação

Rotas, campos, mensagens, famílias e limites coerentes entre spec, plano, contrato, modelo e tarefas. `CHK008` fica aberto por depender da vidraçaria.

## Decisões tomadas (recomendação adotada)

1. Geometria procedural, sem arquivo 3D.
2. Lista sugerida, calculada no app, sem preço, rotulada.
3. Família deduzida do nome (tipologia, depois material) e "Ver como" só na tela do sistema.
4. Porta camarão como porta de folhas dobráveis em trilho.
5. Sem furos ou recortes inventados: o orçamento não os guarda.

## Verificação após a implementação

- API: item público com `modelo` e `categoria` (testes de contrato e de campos públicos).
- App: 177 testes do 3D, 1357 no total, lint e tsc limpos; e2e do 3D em 320, 390 e 820 px, com uma captura por família conferida a olho.
- Achado: o orçamento de esquadria só aceita alumínio; a lista de ferragens é sugerida e calculada pela própria maquete, então desenho e lista nunca discordam.

## Lacunas em aberto

1. Quais são as ferragens reais do catálogo da vidraçaria (nomes, quantidades por modelo)? A lista usa quantidades padrão.
2. A vidraçaria quer gravar no orçamento a tipologia de vidro temperado (box, guarda-corpo) e as ferragens de cada item? Hoje o modelo sai do nome do material; seria uma HU própria.
3. "Porta camarão" é mesmo a porta de folhas dobráveis em trilho para a vidraçaria?
