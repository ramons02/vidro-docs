# Tarefas: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/propostas.md](./contracts/propostas.md), [research.md](./research.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende das HUs 11 e 12 (orçamento e itens) e 05 (cliente e telefone). Os caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base da API (testes primeiro)

- [x] T001 [P] [C3] Teste de `TelefoneWhatsapp`: 11, 10, 12 e 13 dígitos, prefixo 55, 9 dígitos inválido e vazio, em `vidro-api/src/test/java/br/com/artevidros/propostas/TelefoneWhatsappTest.java` (FR-007)
- [x] T002 [P] [C3] Teste de `MensagemWhatsapp` com o texto exato e a URL codificada, em `.../propostas/MensagemWhatsappTest.java` (FR-003, FR-016)
- [x] T003 [P] [C3] Teste da data de validade: envio em 23/12/2026 com 15 dias dá 07/01/2027, e virada de dia no fuso America/Sao_Paulo, em `.../propostas/ValidadeTest.java` (FR-011)
- [x] T004 [P] [C2] Teste de `PropostaPdfGerador` com `PDFTextStripper`: número, cliente, itens de vidro e esquadria, instalação, total, validade, slogan, logo como imagem, ausência de telefone, e-mail e endereço, em `.../propostas/PropostaPdfGeradorTest.java` (FR-001, FR-002, FR-012, FR-015, SC-005, CA-1, CA-2)
- [x] T005 [P] [C2] Teste do aviso "Rascunho: valores sujeitos a alteração" no PDF de Rascunho e do PDF de Enviado sem o aviso, em `.../propostas/PdfRascunhoTest.java` (FR-002)
- [x] T006 Criar `vidro-api/src/main/resources/db/migration/V13_1__acrescentar_envio_ao_orcamento.sql` (data-model.md)
- [x] T007 Criar `.../db/migration/V13_2__criar_propostas_pdf.sql` e `V13_3__criar_proposta_links.sql` (data-model.md)
- [x] T008 [P] Implementar `TelefoneWhatsapp`, `MensagemWhatsapp` e o cálculo da validade em `vidro-api/src/main/java/br/com/artevidros/business/propostas/` (FR-007, FR-011, FR-016)
- [x] T009 [P] Copiar a logo oficial para `vidro-api/src/main/resources/pdf/logo.png` e implementar `PropostaPdfGerador` com PDFBox 3 (A4, cores `#100072` e `#27B4D8`, Helvetica) (FR-001, FR-002, FR-012, FR-015)
- [x] T010 [P] `ArmazenamentoArquivos` (gravar, ler e regenerar PDF por `ARTE_VIDROS_ARQUIVOS`, hash SHA-256) em `.../propostas/ArmazenamentoArquivos.java` (FR-009)

**Ponto de verificação**: testes de telefone, mensagem, validade e PDF verdes.

## Fase 2: Envio, link e controladores (Cenários 1, 2, 3, 4 e 5)

### Testes primeiro

- [x] T011 [P] [C1] Teste de `GET /api/orcamentos/{id}/proposta`: conteúdo do `PropostaDTO` com validade textual antes e depois do envio, em `vidro-api/src/test/java/br/com/artevidros/propostas/PropostaDtoTest.java` (FR-001, CA-1)
- [x] T012 [P] [C3] Teste do envio: Rascunho vira Enviado, congela, grava `enviado_em` e `valido_ate`, cria PDF v1 e link, devolve `urlWhatsapp`, em `.../propostas/EnviarPropostaTest.java` (FR-003, FR-004, CA-3, CA-4)
- [x] T013 [P] [C3] Teste das pré-condições: sem item, total zero, cliente inativo, sem telefone, telefone inválido, Recusado e orçamento inexistente no servidor, em `.../propostas/PreCondicoesEnvioTest.java` (FR-006)
- [x] T014 [P] [C3] Teste de atomicidade: falha no gerador de PDF mantém Rascunho e sem congelar, em `.../propostas/EnvioAtomicoTest.java` (FR-014)
- [x] T015 [P] [C5] Teste de reenvio e de duplo toque: mesmo link e mesmo PDF, status inalterado, em `.../propostas/ReenvioTest.java` (FR-010)
- [x] T016 [P] [C3] Teste do congelamento: mudar preço de material depois do envio não altera PDF nem proposta, em `.../propostas/PropostaCongeladaTest.java` (FR-004, SC-005)
- [x] T017 [P] [C3] Teste do link público: 200 com PDF e cabeçalhos `no-store` e `noindex`; 404 uniforme para inexistente, expirado e revogado, em `.../propostas/PropostaPublicaTest.java` (FR-008, SC-004)
- [x] T018 [P] [C3] Teste de arquivo ausente: o PDF é regenerado com os mesmos valores, em `.../propostas/RegenerarPdfTest.java` (FR-009)
- [x] T019 [P] Teste de segurança e log: rotas autenticadas exigem Administrador, `PUBLICOS` contém só o controlador público no `ControllersProtegidosTest`, e token, telefone e nome do cliente não aparecem em log, em `.../propostas/SegurancaPropostaTest.java` (FR-013, FR-015, SC-006)

### Implementação

- [x] T020 [P] `PropostaPdfModel`, `PropostaLinkModel` e `PropostaRepository` (JdbcTemplate) em `vidro-api/src/main/java/br/com/artevidros/business/propostas/` (FR-009)
- [x] T021 `PropostaService`: montar `PropostaDTO`, transação de envio (congelar, status, validade, PDF, link), reenvio e regeneração (FR-004, FR-006, FR-009, FR-010, FR-014)
- [x] T022 `PropostaController` com `@PreAuthorize("hasRole('ADMIN')")`: `GET /proposta`, `GET /proposta.pdf` e `POST /enviar` (FR-002, FR-003, FR-013)
- [x] T023 `PropostaPublicaController` em `.../propostas/publico/` com `GET /api/publico/propostas/{token}`, 404 uniforme e cabeçalhos de segurança; liberar a rota no `SecurityConfig` e em `PUBLICOS` (FR-008, FR-013)
- [x] T024 Parâmetros `arte-vidros.arquivos.diretorio` e `arte-vidros.url-publica` em `vidro-api/src/main/resources/application.properties` e evitar registro do caminho da rota pública no log da API (FR-008)

**Ponto de verificação**: `mvn test` verde; `POST /enviar` devolve a URL do WhatsApp por `curl`.

## Fase 3: App (Cenários 1 a 5)

### Testes primeiro

- [x] T025 [P] [C1] Teste da `PropostaFolha`: logo, número, validade, cliente, itens, instalação e total, em `vidro-app/src/tests/proposta/PropostaFolha.test.tsx` (FR-001, CA-1)
- [x] T026 [P] [C2] Teste do botão "Gerar PDF": busca o PDF autenticado e abre o arquivo, em `.../proposta/GerarPdf.test.tsx` (FR-002, CA-2)
- [x] T027 [P] [C3] Teste do botão "Enviar por WhatsApp": chama `/enviar`, abre `urlWhatsapp`, mostra "Abrir WhatsApp" se o pop-up falhar e desabilita no duplo toque, em `.../proposta/EnviarWhatsapp.test.tsx` (FR-003, CA-3, CA-4)
- [x] T028 [P] [C4] Teste sem conexão: mostra o aviso e não chama a API, status segue Rascunho, em `.../proposta/EnviarOffline.test.tsx` (FR-005, SC-003, CA-5)
- [x] T029 [P] [C5] Teste do "Reenviar por WhatsApp" para Enviado e Aprovado e da ausência do envio em Recusado, em `.../proposta/Reenviar.test.tsx` (FR-010, FR-006)
- [x] T030 [P] [C1] Teste e2e de cobertura em 320, 390 e 820 px, sem rolagem horizontal, em `vidro-app/e2e/proposta-layout.spec.ts` (SC-002)

### Implementação

- [x] T031 [P] [C1] Cliente da API de propostas em `vidro-app/src/lib/propostas/api.ts` (contrato em `contracts/propostas.md`)
- [x] T032 [C1] `PropostaFolha` com a logo oficial e as cores da marca, portando `Screens2.tsx` do protótipo, em `vidro-app/src/components/proposta/PropostaFolha.tsx` (FR-001, FR-012, CA-1)
- [x] T033 [C2] Tela da proposta e botão "Gerar PDF" em `vidro-app/src/app/sistema/orcamentos/[ref]/proposta/page.tsx` (FR-002, CA-2)
- [x] T034 [C3] Botão "Enviar por WhatsApp" (e "Reenviar por WhatsApp"): chama `/enviar`, abre a URL, mostra as mensagens de erro do contrato, em `.../proposta/page.tsx` (FR-003, FR-006, FR-010, CA-3, CA-4)
- [x] T035 [C4] Detecção de falta de conexão e aviso "O envio exige conexão. O orçamento continua como Rascunho.", e bloqueio "Sincronize o orçamento antes de enviar." para rascunho pendente (HU-22), em `.../proposta/page.tsx` (FR-005, FR-006, CA-5)

## Fase 4: Infra e acabamento

- [ ] T036 [P] Volume `arquivos`, variáveis `ARTE_VIDROS_ARQUIVOS` e `ARTE_VIDROS_URL_PUBLICA` em `vidro-infra/` (`docker-compose.yml` e `.env.exemplo` sem valores reais) (FR-009)
- [ ] T037 [P] Configurar o log do proxy para não registrar a URI das rotas `/api/publico/*` em `vidro-infra/proxy/` (FR-008, SC-006)
- [x] T038 [P] Conferir a tela da proposta em 320, 390 e 820 px e desktop, sem rolagem horizontal (SC-002)
- [ ] T039 Executar o roteiro de `quickstart.md`, medir o tempo do envio em rede 4G (SC-001) e registrar o resultado no pull request
- [ ] T040 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` (sem emoji)

## Dependências

- Testes T001 a T005 antes de T008 a T010; T006 e T007 antes de T020.
- Testes T011 a T019 antes de T020 a T024; T021 depende de T008, T009, T010 e da HU-11 (`congelar`).
- Testes T025 a T030 antes de T031 a T035; T031 depende de T022.
- T036 e T037 antes de T039; T038 a T040 por último.
