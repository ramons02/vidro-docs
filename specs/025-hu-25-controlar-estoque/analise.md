# Análise: HU-25 Controlar o estoque

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/estoque.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere se cada identificador aparece em `tasks.md`, mais leitura cruzada de nomes de tabelas, campos, rotas e mensagens.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 15 FR, 4 CA e 5 SC, todos presentes em `tasks.md` (sem falta) | Informativo | Nenhuma necessária |
| 1.2 | FR-003 não dizia que o movimento guarda o usuário nem o limite da observação, mas o modelo (`usuario_id`, `VARCHAR(200)`) e o contrato exigem | Média | FR-003 ampliado com usuário e limite de 200 caracteres |
| 1.3 | O contrato tem `PUT /api/estoque/{id}` e `GET /resumo`, sem tarefa nomeada | Baixa | Cobertos por T011, T012 (testes) e T019, T020 (implementação), citando FR-007 e FR-009 |
| 1.4 | A rota de inativar usa o `toggle-status` herdado do controlador genérico; a spec dizia só "inativar" | Baixa | Contrato explicita a rota herdada e T015 a inclui no teste de rotas protegidas |
| 1.5 | Mensagem de saldo insuficiente aparece em spec, contrato, quickstart e T007 com o mesmo texto | Informativo | Conferido: iguais |

Depois das conferências: todos os FR, CA e SC têm ao menos uma tarefa; 37 tarefas.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Movimentos offline gerariam conflito de saldo na sincronização, e a constituição só exige offline para a visita técnica | II | Decisão D7: estoque só online, com aviso (FR-012, T024 e T033); service worker sem cache de `/api/estoque` |
| 2.2 | Quantidades com `double` introduziriam erro de arredondamento | IV | `BigDecimal` e `NUMERIC(14,3)`; testes antes da implementação (T004 a T008) |
| 2.3 | Ler o saldo e gravar depois permitiria duas saídas negativarem o item | IV e CA-4 | Atualização atômica condicional (D4), `CHECK` no banco e teste de concorrência (T008, T014) |
| 2.4 | Item com mínimo 0 e quantidade 0 apareceria como Baixo e inflaria o aviso | I (YAGNI) | Regra D6: Baixo só com mínimo maior que zero (FR-007, T010) |
| 2.5 | Rotas herdadas do `GenericController` ignoram `@PreAuthorize` | V e arquitetura | `PerfilHerdadoConfig` da HU-01 e T015 (`ControllersProtegidosTest`) |
| 2.6 | Migração com chave estrangeira para tabela de HU maior | Arquitetura | Conferido: `V25_1` e `V25_2` só referenciam `materiais` (HU-06), `usuarios` (HU-01) e a própria HU-25; `fornecedores` é só leitura |
| 2.7 | Emoji, travessões e menção a ferramenta de geração | III e Fluxo | Varredura por script nas nove peças: nenhuma ocorrência |
| 2.8 | Coerência com HU vizinhas: a HU-26 vai ler `estoque_itens` para abater o que já existe | Coerência | Nomes `estoque_itens.material_id` e `quantidade` mantidos estáveis; HU-26 depende da HU-25 |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Documentos coerentes: tabelas, campos, rotas, mensagens e valores iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas revista: migrações e esqueleto, depois testes, depois implementação; app depois da API.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.
- Suposições sobre HU sem spec no momento da escrita (HU-06 e HU-21): tabela `materiais` com `id`, `nome`, `unidade`, `ativo` e `fornecedor_id`; tabela `fornecedores` com `id` e `nome`; unidades `m²`, `un`, `kit` e `barra`. Se as specs dessas HU usarem outros nomes, ajustar `data-model.md`, `contracts/estoque.md` e T017.
- Suposição sobre o `core`: pacote `core/exception` com `GlobalExceptionHandler` (assim na HU-01).

## Decisões tomadas (recomendação adotada)

1. **Saída manual ou automática** (item "A confirmar" da HU): saída lançada manualmente. Baixa automática pelo plano de corte aprovado fica fora; reservar material e devolver sobras adiciona complexidade sem necessidade hoje.
2. **Uso offline**: estoque só online, sem fila de sincronização.
3. **Quantidades**: `m²` com até 3 casas; `un`, `kit` e `barra` só inteiros; nunca negativas.
4. **Alerta "Baixo"**: mínimo maior que zero e quantidade menor ou igual ao mínimo.
5. **Correção de lançamento**: movimentos imutáveis; corrigir com movimento contrário e observação.
6. **Item de estoque**: um por material ativo do cadastro (HU-06); nome, unidade e fornecedor vêm do material.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

Implementa os contratos de vínculo exigidos pelas HU-05 e HU-06 (material), registrados nas tarefas T038 e T039.
