# Tarefas: HU-28 Mostrar o projeto em 3D por QR Code

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/projeto-3d.md](./contracts/projeto-3d.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: a API (HU-01), os itens de orçamento (HU-11 e HU-12) e a proposta em PDF e em tela (HU-13) já existem quando esta HU for implementada. `BR` abrevia `vidro-api/src/main/java/br/com/artevidros` e `TS` abrevia `vidro-api/src/test/java/br/com/artevidros`.

## Fase 1: Base

- [ ] T001 Criar `vidro-api/src/main/resources/db/migration/V28_1__criar_projeto_3d_links.sql` (data-model.md, FR-002, FR-011)
- [ ] T002 [P] Adicionar `com.google.zxing:core` e `com.google.zxing:javase` em `vidro-api/pom.xml` (FR-001)
- [ ] T003 [P] Gerar o esqueleto do módulo com a skill `java-arquitetura` em `BR/business/projeto3d/`
- [ ] T004 [P] Criar a interface `OrcamentoProjeto3dConsulta` e seu adaptador (itens com tipo, tipologia, folhas, cor do perfil, vidro, largura, altura e quantidade) em `BR/business/projeto3d/fonte/` (FR-005)
- [ ] T005 [P] Adicionar `three` e `@types/three` em `vidro-app/package.json` (FR-004)
- [ ] T006 [P] Propriedade `app.url-publica` lida da variável `APP_URL_PUBLICA` em `vidro-api/src/main/resources/application.properties` (FR-003)

## Fase 2: Link, QR Code e rota pública na API (Cenários 1, 2, 4 e 5)

### Testes primeiro

- [ ] T007 [P] [C1] Teste do `TokenGerador`: 32 bytes aleatórios, 43 caracteres seguros para URL, 10.000 tokens distintos, FR-002 e SC-002, em `TS/projeto3d/TokenGeradorTest.java`
- [ ] T008 [P] [C1] Teste de obter ou criar o link: idempotente, um vigente por orçamento, não recria sozinho depois de desativado (422), consulta de estado sem efeito colateral, orçamento inexistente 404, FR-002, em `TS/projeto3d/ObterOuCriarLinkTest.java`
- [ ] T009 [P] [C1] Teste do QR Code: o PNG decodificado com ZXing é igual a `<app.url-publica>/3d/<token>`, tamanho entre 200 e 800 px, FR-001, FR-003 e SC-005, em `TS/projeto3d/QrCodeServiceTest.java`
- [ ] T010 [P] [C2] Teste da rota pública com token válido (200, sem autenticação, itens e campos de FR-005), FR-004 e CA-2, em `TS/projeto3d/PublicoProjeto3dTest.java`
- [ ] T011 [P] [C2] Teste de conteúdo: a resposta pública não contém nome, telefone, endereço, valores em R$, número do orçamento nem observações, FR-005 e SC-003, em `TS/projeto3d/PublicoSemDadosPessoaisTest.java`
- [ ] T012 [P] [C2] Teste do 404 uniforme (token inexistente, de formato inválido, desativado e de orçamento inexistente, mesmo corpo), FR-010, em `TS/projeto3d/TokenInvalidoTest.java`
- [ ] T013 [P] [C2] Teste dos cabeçalhos públicos (`no-store`, `noindex`, `no-referrer`) e da ausência de `Set-Cookie`, FR-013, em `TS/projeto3d/CabecalhosPublicosTest.java`
- [ ] T014 [P] [C2] Teste de estado atual: alterar as medidas do orçamento muda a resposta seguinte, FR-019, em `TS/projeto3d/EstadoAtualTest.java`
- [ ] T015 [P] [C5] Teste de desativar e renovar: o token antigo passa a dar 404, o novo funciona, desativar é idempotente, FR-011 e SC-006, em `TS/projeto3d/DesativarRenovarTest.java`
- [ ] T016 [P] [C4] Teste do PDF da proposta: contém a imagem do QR Code e o texto "Veja em 3D", o QR Code decodificado é o do link vigente, a falha do QR Code ou o link desativado geram o PDF sem ele, FR-011, FR-012, CA-4 e SC-005, em `TS/projeto3d/PropostaPdfQrCodeTest.java`
- [ ] T017 [P] Teste de que o token não aparece nos registros da API, FR-016, em `TS/projeto3d/SemTokenEmLogTest.java`
- [ ] T018 [P] Atualizar `TS/ControllersProtegidosTest.java` com `PUBLICOS = {AuthController, Projeto3dPublicoController}` e incluir `Projeto3dController`, FR-015
- [ ] T019 [P] Teste do `SecurityConfig`: só `GET /api/publico/projeto-3d/*` é público; qualquer outro método ou caminho exige sessão, FR-015, em `TS/projeto3d/RotasPublicasTest.java`

### Implementação

- [ ] T020 `TokenGerador` (SecureRandom, 32 bytes, Base64 seguro para URL sem preenchimento) em `BR/business/projeto3d/TokenGerador.java` (FR-002)
- [ ] T021 `Projeto3dLinkModel`, `Projeto3dLinkRepository` (SQL por `JdbcTemplate`) e `Projeto3dService` (obter ou criar, desativar, renovar, consulta pública por token), em `BR/business/projeto3d/` (FR-002, FR-010, FR-011, FR-019)
- [ ] T022 `QrCodeService` com ZXing (PNG, correção de erro M, tamanho de 200 a 800) em `BR/business/projeto3d/QrCodeService.java` (FR-001, FR-003)
- [ ] T023 `Projeto3dController` (administrador) com `@PreAuthorize("hasRole('ADMIN')")` na classe e as rotas do contrato, em `BR/business/projeto3d/Projeto3dController.java` (FR-001, FR-011, FR-015)
- [ ] T024 `Projeto3dPublicoController` (sem `@PreAuthorize`, comentário de exceção), `Projeto3dPublicoDTO`, cabeçalhos do contrato e liberação do `GET /api/publico/projeto-3d/*` no `SecurityConfig`, em `BR/business/projeto3d/` e `BR/config/SecurityConfig.java` (FR-004, FR-005, FR-013, FR-015)
- [ ] T025 Mapear 404 uniforme da área pública e 400 de tamanho no `GlobalExceptionHandler` sem registrar o token, em `BR/core/exception/GlobalExceptionHandler.java` (FR-010, FR-016)
- [ ] T026 Integrar o QR Code com a chamada "Veja em 3D" ao gerador de PDF da proposta (`PropostaPdfService`, HU-13), com falha tolerada, em `BR/business/` (módulo de propostas) (CA-4, FR-012)

**Ponto de verificação**: `mvn test` verde; link, QR Code e rota pública funcionam por `curl`.

## Fase 3: App, visualização e proposta (Cenários 1 a 5)

### Testes primeiro

- [ ] T027 [P] [C3] Teste de `montarModelo`: esquadria com 1, 2 e 3 folhas, extensão total igual às medidas (0,1%), vidro como placa, item pequeno cai para placa, SC-007 e FR-008, em `vidro-app/src/tests/modelo3d.test.ts`
- [ ] T028 [P] [C3] Teste do visualizador: seletor de item ("Item 1 de 3"), aviso de ilustração, quantidade em texto, mensagem sem WebGL com lista de medidas, FR-007, FR-009 e FR-017, em `vidro-app/src/tests/Visualizador3D.test.tsx`
- [ ] T029 [P] [C1] Teste do `Qr3d` na proposta: imagem com a chamada "Veja em 3D", texto "QR Code disponível com conexão" sem rede, botões de desativar e gerar novo, FR-001, FR-011 e FR-014, em `vidro-app/src/tests/Qr3d.test.tsx`
- [ ] T030 [P] [C3] Teste e2e: abrir `/3d/<token>` sem login, ver o canvas, girar e aproximar (o contêiner expõe `data-distancia` e `data-azimute`), reiniciar a vista, token inválido, CA-2 e CA-3, em `vidro-app/e2e/projeto3d.spec.ts`

### Implementação

- [ ] T031 [P] `montarModelo(item)` (lista de caixas em cm para marco, divisões e vidro) em `vidro-app/src/lib/projeto3d/modelo.ts` (FR-008)
- [ ] T032 [P] Cliente das APIs (pública e administrativa, com download autenticado do PNG) em `vidro-app/src/lib/projeto3d/api.ts` (FR-001, FR-004)
- [ ] T033 [C3] `Visualizador3D.tsx` com `three` e `OrbitControls` (rotação com limite vertical, zoom com limites, sem deslocamento, "Reiniciar vista", enquadramento automático, liberação da cena), carregado por importação dinâmica sem renderização no servidor, em `vidro-app/src/components/projeto3d/Visualizador3D.tsx` (CA-3, FR-006, FR-008)
- [ ] T034 [C2] `SeletorItem3D.tsx` e a rota pública `vidro-app/src/app/3d/[token]/page.tsx` com layout próprio (logo Arte Vidros, aviso de ilustração, `noindex`, sem cookies nem scripts de terceiros, sem `AppShell`), mensagens "Link inválido ou expirado." e "Sem conexão. A visualização 3D exige conexão.", e alternativa sem WebGL, em `vidro-app/src/components/projeto3d/` (CA-2, FR-007, FR-009, FR-010, FR-013, FR-014, FR-017, FR-018)
- [ ] T035 [C1] `Qr3d.tsx` (consulta o estado do link) com a imagem do QR Code, a chamada "Veja em 3D", "Desativar link 3D", "Link 3D desativado" e "Gerar novo link", em `vidro-app/src/components/projeto3d/Qr3d.tsx` (CA-1, FR-001, FR-011)
- [ ] T036 [C1] Substituir o bloco fictício "Veja em 3D" da proposta pelo `Qr3d` no componente de proposta da HU-13 (`vidro-app/src/components/orcamentos/Proposta.tsx`) (CA-1)
- [ ] T037 Service worker e PWA: não guardar `/3d/*` nem `/api/publico/*` em cache, em `vidro-app/next.config.ts` e na configuração do service worker (FR-013, FR-014)
- [ ] T038 [P] Conferir a página pública e a proposta com o QR Code em 320, 390 e 820 px e desktop, sem rolagem horizontal, com alvos de toque confortáveis (SC-004, FR-018)

## Fase 4: Infra e acabamento

- [ ] T039 [P] Proxy: não registrar o caminho de `/3d/*` e de `/api/publico/projeto-3d/*` nos logs e manter os cabeçalhos da API; `APP_URL_PUBLICA` em `vidro-infra/.env.exemplo` (sem valor real), em `vidro-infra/proxy/` (FR-003, FR-016)
- [ ] T040 Medir SC-001 (modelo visível em até 3 s em 4G e em celular de entrada) e registrar o resultado no pull request
- [ ] T041 Executar o roteiro de `quickstart.md` completo
- [ ] T042 Rodar `tsc --noEmit`, build do app, `mvn test` e abrir o pull request para a `dev` justificando a rota pública como exceção ao `@PreAuthorize` de classe (sem emoji, sem assinatura de ferramentas)

## Dependências

- T001 antes de T021; T002 antes de T009 e T022; T003 antes de T020 a T025; T004 antes de T021 e T024; T006 antes de T009 e T022.
- Testes T007 a T019 antes da implementação T020 a T026.
- T021 antes de T023 e T024; T022 antes de T026; T024 antes de T032.
- T005 antes de T033; testes T027 a T030 antes de T031 a T037; T031 antes de T033; T033 e T034 antes de T036 e T037.
- T039 depende de T024 e T034; T041 e T042 por último.
