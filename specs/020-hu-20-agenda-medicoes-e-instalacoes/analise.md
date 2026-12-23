# Análise: HU-20 Agendar medições e instalações

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/agendamentos.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23, depois de conferir as specs já escritas das HUs vizinhas (HU-05, HU-11, HU-15, HU-22 e HU-23).

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e procura cada identificador em `tasks.md`; conferência manual de rotas, mensagens e regras de data entre spec, contrato e quickstart.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | A integração com o Início (CA-4) e com o orçamento (CA-5) dependia de telas de outras HUs e não tinha tarefa que entregasse o ponto de uso | Média | Componentes `ProximosCompromissos` e `AgendamentosDoOrcamento` (T031 e T032) e aviso às HUs vizinhas (T036) |
| 1.2 | A regra "data anterior a hoje" bloquearia a correção de outros campos de um compromisso passado | Média | Regra restrita à criação e à mudança de data (FR-003, D5), com teste em T004 |
| 1.3 | O contrato listava `GET /api/agendamentos/{id}` herdado, mas não dizia o que acontece com a listagem genérica | Baixa | Contrato explica que a listagem é sobrescrita e que não existe `DELETE` |
| 1.4 | Faltava teste das restrições `CHECK` do banco (situação e cancelamento) | Média | Criada T016 |
| 1.5 | A HU-23 (pesquisa D2) espera `AgendaService.proximos(int limite)`; a primeira versão chamava o serviço de `AgendamentoService` | Média | Serviço renomeado para `AgendaService` em plano, pesquisa e tarefas |
| 1.6 | `clientes.endereco` e `cidade` são opcionais na HU-05; o formulário supunha endereço preenchido | Baixa | Caso de borda e FR-002: endereço do cadastro preenche quando existe, e o campo continua obrigatório no compromisso |
| 1.7 | Diferença entre "de hoje em diante" (Agenda) e "a partir de agora" (Início) estava só no modelo | Baixa | Descrita em FR-001 e FR-008 e testada em T008 e T012 |

Depois das correções: todos os 13 FR, os 5 CA e os 5 SC têm ao menos uma tarefa (script rodado, sem faltas).

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Uso offline: agenda não está no escopo offline da HU-22 | II | D9 e FR-010: exige conexão, aviso e digitado mantido (T025 e T033) |
| 2.2 | Alvos de toque pequenos nos botões de editar e cancelar | II | Exigência em T034 |
| 2.3 | Nome do cliente e endereço em log | V | FR-011, SC-005 e T015 |
| 2.4 | Rotas herdadas do `GenericController` (por exemplo `toggle-status`) sem proteção | V | `@PreAuthorize` na classe, `PerfilHerdadoConfig` e T015 |
| 2.5 | "Hoje" dependia do relógio do servidor, difícil de testar e sujeito a fuso | Arquitetura | `Clock` injetável em America/Sao_Paulo (D2, T002) |
| 2.6 | FK para tabela de HU maior | Arquitetura | Só `clientes`, `orcamentos` e `usuarios`, todas de HUs menores |
| 2.7 | Lembrete por push seria complexidade desproporcional | I | D3: lembrete visual, sem notificação |
| 2.8 | Princípio IV: sem cálculo monetário, mas há regras de data e ordenação | IV | Testes antes da implementação (T003 a T014) |
| 2.9 | Emoji e menção a ferramenta geradora | III e Fluxo | Varredura final: nenhuma ocorrência |
| 2.10 | Coerência com HU-05 (endereço do cliente), HU-11 e HU-15 (orçamento e status) e HU-23 (Início) | Vizinhas | Registrado em Suposições |

Conformidade: sem violação de princípio.

## Rodada 3: consolidação

- Documentos coerentes: tabela `agendamentos`, rotas `/api/agendamentos`, mensagens, regras de data, limites e situações iguais em todos os arquivos.
- Ordem das tarefas: migração e relógio, testes, validação e serviço, controlador, app.
- Sem requisito sem tarefa e sem tarefa sem arquivo de destino.
- Nenhuma decisão de negócio pendente.

## Suposições sobre HUs vizinhas

- Conferido na HU-05: `clientes` tem `nome`, `endereco` e `cidade` (ambos opcionais), `telefone` e `ativo`. Conferido na HU-11 e HU-15: `orcamentos` tem `numero`, `cliente_id` e `status`.
- Conferido na HU-23: a tela Início chama `AgendaService.proximos(int limite)`; os componentes de tela entregues aqui são ponto de uso, e o ponto de montagem exato nas telas Início e orçamento é definido nas specs delas.
- Conferido na HU-22: a agenda não está no uso offline.
- O `GenericController` e o `GenericService` do `core/` oferecem criação, edição, busca por id e a convenção de exclusão lógica.

## Decisões tomadas (recomendação adotada)

1. **Lembrete**: visual, com rótulos "Hoje" e "Amanhã" na Agenda e no Início; sem notificação push, SMS ou e-mail.
2. **Cancelar em vez de excluir**: situação cancelado, sem reativação, com filtro "Mostrar cancelados".
3. **Data e hora**: guardadas como data e hora locais (America/Sao_Paulo), sem fuso.
4. **Data anterior a hoje**: recusada na criação e quando a data muda.
5. **Conflito de horário**: aviso, sem bloqueio.
6. **Vínculo com o orçamento**: opcional; do mesmo cliente; instalação só com orçamento Aprovado.
7. **Endereço**: obrigatório, copiado do cadastro do cliente e editável.
8. **Offline**: a agenda exige conexão.

## Lacunas em aberto

Nenhuma.
