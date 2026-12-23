# Análise: HU-01 Entrar no sistema

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/auth.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: conferência cruzada por identificador (FR, CA, SC, cenários) entre spec e tarefas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | FR-008 e FR-011 não tinham tarefa | Alta | FR-008 vinculado a T030; criada T040 (teste de que não há cadastro aberto) |
| 1.2 | CA-2, CA-4 e CA-5 não eram citados nas tarefas | Média | Citados em T008, T010 e T011 |
| 1.3 | SC-001 (login em até 3 s) sem verificação | Média | Medição incluída em T038 |
| 1.4 | Tarefas usavam `US1..US4` e a spec usa `Cenário 1..4` | Baixa | Rótulos trocados para `C1..C4` |
| 1.5 | T040 apareceu antes de T016 na lista | Baixa | Reordenada e dependências atualizadas |

Depois das correções: todos os 15 FR, os 8 CA e os 5 SC têm ao menos uma tarefa.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O token de acesso fica em memória e se perde ao recarregar a página sem rede; o app cairia no login e quebraria o uso offline | II | T035 passa a exigir indicador local de sessão e uso do perfil guardado |
| 2.2 | O service worker poderia guardar respostas de `/api/auth` em cache | V | Proibido em T035 |
| 2.3 | Sair sem rede não revoga a sessão e pode apagar rascunhos não sincronizados | II | Caso de borda na spec e T034: adia a revogação e avisa sobre rascunhos pendentes |
| 2.4 | Segurança: rotas herdadas do `GenericController` ignoram `@PreAuthorize` | V e arquitetura | Já tratado por T019 e T016 (`ControllersProtegidosTest`) |
| 2.5 | 401 e 403 viram 500 sem tratamento | Arquitetura | Tratamento explícito em T018 |
| 2.6 | Mensagem de usuário desativado poderia revelar contas existentes | V | Resolvida em D6 (só com senha correta) e T010 |
| 2.7 | Princípio IV: não há cálculo, mas há regras de tempo e contagem | IV | Testes antes da implementação (T012, T013) |
| 2.8 | Emoji e menção a IA | III e Fluxo | Verificado por varredura nos arquivos desta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Documentos coerentes: nomes de tabelas, campos, rotas, mensagens e valores (5 tentativas, 15 min, 15 min de token de acesso, 12 h, 30 dias) iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem de dependências das tarefas revista: testes antes da implementação; projetos criados antes do código.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.
- Restam apenas decisões de negócio e dados que dependem dos donos ou de definição do projeto.

## Decisões tomadas (recomendação adotada)

1. **Tentativas e bloqueio** (FR-009): 5 tentativas erradas seguidas bloqueiam por 15 minutos.
2. **Duração da sessão** (FR-010): token de acesso de 15 minutos; renovação de 12 horas sem "Manter conectado" e de 30 dias com ele.
3. **Pacote e `groupId` da API**: `br.com.artevidros`.
4. **HTTPS e domínio**: proxy HTTPS único na `vidro-infra`, com app e API na mesma origem (`/api`); o domínio será definido na especificação da infra.
5. **Administrador inicial**: a carga inicial da API cria somente o administrador padrão `admin@artevidros.com` (e-mail configurável por `ADMIN_INICIAL_EMAIL`), com senha provisória vinda obrigatoriamente de `ADMIN_INICIAL_SENHA`, fora do git; a HU-02 força a troca no primeiro acesso. Os dois donos criam os seus logins pela tela da HU-04. Recomendação de segurança: depois que os donos criarem os seus logins, desativem o `admin@artevidros.com` na tela de usuários, porque o e-mail é previsível.

## Lacunas em aberto

Nenhuma. Os valores acima podem ser ajustados pelos donos sem mudar a estrutura.

## Alinhamento entre HUs (2026-12-23)

Reconciliação com as HU-02 e HU-04: provisória vence em 7 dias (HU-02, coluna `senha_provisoria_expira_em` na migração `V2_1`); a claim `TROCA_SENHA` vira a autoridade `ROLE_TROCA_SENHA`; o filtro JWT consulta o usuário a cada requisição, então desativar vale na hora (HU-04), e não só na próxima renovação.
