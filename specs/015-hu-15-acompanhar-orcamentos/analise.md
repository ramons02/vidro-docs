# Análise: HU-15 Acompanhar os orçamentos

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/acompanhamento.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC definidos na spec e confere a presença de cada identificador em `tasks.md`; leitura cruzada de nomes de tabelas, campos, rotas e mensagens com as HUs 11, 13 e 14.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | A HU diz que Rascunho e Enviado "abrem para edição ou envio", mas Enviado é congelado e não pode ser editado | Alta | FR-004: Rascunho abre o editor; Enviado abre a proposta (reenvio, assinatura, Aprovar, Recusar); registrado no contrato |
| 1.2 | A HU só lista o toque em Rascunho, Enviado e Aprovado; Recusado ficava sem destino | Média | FR-004 e FR-006: Recusado abre a proposta somente para leitura |
| 1.3 | A consulta da lista usa `assinaturas_proposta` (HU-14); verificado que 14 é menor que 15, portanto sem FK nem leitura para HU maior | Baixa | Registrado em `data-model.md` |
| 1.4 | O script confirmou os 16 FR, 6 CA e 6 SC presentes em `tasks.md` | Informativo | Nenhuma faltando |
| 1.5 | A mensagem 409 "Só orçamento Enviado pode ser aprovado ou recusado." aparece igual na spec, no contrato e em T005 | Baixa | Conferido |
| 1.6 | Aprovar repetido: sucesso ou erro? Duplo toque no celular é comum | Média | FR-015 e T007: idempotente na mesma decisão, 409 na decisão oposta |
| 1.7 | O `ck_orcamentos_decisao` precisa ser compatível com a restrição de envio da HU-13 e com o `congelado_em` da HU-11 | Média | Conferido: as três restrições juntas permitem Rascunho sem datas, Enviado com envio e congelamento, Aprovado e Recusado com decisão |

Depois das correções: todo FR, CA e SC aparece em `tasks.md`.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Rotas herdadas do `GenericController` (`toggle-status`, exclusão, listagem) permitiriam tirar um orçamento da lista sem decisão, contornando a máquina de estados; o `PerfilHerdadoConfig` só protege o perfil | V e arquitetura | FR-010, D8, T009 e T014; a HU-11 foi ajustada (T026) |
| 2.2 | Busca por texto livre em SQL | V | Parâmetros ligados e escape de `%` e `_` (T003, T012) |
| 2.3 | Lista e busca precisam funcionar sem rede na visita técnica | II | FR-008, FR-016, D7, T021, T022 e T027 |
| 2.4 | Aprovar e Recusar offline gerariam data e hora do aparelho | II | Decisão exige conexão e mostra aviso; registro com hora do servidor |
| 2.5 | Status só por cor falha para quem não distingue cores | III | FR-013 e T016: texto mais cor |
| 2.6 | Nomes de clientes e valores em log | V (LGPD) | FR-011 e T010 |
| 2.7 | Decisão definitiva com toque acidental | Usabilidade | Confirmação antes de gravar (D4, T020) |
| 2.8 | A primeira versão usava a extensão `unaccent`, mas a spec 005 já define `clientes.nome_busca` normalizada em Java; duas formas de busca divergiriam | Arquitetura | Busca passou a usar `nome_busca` e a mesma `normalizarBusca` da HU-05; sem extensão e sem permissão extra no banco |
| 2.9 | Textos pt-BR, sem emoji e sem referência a ferramentas externas | III | Varredura Python nesta pasta |

Coerência com HUs vizinhas: HU-11 (editor e `OrcamentoController`), HU-13 (envio e proposta), HU-14 (assinado não pode ser Recusado; atalho "Marcar como Aprovado" chama `POST /aprovar`), HU-16 a 18 (abas do relatório) e HU-22 (lista offline).

## Rodada 3: consolidação

- Estados, mensagens, rotas, colunas e exemplos iguais em todos os documentos; máquina de estados única descrita em spec e pesquisa.
- Ordem das tarefas: testes da API, migração e implementação, testes do app, implementação do app, acabamento; nenhuma tarefa sem destino e nenhum requisito sem tarefa.
- Suposições sobre HUs paralelas: `clientes.nome` (HU-05); `AssinaturaService.existePara` (HU-14); `usuarios.id` (HU-01); registro de abas do relatório compartilhado com as HUs 16 a 18; marca "Aguardando sincronização" da HU-22.

## Decisões tomadas (recomendação adotada)

1. **Reabrir Aprovado**: não. Aprovado e Recusado são finais; para refazer, cria-se um novo orçamento.
2. **Registro da decisão**: data e hora do servidor e usuário, em colunas do orçamento.
3. **Confirmação**: Aprovar e Recusar pedem confirmação, por serem definitivos.
4. **Busca**: por cliente (sem diferenciar maiúsculas e acentos) e por número (com ou sem `#`); não busca na descrição.
5. **Paginação**: 20 por página, máximo 100, com "Carregar mais".
6. **Offline**: lista, filtro e busca funcionam; Aprovar e Recusar exigem conexão.
7. **Relatório**: quatro abas; as das HUs 16 a 18 mostram "Disponível em breve." até serem entregues.

## Lacunas em aberto

Nenhuma.
