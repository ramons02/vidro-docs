# Tarefas: HU-32

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/privacidade.md](./contracts/privacidade.md), [research.md](./research.md)
**Formato**: `[ID] [P] [Cn] descrição`. Testes antes da implementação. `BR` = `vidro-api/src/main/java/br/com/artevidros`, `TS` = `vidro-api/src/test/java/br/com/artevidros`, `APP` = `vidro-app/src`, `INFRA` = `vidro-infra`, `DOCS` = `vidro-docs`.
Repositórios: **API** (T001 a T034), **APP** (T035 a T047), **INFRA** (T048 a T053), **DOCS** (T054 a T056), **Fechamento** (T057 a T060).

## Fase 1: Base de cifra (API)

- [x] T001 [P] Testes de `CifradorCampo`: `indices` com chave atual e anterior, `cifrarBytes` e `decifrarBytes`, `idChave`, valor adulterado sem vazar conteúdo, chave desconhecida (FR-005, FR-010, FR-015) em `TS/core/seguranca/CifradorCampoTest.java`
- [x] T002 Ampliar `BR/core/seguranca/CifradorCampo.java` com `indices`, bytes e `idChave` (FR-010)
- [x] T003 [P] Teste do canário: sobe com a chave certa, recusa com a errada ou ausente (FR-011) em `TS/core/seguranca/CanarioTest.java`
- [x] T004 `BR/core/seguranca/VerificadorChave.java`: lê e grava o canário em `lgpd_controle` na subida (FR-011)
- [x] T005 [P] Teste do filtro `no-store` e do erro sem valor; filtro em `BR/core/seguranca/SemCacheFilter.java` e ajuste de `GlobalExceptionHandler` (FR-014, FR-015)
- [x] T006 [P] Teste com captura de logs e sentinelas em todos os fluxos do inventário e nas violações de unicidade (FR-013, SC-006) em `TS/seguranca/LogsSemDadosPessoaisTest.java`

## Fase 2: Migrações (C1 e C2)

- [x] T007 (numerada `V34_1` a `V34_5`, pois a HU-31 já usou `V33_1`) Criar `V33_1` e `V33_2` (expandir) e `V33_4` (controle e solicitações) em `vidro-api/src/main/resources/db/migration/`, com teste de que os dados existentes continuam abrindo (FR-009)
- [x] T008 [P] Teste do gatilho: só as colunas cifradas mudam, `DELETE` e demais colunas barrados (FR-005, caso de borda) em `TS/assinatura/GatilhoAssinaturaTest.java`
- [x] T009 `V33_3` (gatilho de `assinaturas_proposta`) (D6)

## Fase 3: Repositórios do inventário (C1)

- [x] T010 [C1] Testes de ida e volta e de ausência em claro por tabela do inventário, com sentinelas (FR-001, SC-001, SC-002) em `TS/seguranca/InventarioCifradoTest.java`
- [x] T011 [C1] Clientes: `ClienteRepositoryImpl` grava nos dois formatos, lê cifrado com reserva, índices de nome, telefone e e-mail (FR-001, FR-005)
- [x] T012 [C1] Usuários: `UsuarioRepositoryImpl` com `email_cif` e `email_idx`, `buscarPorEmail` por índice com `IN` das chaves (FR-005, FR-010); conferir `AuthService` e `RecuperacaoSenhaPedido`
- [x] T013 [C1] [P] Fornecedores, agendamentos, contratos, recibos, assinaturas, entregas, orçamentos, lançamentos, vendas externas e sincronização: gravar nos dois, ler cifrado (FR-001, D12)
- [x] T014 [C1] Retenção de 30 dias de `sincronizacao_operacoes.resposta` (D12)
- [x] T015 [C1] Busca por POST em `BR/business/clientes/`, nome em memória sobre decifrado, demais por índice; rota antiga responde 410 (FR-006, SC-005, D4, D5)
- [x] T016 [C1] Máscaras nos DTOs de lista e detalhe, e `GET /api/clientes/{id}/documento` (FR-007, FR-008)
- [x] T017 [C1] Conferir que HU-29 (resumo fiscal), propostas, contratos e recibos usam o dado completo no servidor (FR-008)

## Fase 4: Arquivos (C1)

- [x] T018 [C1] [P] Teste de arquivo cifrado, formato antigo legível, gravação atômica, hash do conteúdo original (FR-004) em `TS/propostas/ArmazenamentoCifradoTest.java`
- [x] T019 [C1] `BR/business/propostas/ArmazenamentoArquivos.java` com cabeçalho `AVC1`; usar em PDFs e fotos do 3D (FR-004)

## Fase 5: Comandos de migração e troca (C2 e C3)

- [x] T020 [C2] Testes: preencher idempotente e retomável, trava, verificação com divergência proposital, carga de 10.000 (FR-009, SC-003) em `TS/privacidade/MigracaoLgpdTest.java`
- [x] T021 [C2] `BR/business/privacidade/MigracaoLgpdRunner.java` com `preencher` e `verificar`, relatório só com contagens (FR-009, D3)
- [x] T022 [C3] Testes da troca de chave: login e busca antes, durante e depois; nenhum valor com a chave antiga (FR-010, SC-004) em `TS/privacidade/TrocaChaveTest.java`
- [x] T023 [C3] Comando `regravar` (valores, arquivos e índices), com trava e retomada (FR-010)
- [x] T024 [C2] Contração `V34_6` em `db/migration` (versão final): em banco vazio roda sozinha, sem exigir `VERIFICADO`; em banco com dado em claro recusa rodar (só segue com fase `VERIFICADO` e sem linha em claro sem par cifrado); as colunas cifradas mantêm o sufixo `_cif`. Teste de que nada em claro resta em `ContracaoLgpdTest` e `SemClaroAposFluxosTest` (FR-005, SC-001)

## Fase 6: Privacidade e titular (C6)

- [x] T025 [C6] Testes das rotas de `contracts/privacidade.md`: autorização, solicitações, relatório, eliminação com e sem vínculo, retenção, remoção à base incremental (FR-018 a FR-021, FR-023, SC-007)
- [x] T026 [C6] Módulo `BR/business/privacidade/` pelo padrão da arquitetura: situação, solicitações, relatório de acesso (FR-018, FR-021)
- [x] T027 [C6] Eliminação e anonimização de cliente e fornecedor, com `reter_ate` parametrizado (FR-020, D9)
- [x] T028 [C6] Aviso de correção com `documentosJaEmitidos` (FR-019)
- [x] T029 [C6] Aviso de privacidade nos PDFs de proposta e contrato (FR-022)
- [x] T030 Atualizar `TS/ControllersProtegidosTest.java` (FR-023)

## Fase 7: Fechamento da API

- [x] T031 Parâmetro de retenção fiscal em `application.properties` (D9) e texto do canário fora do git
- [x] T032 Conferir `application.properties` e logging: sem SQL com parâmetros, sem `request details` (FR-013)
- [x] T033 `mvn test`
- [x] T034 Abrir os pull requests da API (lançamentos A e C em PRs separados)

## Fase 8: App (C4, C5, C6)

- [x] T035 [P] [C4] Testes: busca por POST, listas mascaradas, "Mostrar" documento sem cache (FR-006, FR-007) em `APP/tests/`
- [x] T036 [C4] `APP/lib/clientes/api.ts`, `ClienteForm.tsx`, `ClienteDetalhe.tsx`, lista de clientes e fornecedores (FR-006, FR-007)
- [x] T037 [P] [C5] Testes da base local cifrada: campos pessoais cifrados no IndexedDB e no espelho, sentinelas (FR-016, SC-006)
- [x] T038 [C5] `APP/lib/offline/db.ts` e armazéns de clientes, orçamentos, agenda e propostas: WebCrypto AES-GCM por campo, chave não extraível (FR-016, D10) Feito por registro de cada armazém com dado pessoal, não campo a campo.
- [x] T039 [C5] `APP/lib/auth/sessao.ts`: perfil sem e-mail em `localStorage` (FR-016)
- [x] T040 [P] [C5] Testes da saída: limpeza total, aviso de pendências, troca de usuário, 30 dias sem uso (FR-017)
- [x] T041 [C5] Saída com limpeza de IndexedDB, caches e `localStorage`, e confirmação com pendências (FR-017)
- [x] T042 [C5] Migração da base local existente (descartar cópia e baixar de novo, preservando a fila) (D10)
- [x] T043 [C5] `APP/../public/sw.js`: `VERSAO` para `v2`; teste de que `/api` e telas sensíveis seguem fora do cache e de que as telas guardadas não trazem dado de cliente (FR-014, D11)
- [x] T044 [C6] Tela "Mais, Privacidade": situação da chave (id), pedidos abertos com prazo, registrar pedido, relatório, eliminação com confirmação (FR-018, FR-020, FR-021, FR-024)
- [x] T045 [C6] Aviso de correção ao editar cliente ou fornecedor com documentos emitidos (FR-019)
- [x] T046 e2e em 320, 390 e 820 px: busca, máscara, sair com pendência offline, privacidade (FR-024)
- [x] T047 `npm test`, `typecheck`, `build`; abrir os pull requests do app

## Fase 9: Infra (C3)

- [x] T048 [P] Teste em `INFRA/producao/testes/` de que a chave não aparece em imagem, log ou compose, e de que `gravar-env.sh` exige `ARTE_VIDROS_CHAVE_DADOS` com 32 caracteres ou mais (FR-012)
- [x] T049 `INFRA/env/producao.env.example`, `INFRA/.env.exemplo` e `gravar-env.sh`: variáveis da chave e da anterior, sem valor
- [x] T050 PostgreSQL: `log_statement=none`, sem `log_min_duration_statement` com parâmetros, nível de erro sem `DETAIL` de valores (FR-013, D13)
- [x] T051 `INFRA/proxy/Caddyfile` e `vps/caddy/artevidros.caddy`: log sem query string e sem IP na rota pública da proposta, com retenção curta (FR-013, D13)
- [x] T052 `INFRA/producao/lgpd.sh`: roteiro dos comandos `preencher`, `verificar` e `regravar` e do ensaio de guarda, com confirmação e sem eco de valores
- [x] T053 `INFRA/scripts/verificar.sh`: conferir os itens acima; abrir o pull request

## Fase 10: Documentação

- [ ] T054 [P] `DOCS`: nota de "campos cifrados conforme a 032" nas specs 005, 010, 014, 018, 020, 021, 022, 027 e 030, e o índice de HUs
- [ ] T055 `DOCS`: procedimento de guarda e troca de chave no README e no quickstart, e o texto-modelo de aviso de privacidade
- [ ] T056 `DOCS`: marcar HU-32 como `Implementada` ao mesclar

## Fase 11: Ensaios e lançamento

- [x] T057 Ensaio de migração em carga sintética (SC-001, SC-003) e registro do resultado: `MigracaoLgpdTest` (10.000 clientes) segue como ferramenta do caminho legado; a produção nova não migra dados
- [ ] T058 Ensaio de troca de chave em carga sintética (SC-004) e ensaio de guarda (FR-012): a troca de chave (`regravar`) continua válida; o ensaio de guarda é feito antes do primeiro dado real
- [x] T059 Substituída (decisão: a produção nasce vazia, sem passos de transição): não há lançamento A, `preencher`, `verificar`, observação de 7 dias nem cópia única. A versão final sobe direto em banco vazio com a `V34_6` aplicada pelo Flyway. Os passos antigos valem só para banco legado com dado em claro (plan.md)
- [ ] T060 Executar o `quickstart.md` completo em banco novo (login, cadastro, proposta, contrato, recibo, assinatura, agendamento, sincronização) e abrir os pull requests restantes

> Legenda: `[ ]` pendente. Dependências: T002 antes de T011 a T013; T007 e T009 antes de T010; T021 antes de T023; T059 substituída pela decisão de produção nascer vazia.
