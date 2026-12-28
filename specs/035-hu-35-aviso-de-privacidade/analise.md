# Análise: HU-35

Três rodadas em 2026-12-28, conferidas contra o código da `dev` (`vidro-api`: `DocumentoPdf`, `LayoutPdf`, `PropostaPdfGerador`, `EmpresaPdfService`, `DadosVidracaria*`, `InventarioProtegido`, `application.properties`; `vidro-app`: `(site)`, `SessaoGuarda`, `DadosVidracaria`, `sw.js`) e contra as specs 013, 027, 030 e 032 e a constituição v1.5.0.

## Rodada 1: coerência entre spec, plano, modelo de dados e tarefas

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O pedido falava em "rodapé/fim", mas o rodapé tem 48 pt e não comporta 3 a 4 linhas sem invadir a margem | Média | Decisão D2: o bloco fecha o conteúdo e o rodapé comum não muda; FR-007 cobre quebra de página |
| 1.2 | Proposta e contrato já tinham a linha curta da HU-32 (FR-022); manter as duas duplicaria o aviso | Média | FR-006: o bloco substitui a linha; nota no quickstart da HU-32 |
| 1.3 | O recibo não tinha aviso e entrega nome e valor ao cliente | Baixa | Passa a levar o bloco (D1, FR-001) |
| 1.4 | `PropostaPdfGeradorTest` proíbe as palavras "Telefone" e "E-mail" e o caractere "@" no PDF da proposta | Média | O texto do bloco evita esses rótulos ("Direitos do titular... fale com <contato>"); o teste de proposta com contato de e-mail usa a nova asserção sobre CPF, Telefone e E-mail do cliente |
| 1.5 | CA-1 a CA-6 têm FR e tarefa (CA-1 e CA-3 em T001, T002 e T008; CA-4 em T003 e T011; CA-5 e CA-6 em T010) | Informativo | Nenhuma |

## Rodada 2: constituição, offline e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O contato de privacidade pode ser e-mail ou telefone de pessoa | V | Coluna `TEXT` cifrada, no inventário da troca de chave (FR-008); sem log, sem URL, sem eco em erro (FR-009) |
| 2.2 | Sem índice cego: o campo nunca é pesquisado | V | Registrado em `data-model.md` e `research.md` D4 |
| 2.3 | O app não tem `middleware`/`proxy`; `/sistema` é protegido no cliente por `SessaoGuarda` | V | `/privacidade` fica fora de `/sistema`, no grupo `(site)`, e é estática (D5); não precisa entrar em `ROTAS_PUBLICAS` |
| 2.4 | O service worker não deve guardar telas privadas; `/privacidade` é conteúdo público | II | Pode ser guardada pela regra geral; nenhuma exceção nova em `sw.js` |
| 2.5 | A migração segue a numeração por HU (V30_2, V34_6) | Arquitetura | `V35_1`, nome descritivo, sem carga |
| 2.6 | `EmpresaPdf` é construído em vários lugares (resumo fiscal, testes) | Arquitetura | Construtor de 4 argumentos mantido; os dois campos novos são opcionais |
| 2.7 | A página precisa de aviso de revisão jurídica, mas não na tela | Regra do pedido | A nota fica só na spec (topo) e em `CHK010` |
| 2.8 | Varredura de emoji, travessão, "--" e menção a ferramenta de IA nos artefatos | III | Nenhuma ocorrência |

## Rodada 3: consolidação

Rotas, campo, limite de 120, mensagens, ordem das linhas do bloco e decisões de PDFs coerentes entre spec, plano, contrato, modelo de dados e tarefas. Tarefas T001 a T003, T010 e T011 vêm antes da implementação. `CHK010` fica aberto.

## Decisões tomadas (recomendação adotada)

1. Levam o bloco: proposta, contrato e recibo. Não levam: plano de corte, projeto de têmpera e resumo fiscal.
2. Endereço do aviso: `ARTE_VIDROS_URL_PUBLICA`, a mesma do link do 3D.
3. Bloco ao fim do conteúdo, não no rodapé.
4. Contato de privacidade cifrado como os vizinhos; precedência contato, telefone e e-mail, nada.
5. Página estática no grupo `(site)`, sem buscar dados da vidraçaria.

## Lacunas em aberto

1. Revisão jurídica ou contábil do bloco e de `/privacidade`: base legal por finalidade, texto sobre compartilhamento com o contador e linguagem geral.
2. Prazo de guarda real (hoje genérico, "pelo prazo exigido pela legislação fiscal e contratual").
3. Existência de encarregado (DPO) ou de um e-mail de privacidade dedicado: enquanto não houver, o campo opcional cobre.
4. Valor correto de `ARTE_VIDROS_URL_PUBLICA` em produção (conferir na implantação).

## Verificação após a implementação

- API (PR 56 do vidro-api): suite completa sem falhas, CI verde. Achado: o teste do caminho legado da contração (`ContracaoLgpdTest`) para o banco antes da V34_6 e o inventário consultava a coluna nova, que ainda não existe ali; corrigido com a lista `InventarioProtegido.POSTERIORES`, só para colunas criadas depois da V34_6.
- App (PR 55 do vidro-app): 1408 testes passando, lint, typecheck e build limpos, CI verde; `/privacidade` sai como página estática no build.
- Bloco conferido por extração de texto do PDF (proposta e o `DocumentoPdf` usado por contrato e recibo), com e sem contato de privacidade.
