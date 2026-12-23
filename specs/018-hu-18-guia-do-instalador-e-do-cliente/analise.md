# Análise: HU-18 Usar o guia do instalador e do cliente

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/guia-obra.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23, depois de conferir as specs já escritas das HUs vizinhas (HU-11, HU-12, HU-14 e HU-15).

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e procura cada identificador em `tasks.md`; conferência manual de contagens (7 + 5 = 12 etapas com esquadria, 4 + 5 = 9 só com vidro) entre spec, modelo, contrato e quickstart.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O risco "entrega definitiva sem desfazer" pedia confirmação no plano e na tarefa T027, mas a spec não tinha o requisito | Média | Confirmação antes de assinar incluída em FR-007 |
| 1.2 | FR-008 (obra concluída) afeta HU-19 e HU-23, sem tarefa que cobrisse o aviso às HUs vizinhas | Média | Criada T033; teste T009 cobre a consulta de obra concluída |
| 1.3 | O modelo só com vidro (4 etapas) tinha cenário e FR, mas faltava teste de que a escolha vale na criação | Baixa | T004 inclui esse caso |
| 1.4 | O texto das etapas da HU é resumido e o protótipo é mais detalhado | Baixa | FR-004 adota o texto do protótipo, que contém o da HU |
| 1.5 | A primeira versão chamava o componente da HU-14 de `AssinaturaCanvas`; o nome real é `AssinaturaCampo`, em `components/proposta`, feito para a proposta (com texto de aceite) | Média | T027 usa o nome e o caminho reais e prevê parametrização de rótulo e retorno da imagem |
| 1.6 | A HU-14 guarda IP, aparelho e código de verificação; a entrega não os guardava, sem justificativa escrita | Baixa | Diferença justificada na spec (premissas) e na pesquisa D5: registro de conferência interna, YAGNI |
| 1.7 | A HU-15 mostra "Disponível em breve." na aba e não havia tarefa para trocar | Média | Criada T030 (registro em `abasRelatorio`) |
| 1.8 | Quickstart mencionava a tela Financeiro sem relação com um FR | Baixa | Passo 12 vinculado a FR-008 |

Depois das correções: todos os 12 FR, os 5 CA e os 5 SC têm ao menos uma tarefa (script rodado, sem faltas).

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Uso offline: a guia seria útil na obra, mas a HU-22 não a inclui e sincronizar marcações exige regra de conflito | II | D7: exige conexão; a marca volta ao estado anterior com aviso (FR-009, T022 e T028) |
| 2.2 | Alvos de toque pequenos nas caixas de marcar | II | Exigência de alvo confortável em SC-003, T025 e T031 |
| 2.3 | Imagem de assinatura em log ou sem limite de tamanho | V | Validação PNG e 200 KB, `CHECK` no banco, fora de log (FR-010, T011, T019) |
| 2.4 | Marcar etapa por alternância (toggle) poderia inverter em duplo toque | Arquitetura | `PUT` idempotente com valor desejado (D3, T005) |
| 2.5 | Criação simultânea das etapas poderia duplicar | Arquitetura | `UNIQUE` e `ON CONFLICT DO NOTHING` (D2, T003, T013) |
| 2.6 | Migrações com FK para tabela de HU maior | Arquitetura | Só `orcamentos` e `usuarios`; a HU-19 lê `entregas_obra` sem exigir FK de volta |
| 2.7 | Controlador novo precisa de `@PreAuthorize` e entrada no teste de proteção | V | T012 e T018 |
| 2.8 | Princípio IV: não há cálculo, mas há regras de estado | IV | Testes antes (T005, T007, T008) |
| 2.9 | Emoji e menção a ferramenta geradora | III e Fluxo | Varredura final: nenhuma ocorrência |
| 2.10 | Coerência com HU-14: o componente de assinatura deve ser reutilizado, não duplicado | Vizinhas | T027 reutiliza `AssinaturaCampo`; tabela própria porque `assinaturas_proposta` é específica da proposta |
| 2.11 | Coerência com HU-17: etapa 1 cita o plano de corte | Vizinhas | Só referência textual |

Conformidade: sem violação de princípio.

## Rodada 3: consolidação

- Documentos coerentes: tabelas `guia_etapas` e `entregas_obra`, rotas `/api/guia-obra`, mensagens, limites e contagens iguais em todos os arquivos.
- Ordem das tarefas: migrações, testes, modelos e serviço, controlador, app.
- Sem requisito sem tarefa e sem tarefa sem arquivo de destino.
- Nenhuma decisão de negócio pendente.

## Suposições sobre HUs vizinhas

- Conferido na HU-14: componente `AssinaturaCampo` (`vidro-app/src/components/proposta/AssinaturaCampo.tsx`) com área de desenho, "Limpar" e "Assinar" desabilitado sem desenho; pode precisar de parâmetros de rótulo e retorno da imagem (T027).
- Conferido na HU-11 e HU-15: `orcamentos.status` (`APROVADO`) e `orcamento_itens.tipo` (`VIDRO` ou `ESQUADRIA`); Aprovado é final.
- Conferido na HU-14: a tabela `assinaturas_proposta` é só da proposta (imutável, com IP e aparelho); a entrega usa `entregas_obra`.
- HU-19 e HU-23 consultam `entregas_obra` para "Concluída" e "em andamento".

## Decisões tomadas (recomendação adotada)

1. **A assinatura de entrega encerra a obra para o financeiro**: sim, a obra passa a "Concluída"; lançamentos e recebimentos continuam permitidos até quitar o saldo.
2. **Condição para assinar**: todas as etapas das duas listas concluídas e desenho feito.
3. **Entrega definitiva**: uma por orçamento, sem desfazer, com confirmação antes de assinar.
4. **Modelos de etapas**: textos fixos no sistema; orçamento só com vidro usa uma lista própria de 4 etapas.
5. **Assinatura**: imagem PNG até 200 KB, data, hora e usuário; sem IP, aparelho ou certificado.
6. **Offline**: a guia exige conexão.
7. **Marcação**: salva na hora, por valor desejado (idempotente).

## Lacunas em aberto

Nenhuma.
