# Análise: HU-16 Gerar o projeto para têmpera

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/projeto-tempera.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23, depois de conferir as specs já escritas das HUs vizinhas (HU-06, HU-07, HU-11, HU-12, HU-13, HU-14, HU-15 e HU-21).

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e procura cada identificador em `tasks.md`; leitura cruzada dos modelos de dados das HUs vizinhas para conferir nomes de tabelas e colunas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | FR-013 (formatos pt-BR) não aparecia em nenhuma tarefa | Média | Citado em T026 (PDF) e T033 (aba) |
| 1.2 | Quickstart mandava editar o vão de um orçamento Aprovado pela interface, mas Aprovado é final e congelado (HU-15 FR-006, HU-11) | Média | Quickstart reescrito; CA-4 passa a ser cumprido pela montagem da lista a cada abertura (material, fornecedor, folgas) |
| 1.3 | A `materiais` da HU-06 não tem espessura nem indicador de temperado, e a primeira versão supunha que tinha (`IF NOT EXISTS`) | Alta | V16_1 cria as colunas com `CHECK` por categoria; T005, T021 e T038 cobrem API e formulário (FR-007) |
| 1.4 | A HU-07 (critério 4) e a HU-12 (FR-010) proíbem que mudança de linha altere orçamento aprovado, mas as folgas de vidro, nova, ficavam na linha atual | Alta | Folgas copiadas por item na primeira abertura (FR-015, SC-006, V16_2, T020, T025, T039) |
| 1.5 | A HU-12 guarda trespasse, desconto e número de folhas no item; a primeira versão recalculava a partir da linha | Alta | FR-003 e D2: usar o `CalculoEsquadria` com os parâmetros do item |
| 1.6 | A HU-13 usa Apache PDFBox 3 e link `wa.me` sem anexo; a primeira versão citava OpenPDF | Média | Plano, pesquisa e T026 ajustados; entrega por download ou compartilhamento |
| 1.7 | A HU-15 mostra "Disponível em breve." nas abas ainda não entregues e não havia tarefa para trocar | Média | Criada T040 (registro em `abasRelatorio`) |
| 1.8 | Nenhuma tarefa cobria as restrições `CHECK` das migrações | Média | T019 |
| 1.9 | A HU-21 já adiciona `fk_envios_tempera_fornecedor` e `materiais.fornecedor_id` | Verificação | Registrado em `research.md` D5 e `data-model.md` |

Depois das correções: todos os 15 FR, os 4 CA e os 6 SC têm ao menos uma tarefa (script rodado, sem faltas).

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Folgas de vidro não podem ficar no código; o protótipo usa 6 e 7 fixos | IV | Parâmetros por linha (D1, FR-004); valores do protótipo só como carga de teste |
| 2.2 | Risco de medida errada se a folga não foi informada e o sistema assumisse zero | IV | Colunas nulas e bloqueio do envio com aviso (FR-004, T012) |
| 2.3 | Divergência de arredondamento entre o vidro e a folha do plano de corte (HU-17) | IV | Folgas com uma casa decimal tornam equivalentes arredondar no fim ou na folha (D2); coberto por T007 |
| 2.4 | Folga corrigida por engano depois de pedir o vidro produziria projeto diferente do pedido | IV | "Atualizar folgas da linha" bloqueada após o primeiro envio (FR-015, T020) |
| 2.5 | Uso offline: produção não está no escopo offline da HU-22 | II | D7: aba e envio exigem conexão, sem perder o digitado (FR-011, T041) |
| 2.6 | Dados do cliente no PDF e em log | V | FR-012 e T018: só no PDF, nunca em log |
| 2.7 | Migração com FK para `fornecedores` (HU-21, número maior) violaria a regra de ordem | Arquitetura | `fornecedor_id` sem FK; a FK entra na migração da HU-21 (já prevista nela) |
| 2.8 | Controlador derivado de orçamento não estende `GenericController` e poderia ficar sem proteção | V | `@PreAuthorize` na classe e `ControllersProtegidosTest` (T018) |
| 2.9 | Vidro já cadastrado fica não temperado após a migração e some da lista | Arquitetura | Intencional e documentado em `data-model.md`; o administrador marca os vidros temperados |
| 2.10 | Emoji e menção a ferramenta geradora | III e Fluxo | Varredura final nos arquivos da pasta: nenhuma ocorrência |
| 2.11 | Coerência com HU-17: folha e vidro usam os mesmos parâmetros do item | Vizinhas | Ambas leem o snapshot da HU-12 |

Conformidade: sem violação de princípio.

## Rodada 3: consolidação

- Documentos coerentes: tabelas `projeto_tempera_itens` e `envios_tempera`, rotas `/api/projeto-tempera`, mensagens e valores do exemplo (47,0 x 109,0 cm, 4 peças, 2,05 m², total 3,65 m², nova folga 46,0 x 108,0 cm) iguais em spec, modelo, contrato, quickstart e tarefas.
- Ordem das tarefas: migrações, testes do cálculo e das folgas, implementação, app, verificação.
- Sem requisito sem tarefa e sem tarefa sem arquivo de destino.
- Restam apenas dados que dependem dos donos (valores reais de folga por linha), já tratados como parâmetros.

## Suposições sobre HUs vizinhas (conferidas nas specs delas)

- `orcamento_itens` (`tipo`, `material_id`, `vidro_nome`, `largura_cm`, `altura_cm`, `quantidade`) e `orcamento_itens_esquadria` (`num_folhas`, `trespasse_cm`, `desconto_altura_cm`, `linha_id`, `linha_nome`) existem como descritos na HU-11 e na HU-12; `fornecedores` tem `nome` e `whatsapp` (HU-21).
- O `CalculoEsquadria` da HU-12 pode ser chamado com parâmetros guardados no item; se a assinatura for diferente, T022 isola o ajuste.
- Para a HU-21: nada a mudar, a FK de `envios_tempera` já está na spec dela.
- Não conferido: o formulário de materiais e o de linhas (T037 e T038) ainda não têm caminho definido nas specs vizinhas; os caminhos usados seguem o padrão `vidro-app/src/components/...`.

## Decisões tomadas (recomendação adotada)

1. **Descontos reais de vidro por linha**: parâmetros por linha (`desconto_vidro_largura_cm` e `desconto_vidro_altura_cm`) na configuração de linhas da HU-07; sem valor informado, o envio fica bloqueado com aviso. Os valores de 6 cm e 7 cm do protótipo valem só como carga de teste.
2. **Folgas guardadas por item** na primeira abertura, com ação explícita de atualização até o primeiro envio.
3. **Arredondamento**: medidas a 1 casa decimal (1 mm), `HALF_UP`, `BigDecimal`; área total a 2 casas.
4. **Quais vidros**: só vidro temperado (indicador novo no material); os demais ficam fora e viram aviso.
5. **Fornecedor**: o do material de vidro; PDF por fornecedor; sem fornecedor só gera PDF.
6. **Lapidação e furos**: Reta (padrão), Polida ou Bisote; furos por quantidade e diâmetro em mm, por item.
7. **Envio**: PDF gerado pela API e entregue pelo aparelho (download, compartilhamento ou `wa.me`); a API não guarda o arquivo; envio registrado depois da entrega.
8. **Offline**: a aba e o envio exigem conexão.
9. **Atualização da lista (CA-4)**: montada a cada abertura, sem cópia guardada da lista.

## Lacunas em aberto

Nenhuma. Os valores reais de folga de vidro por linha serão informados pelos donos na configuração de linhas, sem mudar a estrutura.
