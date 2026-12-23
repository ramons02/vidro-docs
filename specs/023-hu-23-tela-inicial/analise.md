# Análise: HU-23 Ver a tela Início

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/inicio.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`; leitura cruzada de rotas, DTOs e consultas entre contrato, modelo e tarefas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 18 FR, 6 CA e 7 SC, todos presentes em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | "Obras em andamento" estava atribuído a um serviço hipotético da HU-19, mas a spec da HU-18 (já escrita) define a obra concluída por `entregas_obra` e diz que a HU-23 usa essa tabela | Alta | Indicador passou a ser Aprovado sem entrega assinada, consulta no módulo `inicio` (modelo, contrato, pesquisa e T003 e T013 atualizados) |
| 1.3 | CA-5 diz "cartões em uma coluna" no celular, mas quatro indicadores em coluna única ficariam longos | Média | Decisão: cartões em uma coluna e indicadores em grade 2 por 2 dentro do cartão (research D6, T031) |
| 1.4 | CA-6 pede "+" em qualquer tela, o que na tela de novo orçamento seria redundante | Baixa | FR-009 e T020, T032: oculto só nessa tela; decisão registrada |
| 1.5 | Faltava definir o ordenamento de "últimos" e o desempate | Média | FR-017, contrato e T004 |
| 1.6 | O limite de mês por UTC erraria orçamentos aprovados à noite no último dia do mês | Alta | Limites em `America/Sao_Paulo` no modelo e teste T001 |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa; todos os campos do `InicioDTO` aparecem no modelo e nos testes.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O Início quebraria sem rede, e a HU-22 exige que o app abra offline | II | Resumo guardado no armazém `resumoInicio` (HU-22), data de atualização e aviso (FR-012, T022, T026, T030) |
| 2.2 | Agenda e orçamentos só do servidor não funcionam offline | II | Mensagem "Esta ação precisa de conexão." nesses toques (T022, T028) |
| 2.3 | Rascunho criado offline sumiria da lista de últimos | II e HU-22 | Rascunhos locais no topo com a marca "Aguardando sincronização" (FR-018, T029) |
| 2.4 | O resumo guardado poderia reter dados pessoais além do necessário | V (LGPD) | Sem telefone e endereço; apagado ao sair (FR-014, T024, T033) |
| 2.5 | Somas monetárias em ponto flutuante | IV | `BigDecimal` com testes antes (T001, T003) e texto decimal no JSON (FR-004) |
| 2.6 | Controlador novo sem proteção | V | `@PreAuthorize` na classe e `ControllersProtegidosTest` (T008) |
| 2.7 | Sessão restrita de troca de senha chegar ao Início | V | 403 na API e redirecionamento do app (FR-013, borda da spec) |
| 2.8 | Migração e FK com tabela de HU maior | Arquitetura | Nenhuma migração e nenhuma FK nesta HU; só leitura de tabelas de HUs menores (HU-11, HU-18) e serviços de HU-19 e HU-20 |
| 2.9 | Emoji e menção a IA | III e Fluxo | Varredura nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes de rotas, DTOs, rótulos ("Aprovado no mês", "Orçamentos abertos", "A receber", "Obras em andamento"), limites (4 e 3 itens, 768 px, 44 px) e mensagens iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas: testes de API antes dos DTOs, consultas e controlador; testes de app antes dos componentes; infra sem mudança.
- Coerência com HUs vizinhas: HU-01 (`AppShell`, sessão restrita), HU-11 (`orcamentos`), HU-18 (`entregas_obra`), HU-22 (`resumoInicio`, marca de pendência, aviso de conexão).
- Coluna `decidido_em` em `orcamentos` (HU-15, confirmada na spec dela; antes registrada como `aprovado_em`), `FinanceiroResumoService.totalAReceber()` (HU-19) e `AgendaService.proximos(int)` (HU-20). Se os nomes forem outros, só T013 e T014 mudam.

## Decisões tomadas (recomendação adotada)

1. **Aprovado no mês**: soma do valor total dos Aprovados com aprovação no mês corrente, fuso America/Sao_Paulo.
2. **Orçamentos abertos**: Rascunho e Enviado.
3. **A receber**: soma dos saldos pendentes das obras (HU-19).
4. **Obras em andamento**: Aprovados sem entrega assinada (HU-18).
5. **Últimos orçamentos**: 4, por última alteração; **próximos compromissos**: 3 futuros, sem cancelados.
6. **Botão "+"**: em todas as telas do sistema, exceto na de novo orçamento.
7. **Layout**: ponto de quebra em 768 px; cartões em uma coluna no celular, duas no tablet; indicadores em grade 2 por 2.
8. **Offline**: último resumo guardado com data de atualização; sem telefone e endereço.
9. **Sem migração** nem tabela própria; uma única rota `GET /api/inicio`.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

A coluna da data de aprovação é `decidido_em` (HU-15), usada com `status = APROVADO`; `FinanceiroResumoService.totalAReceber()` (HU-19), `AgendaService.proximos(int)` (HU-20) e `entregas_obra` (HU-18) conferidos e iguais aos nomes das specs.
