# Análise: HU-07 Configurar linhas de alumínio

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/linhas-aluminio.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os identificadores FR, CA e SC da `spec.md` e confere a presença de cada um em `tasks.md`, mais a conferência manual de nomes de tabela, campos, rotas e mensagens entre os documentos.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 14 FR, 5 CA e 5 SC, todos citados em `tasks.md`; todos os cenários (C1 a C3) têm tarefa de teste e de implementação | Informativa | Nenhuma necessária |
| 1.2 | FR-007 (orçamentos enviados não mudam) não pode ser testado só nesta HU, porque a cópia dos parâmetros é feita na HU-12 e na HU-13 | Média | T007 testa o que cabe a esta HU (valores novos devolvidos, sem versionamento, data de alteração) e a regra fica registrada como requisito cruzado (spec FR-007, research D5, plano, Riscos) |
| 1.3 | CA-5 pede oferecer inativar "quando a linha está em uso", mas o uso depende de tabelas de HU de número maior (tipologias, itens de orçamento) | Alta | Decisão D4: sem exclusão física; "Remover" sempre abre a inativação (FR-008, FR-009, T015) |
| 1.4 | Rota de status conferida entre contrato, tarefas e testes: `PATCH /api/linhas-aluminio/{id}/toggle-status`, igual à rota herdada citada na HU-01 | Informativa | Sem divergência |
| 1.5 | A migração tem `data_hora_atualizacao`, que não existe no `BaseModel` da HU-01 | Baixa | Campo mantido só em `LinhaAluminioModel` (data-model.md) e coberto por T007 |

Depois das correções: sem requisito sem tarefa e sem tarefa sem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A visita técnica precisa das linhas sem rede (rascunho de esquadria, prévia de tipologia) | II | FR-012, D7, T019 e T023: lista ativa em cache local; alteração exige conexão |
| 2.2 | Valores em `double` seriam um risco de arredondamento | IV | `NUMERIC` e `BigDecimal`; escala rejeitada em vez de arredondada (D2); SC-004 e T004 |
| 2.3 | Valores de linha nunca podem estar fixos no código nem em migração | IV | FR-010; a migração não carrega dados (data-model.md) |
| 2.4 | Rotas herdadas do controlador genérico ignorariam `@PreAuthorize` | V e arquitetura | `PerfilHerdadoConfig` da HU-01; T009 e T014 |
| 2.5 | `DELETE` herdado do `GenericController` poderia apagar linhas | Arquitetura | T015 e teste T008 exigem 405 |
| 2.6 | Migração sem FK para tabela de HU maior | Convenção | `V7_1` não tem FK; a FK da tipologia para a linha entra na `V8_1` (HU-08) |
| 2.7 | Vizinhas: HU-09 e HU-12 consomem `GET /api/linhas-aluminio?somenteAtivas=true`; HU-08 mostra as linhas no filtro Alumínio | Coerência | Rota e DTO descritos no contrato e usados nas specs 008 a 010 |
| 2.8 | Leitura das specs vizinhas (011, 012, 022): a HU-11 trafega decimais como string (`"2548.86"`) e a base de sincronização da HU-22 traz `precoMetro` como string; o contrato desta HU usava número JSON, que no app passaria por ponto flutuante | IV e coerência | Contrato e DTO passam a usar string decimal com ponto (contracts/linhas-aluminio.md, research D2) |
| 2.9 | A HU-22 já define o banco `vidro-offline` com o armazém `linhas` e a base baixada por `GET /api/sincronizacao/base`; esta HU criaria um cache paralelo | Coerência | T023 e research D7 passam a ser um adaptador de leitura sobre o armazém `linhas` da HU-22, sem segundo banco |
| 2.10 | A HU-12 (spec 012) usa a regra de precedência "valores da tipologia valem só com a linha da própria tipologia" e guarda snapshot no item | Coerência | Compatível com FR-007 e D5; nenhuma mudança nesta HU |
| 2.11 | Texto: emoji, travessões e hifens duplos | III e Fluxo | Varredura por script nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: tabela `linhas_aluminio`, campos `preco_metro`, `trespasse_cm`, `desconto_altura_cm`, DTO com `precoMetro`, `trespasseCm`, `descontoAlturaCm`, rota `/api/linhas-aluminio`.
- Mensagens literais da spec idênticas às do contrato, do quickstart e dos testes das tarefas.
- Ordem das tarefas: migração e módulo, testes, implementação, app com testes antes, acabamento.
- Suposições sobre outras HU: a HU-01 entrega `core/`, segurança, `ControllersProtegidosTest` e o app base; a HU-06 pode já ter criado `lib/decimal.ts` (reaproveitar); a HU-22 entrega o banco `vidro-offline` e a sincronização das linhas (o contrato de `/api/sincronizacao/base` já lista `linhas` com os mesmos nomes de campo). Nenhuma outra dependência.

## Decisões tomadas (recomendação adotada)

1. **Limites dos campos**: nome de 1 a 80 caracteres; preço maior que zero e até 99.999,99 com 2 casas; trespasse e desconto de 0 a 99,9 cm com 1 casa. Casas a mais são recusadas, não arredondadas.
2. **Nome único**: sem diferenciar maiúsculas e minúsculas, valendo também para linhas inativas.
3. **Remover é inativar**: não existe exclusão física; "Remover" abre a confirmação de inativação e há "Reativar" (CA-5).
4. **Congelar valores em orçamentos enviados**: a linha não tem histórico; a HU-12 e a HU-13 copiam os parâmetros no item no envio, e o rascunho usa os valores atuais (CA-4).
5. **Edição simultânea**: vale a última gravação, sem controle de versão.
6. **Sem carga inicial**: os três exemplos do protótipo servem para testes; os valores reais são cadastrados pelos donos.
7. **Offline**: lista de ativas consultável sem rede pelo armazém `linhas` da HU-22; cadastrar, editar e inativar exigem conexão.
8. **Formato dos decimais na API**: string com ponto, igual à HU-11 e à base de sincronização da HU-22.

## Lacunas em aberto

Nenhuma. Os valores reais das linhas serão cadastrados pelos donos pela tela, sem mudar a especificação.
