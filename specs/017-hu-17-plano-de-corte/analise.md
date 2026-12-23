# Análise: HU-17 Gerar o plano de corte

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/plano-corte.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23, depois de conferir as specs já escritas das HUs vizinhas (HU-07, HU-11, HU-12, HU-13 e HU-15).

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e procura cada identificador em `tasks.md`; os números do caso de referência (barras, uso, sobra, metros) foram recalculados por script com `Decimal` e comparados com os documentos.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O exemplo da perda de serra em `research.md` (D2) estava confuso e com números sem conferência | Média | Reescrito com os valores recalculados: 400,3 cm para duas peças de 200 e 600,3 cm para duas de 300 |
| 1.2 | A mensagem de erro da barra no contrato dizia "entre 1 e 1.200 cm", mas a restrição do banco aceita qualquer valor maior que zero | Média | Mensagem trocada por "maior que zero e no máximo 1.200 cm" |
| 1.3 | A justificativa do FFD citava um limite teórico impreciso | Baixa | Trocada por "resultado próximo do ótimo" |
| 1.4 | O JSON de exemplo do contrato abrevia as peças de algumas barras com `pecas: []` | Baixa | Nota explícita no contrato de que a resposta real traz todas as peças |
| 1.5 | A primeira versão multiplicava as peças pela quantidade do item, mas a HU-12 (D6) já grava `orcamento_item_cortes.quantidade` como total; haveria contagem em dobro | Alta | FR-014, caso de borda, `research.md` D1 e T009 corrigidos para não multiplicar de novo |
| 1.6 | A primeira versão supunha um serviço de lista de corte da HU-12; a HU-12 grava a lista em `orcamento_item_cortes` e os parâmetros em `orcamento_itens_esquadria` | Alta | Adaptador T019 passa a ler essas tabelas (só registros ativos); `data-model.md` e `research.md` D4 ajustados |
| 1.7 | A HU-15 mostra "Disponível em breve." na aba e não havia tarefa para trocar | Média | Criada T035 (registro em `abasRelatorio`) |
| 1.8 | A HU-13 usa Apache PDFBox 3; o plano falava em "a biblioteca da HU-13" sem nome | Baixa | Nome explícito em plano, pesquisa e T023 |
| 1.9 | Valores do caso de referência: 5 barras (2 de marco, 1 de travessa, 2 de montante), 19,92 m, barras de 520,6, 120,0, 426,1, 581,2 e 348,6 | Verificação | Conferidos por script; iguais em spec, contrato, quickstart e tarefa T003 |

Depois das correções: todos os 15 FR, os 5 CA e os 5 SC têm ao menos uma tarefa (script rodado, sem faltas).

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Barra e perda de serra poderiam virar constantes no código | IV | Tabela `parametros_producao` e `PUT` (D3, FR-007, T021) |
| 2.2 | Peças de cores diferentes dividindo a mesma barra seria erro de produção | IV | Grupo por perfil e cor (D4, FR-003, FR-014, T009) |
| 2.3 | Peça maior que a barra poderia gerar barra "estourada" silenciosa | IV | Lista à parte, aviso e envio bloqueado (D5, FR-008, T007) |
| 2.4 | Resultado diferente a cada abertura por empates na ordenação | IV | Desempate estável (FR-010, T008) |
| 2.5 | Perda de serra no limite pode deixar peça de fora da barra por 0,3 cm | IV | Teste de limite T005 com 300 e 300 |
| 2.6 | Uso offline: produção fora do escopo offline da HU-22 | II | D8 e FR-012: exige conexão, mantém o digitado |
| 2.7 | Controlador de parâmetros novo precisa de proteção e teste | V | `@PreAuthorize` na classe e `ControllersProtegidosTest` (T017, T021) |
| 2.8 | Migração com FK para tabela de HU maior | Arquitetura | Nenhuma FK desse tipo: só `orcamentos` e `usuarios` (HUs menores) |
| 2.9 | Registro único de parâmetros pode ganhar segunda linha | Arquitetura | `CHECK (id = 1)` e teste T018 |
| 2.10 | Emoji e menção a ferramenta geradora | III e Fluxo | Varredura final: nenhuma ocorrência |
| 2.11 | Coerência com HU-16: folha e vidro devem usar a mesma folha arredondada | Vizinhas | Ambas reutilizam o cálculo da HU-12; folgas de vidro com uma casa decimal na HU-16 |
| 2.12 | HU-18 cita "separar as barras por perfil" e depende deste plano | Vizinhas | Nenhuma mudança de contrato; a HU-18 só referencia o plano por texto |

Conformidade: sem violação de princípio.

## Rodada 3: consolidação

- Documentos coerentes: tabelas `parametros_producao` e `envios_plano_corte`, rotas `/api/plano-corte` e `/api/parametros-producao`, mensagens e números iguais em todos os arquivos.
- Ordem das tarefas: migrações, testes do encaixe, adaptador, algoritmo, serviço, PDF, controlador, app.
- Sem requisito sem tarefa e sem tarefa sem arquivo de destino.
- Resta apenas o ajuste dos valores reais (perda de serra) pela serralheria, já parametrizado.

## Suposições sobre HUs vizinhas

- Conferido na HU-12: `orcamento_item_cortes` (`peca`, `perfil`, `quantidade` total, `medida_cm`, `angulo_graus` 45 ou 90) e `orcamento_itens_esquadria` (`linha_nome`, `trespasse_cm`, `desconto_altura_cm`, `cor_nome`); `PecaCorteAdaptador` (T019) isola essa dependência.
- Conferido na HU-11 e na HU-15: `orcamento_itens` (`tipo`, `ativo`), `orcamentos.status` e orçamento Aprovado final e congelado.
- Conferido na HU-13: Apache PDFBox 3 e `wa.me` sem anexo; a serralheria recebe o arquivo pelo aparelho.
- Não conferido: caminho do componente de relatório de abas além do `abasRelatorio` citado na HU-15 (T035).

## Decisões tomadas (recomendação adotada)

1. **Perda de serra**: 0,3 cm (3 mm) entre peças consecutivas na mesma barra, como parâmetro editável de 0 a 1 cm; uso = soma das medidas mais serra vezes (peças menos um).
2. **Momento de gerar o plano**: somente depois de Aprovado, nunca em Rascunho; sempre recalculado, nunca guardado.
3. **Algoritmo**: first-fit decrescente por perfil e cor, desempate estável.
4. **Barra padrão**: 600 cm, também parâmetro (até 1.200 cm).
5. **Peça maior que a barra**: aviso e envio bloqueado.
6. **Envio**: PDF gerado pela API e entregue pelo aparelho; envio registrado com data e hora; sem cadastro de destinatário.
7. **Offline**: a aba e o envio exigem conexão.

## Lacunas em aberto

Nenhuma. A perda de serra real da serralheria pode ser ajustada pelos donos na aba, sem mudar a estrutura.
