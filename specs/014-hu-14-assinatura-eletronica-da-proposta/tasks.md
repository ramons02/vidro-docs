# Tarefas: HU-14 Coletar a assinatura eletrônica na proposta

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/assinatura.md](./contracts/assinatura.md), [research.md](./research.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende da HU-13 (proposta, PDF e link) e da HU-11 (orçamento). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base da API (testes primeiro)

- [x] T001 [P] [C3] Teste do `ImagemAssinaturaValidador`: PNG válido, não PNG, acima de 200 KB, acima de 1200 x 440, imagem transparente e com menos de 50 pixels, em `vidro-api/src/test/java/br/com/artevidros/assinatura/ImagemAssinaturaValidadorTest.java` (FR-008)
- [x] T002 [P] [C3] Teste do `CodigoVerificacao`: formato em 4 grupos de 4, determinismo e mudança com qualquer entrada, em `.../assinatura/CodigoVerificacaoTest.java` (FR-004)
- [x] T003 [P] [C3] Teste do gatilho: `UPDATE` e `DELETE` em `assinaturas_proposta` falham (Testcontainers), em `.../assinatura/ImutabilidadeAssinaturaTest.java` (FR-010, SC-004)
- [x] T004 Criar `vidro-api/src/main/resources/db/migration/V14_1__criar_assinaturas_proposta.sql` e `V14_2__bloquear_alteracao_assinaturas.sql` (data-model.md)
- [x] T005 [P] Implementar `ImagemAssinaturaValidador` e `CodigoVerificacao` em `vidro-api/src/main/java/br/com/artevidros/business/propostas/assinatura/` (FR-004, FR-008)

**Ponto de verificação**: testes de validador, código e imutabilidade verdes.

## Fase 2: API (Cenários 3, 4 e 5)

### Testes primeiro

- [x] T006 [P] [C3] Teste do POST: 201 com `AssinaturaDTO`, registro com data e hora do servidor, nome do cliente, IP, aparelho, hash e código, em `vidro-api/src/test/java/br/com/artevidros/assinatura/AssinarPropostaTest.java` (FR-004, SC-003, CA-4)
- [x] T007 [P] [C3] Teste de estados: Rascunho e Recusado respondem 409; Enviado e Aprovado aceitam; segunda assinatura responde 409 "Proposta já assinada.", em `.../assinatura/EstadosAssinaturaTest.java` (FR-005)
- [x] T008 [P] [C4] Teste do PDF assinado: nova versão com `assinada = true`, texto "Assinado eletronicamente em", nome, código e imagem presentes; o link público serve a versão assinada, em `.../assinatura/PdfAssinadoTest.java` (FR-006, SC-005, CA-5)
- [x] T009 [P] [C5] Teste de que a assinatura não muda o status do orçamento, e de que `AssinaturaService.existePara(orcamentoId)` responde verdadeiro depois de assinar, para a HU-15 bloquear Recusado, em `.../assinatura/StatusInalteradoTest.java` (FR-007, FR-012)
- [x] T010 [P] [C3] Teste de atomicidade: falha na geração do PDF não grava a assinatura, em `.../assinatura/AssinaturaAtomicaTest.java` (FR-006)
- [x] T011 [P] [C3] Teste do GET: devolve o DTO sem IP, aparelho nem hash; 404 quando não assinada, e do campo `assinatura` em `/proposta`, em `.../assinatura/ConsultarAssinaturaTest.java` (FR-004)
- [x] T012 [P] Teste de segurança e log: Administrador obrigatório (inclui `ControllersProtegidosTest`) e nenhuma imagem, IP ou aparelho em log, em `.../assinatura/SegurancaAssinaturaTest.java` (FR-011, SC-006)
- [x] T013 [P] [C3] Teste de duplo envio simultâneo: apenas um registro é criado, em `.../assinatura/DuploEnvioTest.java` (FR-005)

### Implementação

- [x] T014 [P] `AssinaturaModel`, `AssinaturaRepository` (JdbcTemplate), `AssinaturaDTO` e `AssinaturaRequest`, com o método `existePara(orcamentoId)` usado pela HU-15, em `vidro-api/src/main/java/br/com/artevidros/business/propostas/assinatura/` (FR-004, FR-012)
- [x] T015 Estender `PropostaPdfGerador` (HU-13) com o bloco de assinatura (imagem, "Assinado eletronicamente em dd/mm/aaaa HH:mm", nome e código) em `vidro-api/src/main/java/br/com/artevidros/business/propostas/PropostaPdfGerador.java` (FR-006, FR-014)
- [x] T016 `AssinaturaService`: validar estado e imagem, calcular hash do documento, gravar, gerar a versão assinada do PDF, tudo em uma transação, em `.../assinatura/AssinaturaService.java` (FR-004, FR-005, FR-006, FR-008)
- [x] T017 `AssinaturaController` com `@PreAuthorize("hasRole('ADMIN')")`, captura de IP e `User-Agent`, e tratamento 400, 409 e 500 no `GlobalExceptionHandler`, em `.../assinatura/AssinaturaController.java` (FR-011)
- [x] T018 Preencher o campo `assinatura` no `PropostaDTO` da HU-13 e obter o IP do primeiro valor de `X-Forwarded-For` no `AssinaturaController` (a propriedade `server.forward-headers-strategy=framework` não resolve o IP do cliente) (FR-004, D9)

**Ponto de verificação**: `mvn test` verde; assinar por `curl` gera a versão 2 do PDF.

## Fase 3: App (Cenários 1 a 5)

### Testes primeiro

- [x] T019 [P] [C1] Teste do `AssinaturaCampo`: desenhar com eventos de ponteiro e `touch-action: none`, em `vidro-app/src/tests/proposta/AssinaturaCampo.test.tsx` (FR-001, FR-013, CA-1)
- [x] T020 [P] [C2] Teste: "Assinar" desabilitado com a área vazia; "Limpar" apaga e desabilita de novo, em `.../proposta/AssinaturaBotoes.test.tsx` (FR-002, FR-003, CA-2, CA-3)
- [x] T021 [P] [C3] Teste: tocar em "Assinar" chama a API, mostra "Assinado eletronicamente em dd/mm/aaaa HH:mm" e troca o campo pela imagem; duplo toque envia uma vez, em `.../proposta/AssinarRegistro.test.tsx` (FR-004, FR-014, CA-4)
- [x] T022 [P] [C3] Teste sem conexão: mostra "A assinatura exige conexão." e mantém o desenho, em `.../proposta/AssinarOffline.test.tsx` (FR-009)
- [x] T023 [P] [C5] Teste do atalho "Marcar como Aprovado" depois de assinar, só em Enviado, e do campo desabilitado em Rascunho, em `.../proposta/AssinaturaEstados.test.tsx` (FR-005, FR-007)
- [ ] T024 [P] [C1] Teste e2e com mouse e toque em 320, 390 e 820 px: traço sem rolar a página e sem rolagem horizontal, em `vidro-app/e2e/assinatura.spec.ts` (SC-001, SC-002, FR-013)

### Implementação

- [x] T025 [P] [C3] Cliente da API em `vidro-app/src/lib/propostas/assinaturaApi.ts` (contrato em `contracts/assinatura.md`)
- [x] T026 [C1] `AssinaturaCampo` (canvas 600 x 220, traço `#100072`, `setPointerCapture`, `touch-action: none`, botões Limpar e Assinar com alvo de 44 px, texto de aceite), portando o componente `Assinatura` do protótipo (`prototipo/components/Screens2.tsx`), em `vidro-app/src/components/proposta/AssinaturaCampo.tsx` (FR-001, FR-002, FR-003, FR-013, FR-015, CA-1, CA-2, CA-3)
- [x] T027 [C3] Registro da assinatura, estado assinado com a imagem e a frase com data e hora no fuso America/Sao_Paulo, e tratamento das mensagens de erro, em `AssinaturaCampo.tsx` e na tela da proposta `vidro-app/src/app/sistema/orcamentos/[ref]/proposta/page.tsx` (FR-004, FR-005, FR-014, CA-4)
- [x] T028 [C3] Aviso de falta de conexão preservando o desenho em `AssinaturaCampo.tsx` (FR-009)
- [x] T029 [C5] Atalho "Marcar como Aprovado" (chama a ação da HU-15) e estados Rascunho e Recusado do campo, em `proposta/page.tsx` (FR-005, FR-007)

## Fase 4: Infra e acabamento

- [ ] T030 [P] Encaminhar `X-Forwarded-For` no proxy em `vidro-infra/proxy/` e conferir que a API usa esse IP (FR-004)
- [x] T031 [P] Conferir o campo e os botões em 320, 390 e 820 px e desktop, por e2e (SC-002, FR-013)
- [ ] T031b [P] Confirmar o toque em celular real no campo e nos botões (SC-002, FR-013); segue aberto junto com T024
- [ ] T032 Executar o roteiro de `quickstart.md`, medir o tempo do registro (SC-001) e registrar no pull request
- [ ] T033 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- Testes T001 a T003 antes de T004 e T005.
- Testes T006 a T013 antes de T014 a T018; T016 depende de T005, T014 e T015 e da HU-13.
- Testes T019 a T024 antes de T025 a T029; T025 depende de T017.
- T030 antes de T032; T031 a T033 por último.

## Dependências no app

- A HU-14 no app depende da HU-15: o atalho "Marcar como Aprovado" existe sem a tela de acompanhamento, que vem na HU-15.
- A HU-14 no app depende da HU-22: sincronizar o orçamento criado offline antes de assinar; não há fila offline de assinatura.
