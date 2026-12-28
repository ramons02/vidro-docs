# Análise: HU-34

Três rodadas em 2026-12-28, conferidas contra o código da `dev` (`vidro-app`: `lib/projeto3d/maquete`, `Cena3d`, `MaqueteSistema`; `vidro-api`: `EsquadriaService`, migração V8_2) e contra as specs 011, 012, 026, 028 e 033.

## Rodada 1: coerência entre spec, plano, modelo de dados e tarefas

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | A pesquisa (D3) dizia que os papéis das peças ganhavam "cantoneira implícita", enquanto o modelo de dados diz que não há papel novo | Média | Pesquisa corrigida: cantoneira e braçadeira são `ferragem`; trilho e perfil U são `trilho` |
| 1.2 | A spec dizia "menos de 40 cm" para peça pequena e a HU-33 dizia 20 cm para o perfil; no Blindex não há perfil de folha, então vale a regra nova | Baixa | Spec esclarece: ferragens e trilhos reduzem com tamanho mínimo; nunca vira moldura |
| 1.3 | Tabela de montagem cobre as 21 famílias da HU-33, e FR-004 e tarefas T009 a T014 as cobrem em quatro lotes | Informativo | Nenhuma |
| 1.4 | CA-1 a CA-11 têm FR e tarefa (CA-6 em T003 e T015; CA-7 em T008; CA-8 em T007 e T016) | Informativo | Nenhuma |
| 1.5 | O número de tarefas por lote bate com as fases do plano | Informativo | Nenhuma |

## Rodada 2: constituição, offline e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Sem API nova e sem migração: o público continua sem preço, custo ou dado do cliente (LGPD, HU-32) | V | FR-010, SC-004 e contrato |
| 2.2 | "Sem moldura" é regra testável e precisa de teste antes do desenho | IV | T004, antes de T009 a T014 |
| 2.3 | Celular de entrada: mapa de ambiente gerado uma vez e liberado ao desmontar; limite de 400 peças; fachada com aranhas limitada | II | FR-011, T007 |
| 2.4 | O 3D já exige conexão (HU-28); nada muda no offline | II | Nenhuma |
| 2.5 | O desenho de alumínio da HU-33 não pode regredir para o item de esquadria cadastrada | IV | T003, SC-002 |
| 2.6 | Evitar promessa de produção: furos e recortes não são desenhados | I | FR-005, D4 |
| 2.7 | Varredura de emoji, travessão e menção a ferramenta de IA | III | Nenhuma ocorrência |

## Rodada 3: consolidação

Rotas, tipos, estilos, famílias, mensagens e limites coerentes entre spec, plano, contrato, modelo e tarefas. A HU-33 está marcada como revisada (HU, spec e índice), com o histórico preservado. `CHK010` fica aberto por depender da vidraçaria.

## Decisões tomadas (recomendação adotada)

1. Dois estilos: Blindex (padrão para item de vidro) e alumínio (item de esquadria de alumínio cadastrada).
2. "Estilo" no sistema, só na tela, para o caso de vidro temperado orçado como esquadria.
3. Sem API, sem migração, sem arquivo 3D.
4. Sem furos desenhados; ferragens que abraçam o vidro.
5. Lista sugerida por modelo, calculada pela própria maquete.

## Verificação após a implementação

- App: 1403 testes passando, lint e tsc limpos, CI verde (PR 53 do vidro-app).
- e2e do 3D: 33 testes (24 famílias Blindex, 6 esquadrias de alumínio, 3 larguras), com cada PNG aberto e conferido a olho: vidro como peça principal, trilhos, cantoneiras e ferragens, sem moldura.
- Achado: o reflexo do ambiente e as faixas de brilho no vidro fizeram a maquete parecer vidro temperado; a dobradiça vidro com vidro da porta camarão foi engrossada.

## Lacunas em aberto

1. Nomes reais das ferragens e do kit da vidraçaria (roldana, cantoneira de roldana, cavalete, dobradiça de canto e de box, pivô, aranha) e os tipos usados por produto.
2. Tipo de fecho da janela de correr (concha, gancho, puxador) e se há perfil U lateral; vedação por produto (escova, borracha, silicone).
3. Se há mola hidráulica de piso na porta de abrir e se "camarão" é a porta de folhas dobráveis.
4. Se os donos preferem que um item de esquadria de alumínio com vidro temperado também abra como Blindex (hoje abre como alumínio e "Estilo" troca na tela).
