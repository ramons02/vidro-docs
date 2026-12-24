# Tarefas: HU-28

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/projeto-3d.md](./contracts/projeto-3d.md)
`BR` = `vidro-api/src/main/java/br/com/artevidros`, `TS` = `vidro-api/src/test/java/br/com/artevidros`, `APP` = `vidro-app/src`. Testes antes da implementação.

## Fase 1: Link e página (Cenários 3 e 5)

- [x] T001 Migrações em `vidro-api/src/main/resources/db/migration/`, com número maior que o da última aplicada (FR-001, FR-008)
- [x] T002 [P] [C3] Testes de token, um vigente, não recriar, 404 uniforme, dados expostos, cabeçalhos e log, em `TS/projeto3d/` (FR-001, FR-007, FR-013, FR-014, SC-002, CA-4)
- [x] T003 [C3] Link, controladores, `SecurityConfig` e `ControllersProtegidosTest` em `BR/business/projeto3d/` (FR-001, FR-005, FR-012, FR-016)
- [ ] T004 [P] [C3] Testes e `montarModelo` em `APP/lib/projeto3d/modelo.ts` (FR-005)
- [ ] T005 [C3] Página `APP/app/3d/[token]/page.tsx` e visualizador com `three`, seletor de item, sem WebGL, sem cache (FR-005, FR-006, FR-014, FR-017, CA-5, SC-001)

## Fase 2: QR Code e WhatsApp (Cenários 1 e 2)

- [x] T006 [P] [C1] Testes do QR Code na tela e no PDF, do PDF guardado no envio e da mensagem, decodificando com ZXing (FR-002, FR-003, FR-004, CA-1 a CA-3, SC-003)
- [x] T007 [C1] ZXing no `vidro-api/pom.xml`, `QrCodeService`, `PropostaPdfGerador` e `PropostaService.primeiroEnvio` criando o link antes do PDF (FR-002, FR-003)
- [x] T008 [C2] `MensagemWhatsapp` com a linha "Veja em 3D:" (FR-004)
- [ ] T009 [C1] QR Code e botões de desativar e gerar novo na proposta do app, com o aviso sobre PDF antigo (FR-002, FR-012)

## Fase 3: Ambiente (Cenário 4)

- [x] T010 [P] [C4] Testes de envio da foto: tipo real, tamanho, metadados removidos, exclusão, posição e item de outro orçamento (FR-008, FR-009, FR-010, SC-005)
- [x] T011 [C4] Serviço da foto e da posição, exclusão em `ArmazenamentoArquivos`, limite de upload em `application.properties`, leitura pública da foto (FR-008, FR-009, FR-010, FR-013)
- [ ] T012 [C4] Tela de posicionamento no app: reduzir e orientar a imagem, aviso, escolher item, arrastar, tamanho, rotação, giro e salvar (FR-008, FR-010, FR-015)
- [ ] T013 [C4] "Ver no ambiente" na página pública, com teste de posição relativa em várias larguras (FR-011, CA-6, CA-7, SC-004)

## Fase 4: Infra e acabamento

- [ ] T014 Em `vidro-infra/producao/compose.yaml`: `ARTE_VIDROS_URL_PUBLICA`, volume para `ARTE_VIDROS_ARQUIVOS` com dono do usuário 10001; proxy sem registrar o caminho das rotas com token (FR-014)
- [ ] T015 e2e em 320, 390 e 820 px (FR-018)
- [ ] T016 Executar o `quickstart.md` e abrir os pull requests
