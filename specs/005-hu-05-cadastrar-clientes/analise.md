# Análise: HU-05 Cadastrar clientes

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/clientes.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os identificadores FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`, mais leitura cruzada com as specs já escritas das HU-11 e HU-22.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: os 16 FR, 6 CA e 5 SC aparecem em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | O plano citava T023 como teste de normalização do app; o correto é T018 (T023 é teste de remoção) | Média | Plano corrigido |
| 1.3 | A spec e T034 diziam que o módulo de clientes seguia nomes "assumidos" pela HU-22, mas a HU-22 define `vidro-app/src/lib/offline/repositorios.ts` | Média | Spec (premissas) e T034 passam a usar esse caminho como base do `repositorioClientes.ts` |
| 1.4 | O CA-4 (WhatsApp) só estava coberto por teste do app (T021); o link depende de telefone normalizado na API | Baixa | FR-004 e T006 cobrem a guarda só de dígitos; T021 cobre o link |
| 1.5 | A HU-11 já exige FK `orcamentos.cliente_id` para `clientes`; a migração `V5_1` não pode conter FK para tabela de HU maior | Informativo | `V5_1` sem FK (conferido); a FK fica em `V11_1` |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa e cada tarefa tem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O texto da HU-05 pede cadastro offline, mas a spec da HU-22 deixa "cadastro offline de clientes" fora do escopo e só prevê consulta (CA-2 dela) | II e coerência com HU vizinha | Decisão D7: cadastro novo offline por fila (`CRIAR_CLIENTE`); edição, desativação e remoção exigem conexão. Impacto registrado abaixo para a HU-22 |
| 2.2 | A base local da HU-22 guarda nome, telefone e endereço, sem cidade, mas a lista da HU-05 exibe a cidade | II e V | Pedido à HU-22 para guardar também `cidade`; e-mail NÃO vai para a base local (FR-013) |
| 2.3 | Dados pessoais poderiam ir para log, para cache do service worker ou ficar no aparelho depois de sair | V e LGPD | FR-013, FR-014 e FR-016; T012, T036 |
| 2.4 | A convenção de exclusão lógica por `ativo` colide com a necessidade de apagar dado pessoal coletado por engano | V e arquitetura | Exceção justificada na D5: remoção física só sem vínculo; com vínculo, só desativar |
| 2.5 | Histórico e vínculo dependem de orçamentos (HU-11) e obras (HU-19) de número maior; sem contrato, a HU-05 teria FK ou consulta a tabela inexistente | Arquitetura | Interfaces `VinculoClienteVerificador` e `HistoricoClienteFonte` (T003); a HU-05 não tem FK nem consulta a tabelas futuras |
| 2.6 | A busca sem acento sem a extensão `unaccent` poderia divergir entre servidor e aparelho | II | `nome_busca` calculado em Java e `normalizarBusca.ts` com os mesmos casos de teste (T004 e T018) |
| 2.7 | Reenvio da fila poderia duplicar o cliente | II | `id_local` único e resposta 200 idempotente (FR-012, T008, T031, SC-005) |
| 2.8 | Rotas herdadas do `GenericController` ignoram `@PreAuthorize` | V | `PerfilHerdadoConfig` (HU-01) e T013 |
| 2.9 | Princípio IV: sem cálculo; há normalização e regras de remoção | IV | Testes antes da implementação (T004 a T011) |
| 2.10 | Emoji e assinaturas automáticas | III e Fluxo | Verificado por varredura: nenhuma ocorrência |

Conformidade: sem violação de princípio; a única exceção à convenção (remoção física) está justificada.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: tabela `clientes`, `V5_1__criar_clientes.sql`, `ClienteController`, `VinculoClienteVerificador`, `HistoricoClienteFonte`, `CRIAR_CLIENTE`, `idLocal`, mensagens e limites (120, 200, 80, 10 ou 11 dígitos, 500 clientes).
- Compatibilidade com a HU-11: `clientes.id` é `BIGINT`, o cliente inativo some da escolha de cliente, e o rascunho já ligado a um cliente inativo mantém o nome (comportamento descrito na spec da HU-11).
- Ordem das tarefas revista: migração, contratos, testes da API, implementação, testes do app, implementação, offline, acabamento.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Dados do cliente**: só nome (obrigatório), telefone, e-mail, endereço e cidade (FR-003).
2. **Telefone**: só dígitos, 10 ou 11; formatado na tela (FR-004).
3. **Duplicidade**: nomes e telefones repetidos são permitidos (premissas).
4. **Remover e desativar**: remover só sem vínculo e de forma definitiva; com vínculo, recusa e oferece desativar (FR-008 e FR-009).
5. **Uso offline**: consulta e cadastro novo offline por fila; edição, desativação e remoção online (FR-011).
6. **Lista sem paginação** até 500 clientes (premissas).

## Suposições e impactos sobre HUs vizinhas

- HU-22: a remoção física (sem vínculo) não deixa marca para a sincronização incremental (`desde`); a base deve devolver a lista de ids ativos de clientes (ou outro mecanismo equivalente) para o app descartar os removidos. A mesma necessidade vale para materiais (HU-06).
- HU-22: precisa do tipo de operação `CRIAR_CLIENTE` (corpo igual ao `POST /api/clientes`, com `idLocal`), do armazém `clientes` com `pendente` e `idLocal`, de `cidade` na base local e da ordem da fila (cliente antes do orçamento que o usa). Hoje a spec da HU-22 deixa o cadastro offline de clientes fora do escopo e limita o tipo da fila a orçamentos.
- HU-11: deve implementar `VinculoClienteVerificador` e `HistoricoClienteFonte` para orçamentos, manter a FK `orcamentos.cliente_id` em `V11_1` e, se o rascunho offline apontar para cliente criado offline, aceitar uma referência por `idLocal`.
- HU-19: implementa os mesmos dois contratos para obras.
- HU-01: sair apaga a base local de clientes (já previsto no armazenamento da HU-22).

## Lacunas em aberto

Nenhuma. Os impactos acima precisam ser absorvidos nas specs das HU-11, HU-19 e HU-22 quando elas forem revisadas; não bloqueiam a HU-05.
