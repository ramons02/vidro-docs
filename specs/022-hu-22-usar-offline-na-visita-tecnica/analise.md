# Análise: HU-22 Usar o app offline na visita técnica

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/sincronizacao.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`; leitura cruzada de rotas, tabelas, campos e resultados entre contrato, modelo e tarefas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script (primeira passagem): CA-2 não aparecia em nenhuma tarefa (as tarefas de calculadora, clientes e rascunho não o citavam) | Alta | CA-2 incluído nos testes de clientes offline e de rascunho offline |
| 1.2 | Spec da HU-11 (escrita em paralelo) já tem `id_local`, `versao`, `atualizado_em`, numeração por sequência, `POST` idempotente e `PUT` com 409; o primeiro rascunho desta HU recriava `versao` e `id_local` em `V22_2` e duplicava a lógica de criação e edição | Alta | `V22_2` ficou só com `editado_em`; as operações da sincronização chamam o `OrcamentoService` da HU-11 em vez de reimplementar |
| 1.3 | `atualizado_em` (instante de gravação no servidor) não serve para decidir conflito: uma edição offline sincronizada tem gravação posterior à edição real | Alta | Coluna `editado_em` própria, com o horário da edição limitado ao do servidor (research D5) |
| 1.4 | O texto "Novo (local)" divergia do "Sem número" da HU-11 | Média | Unificado em "Sem número" em todos os arquivos |
| 1.5 | O 409 do `PUT` online da HU-11 resolveria conflito por regra própria, diferente da regra offline | Alta | Criado FR-025, teste T045 e tarefa T059: o 409 é reenviado pela fila e segue a mesma regra |
| 1.6 | Resposta da operação usava `totalRecalculado` e `numero` em formato diferente do `OrcamentoDTO` da HU-11 | Média | Contrato passou a usar `valorTotal`, `numeroFormatado` e `OrcamentoDTO` completo, mais `totalMudou` |
| 1.7 | A numeração de tarefas ficou fora de ordem após inclusões | Baixa | Tarefas renumeradas na ordem de aparição e dependências conferidas |

Depois das correções: todos os 25 FR, os 6 CA e os 7 SC têm ao menos uma tarefa; todas as rotas e resultados do contrato têm teste.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O service worker poderia guardar respostas de `/api/auth`, usuários ou financeiro | V | Proibido em FR-017, testado em T024 e T005 e verificado no quickstart |
| 2.2 | A base local poderia reter dados de clientes além do necessário | V (LGPD) | FR-018 e T060: só nome, telefone e endereço; sem log |
| 2.3 | Sair com fila pendente apagaria o único exemplar dos dados (não há backup) | II e Backup | FR-017 e T057: sincronizar antes ou exigir confirmação |
| 2.4 | Background Sync não existe em todos os navegadores (iOS) | II | Gatilhos por evento, abertura, visibilidade e temporizador (FR-009); Background Sync só como reforço |
| 2.5 | Duas abas sincronizando poderiam duplicar operações | II | Trava (FR-023) e idempotência por chave (FR-010), testadas em T007 e T043 |
| 2.6 | Relógio errado em um aparelho inverteria o conflito | Arquitetura | Horário da edição limitado ao do servidor (T012); risco restante aceito e mitigado pelo aviso e pela cópia descartada (FR-014) |
| 2.7 | Cálculo offline divergente do online | IV | Mesmo módulo `lib/calculo`; teste de igualdade (T026, SC-007); servidor recalcula com `BigDecimal` (T013) |
| 2.8 | FK de `sincronizacao_operacoes` para `orcamentos` | Arquitetura | Permitida: `orcamentos` é da HU-11, de número menor |
| 2.9 | Controlador novo sem proteção | V | `@PreAuthorize` na classe e `ControllersProtegidosTest` (T015) |
| 2.10 | Emoji e menção a IA | III e Fluxo | Varredura nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a complexidade do plano é exigida pelo Princípio II.

## Rodada 3: consolidação

- Nomes de tabelas, armazéns, rotas, resultados (`APLICADA`, `APLICADA_COM_AVISO`, `DESCARTADA_POR_CONFLITO`, `REJEITADA`), mensagens e limites (30 s, 5 min, 15 s, 50 operações, 5 min de tolerância) iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas: migrações e testes da API antes da implementação; testes do app antes de PWA, base local, fila e avisos; infra e verificação ao final.
- Coerência com HUs vizinhas: HU-01 (sessão guardada, "Sair"), HU-11 (orçamento, `OrcamentoLocal`, 409), HU-23 (usa o armazém `resumoInicio`) e HU-21 (cadastro de fornecedores exige conexão, FR-012).
- Suposições registradas: módulo de cálculo `vidro-app/src/lib/calculo` (HU-10) e repositório de clientes do app (HU-05) ainda sem spec no repositório quando esta foi escrita; ajustar T035 se os nomes forem outros.

## Decisões tomadas (recomendação adotada)

1. **Conflito de edição**: vale a última alteração pelo horário da edição (empate vale o servidor), com aviso nos aparelhos envolvidos.
2. **Perda silenciosa**: a versão descartada fica no aparelho até a pessoa dispensar o aviso.
3. **Escopo offline**: calculadora, consulta de clientes (somente leitura) e criar e editar rascunho; o resto exige conexão.
4. **Tecnologia**: Serwist para o service worker e IndexedDB (`idb`) para a base e a fila; sem criptografia local adicional.
5. **Número do orçamento**: só o servidor numera; offline mostra "Sem número".
6. **Valores**: o servidor recalcula com os preços atuais; o app avisa se o total mudou.
7. **Repetição de envio**: espera crescente de 30 s a 5 min; erro 4xx vira "Com erro" sem repetir sozinho.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

Reconciliação com as specs 005, 008, 011 e 016: criados o tipo `CRIAR_CLIENTE` (FR-026, T066 a T068), a base de tipologias e materiais completa (FR-027, T069) e a remoção por id. O cadastro offline de cliente deixou de ser fora do escopo, exceto para materiais e fornecedores.
