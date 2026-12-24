# Tarefas: HU-24 Apresentar a Arte Vidros no site

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/site.md](./contracts/site.md)
**Formato**: `[ID] [P] [Cn] Descrição com caminho`, onde `Cn` é o Cenário n da spec.md. `[P]` = pode rodar em paralelo. Testes vêm antes da implementação (teste falhando primeiro).
**Observação**: depende do app base criado na HU-01 (Next.js, rota `/sistema`). Sem API, sem banco e sem migração. Caminhos usam os repositórios irmãos de `Artes_Vidros`.

## Fase 1: Base do site (Cenários 1, 4 e 5)

### Testes primeiro

- [x] T001 [P] [C4] Teste de termos proibidos nos textos (lista da research D5) e de presença do slogan "Tudo em vidros em um só lugar", FR-003, FR-009, FR-017, CA-5, SC-004, em `vidro-app/src/tests/conteudo.test.ts`
- [x] T002 [P] [C1] Teste do conteúdo: 6 serviços, 3 passos, benefícios das esquadrias e menção à meia esquadria (45°), FR-004, FR-005, FR-006, CA-2, em `vidro-app/src/tests/conteudo-secoes.test.ts`
- [x] T003 [P] [C5] Teste de `contatos.ts`: valores válidos, inválidos descartados, ausentes, `temContato`, `linkWhatsapp` e log só com o nome da variável, FR-011, FR-012, SC-006, em `vidro-app/src/tests/contatos.test.ts`
- [x] T004 [P] [C1] Teste de `Cabecalho`: logo, nome, menu com três âncoras, botão "Entrar" para `/sistema`, FR-001, FR-007, FR-019, CA-1, CA-3, em `vidro-app/src/tests/Cabecalho.test.tsx`
- [x] T005 [P] [C1] Teste de `Banner`, `Servicos`, `ComoAtendemos` e `Esquadrias` (títulos, âncoras, conteúdo), FR-003 a FR-006, CA-2, em `vidro-app/src/tests/SecoesSite.test.tsx`
- [x] T006 [P] [C5] Teste de `Contato` e "Pedir orçamento": com e sem contatos, links `tel:`, `mailto:` e `wa.me`, `rel="noopener noreferrer"`, FR-011, FR-012, FR-016, SC-006, em `vidro-app/src/tests/Contato.test.tsx`
- [x] T007 [P] [C2] Teste de `AreaEquipe` e `Rodape` (Entrar para `/sistema`, logo, slogan, ano calculado), FR-007, FR-018, CA-3, em `vidro-app/src/tests/AreaEquipeRodape.test.tsx`
- [x] T008 [P] [C1] Teste do 404 em português com "Voltar ao site", FR-021, em `vidro-app/src/tests/NaoEncontrado.test.tsx`

### Implementação

- [x] T009 Copiar `logo.png` e `logo-completa-branca.png` de `vidro-docs/prototipo/public/` para `vidro-app/public/` (FR-010)
- [x] T010 `vidro-app/src/config/conteudo.ts` com slogan, banner, 6 serviços, 3 passos, esquadrias e área da equipe, a partir de `vidro-docs/prototipo/app/page.tsx` (FR-003 a FR-006, FR-013)
- [x] T011 `vidro-app/src/config/contatos.ts`: leitura de `SITE_WHATSAPP`, `SITE_TELEFONE`, `SITE_EMAIL`, `SITE_ENDERECO`, `SITE_INSTAGRAM` e `SITE_FACEBOOK` no servidor, validação, formatação e `linkWhatsapp` (FR-011, FR-012)

## Fase 2: Componentes e página (Cenários 1, 2, 3 e 5)

- [x] T012 `vidro-app/src/app/(site)/site.css` portado de `vidro-docs/prototipo/app/site.css`, com cores índigo `#100072` e ciano `#27B4D8`, `overflow-wrap`, cabeçalho em duas linhas em telas estreitas (removendo a regra do protótipo que esconde os links do menu abaixo de 820 px), `scroll-margin-top` nas seções por causa do cabeçalho fixo, remoção do CSS `.s-cut` sem uso e `prefers-reduced-motion` (FR-001, FR-008, FR-010, FR-015, FR-019)
- [x] T013 `Cabecalho` com logo, nome, menu e "Entrar" em `vidro-app/src/components/site/Cabecalho.tsx` (FR-001, FR-007, FR-019)
- [x] T014 `Banner` com slogan como `h1`, frase de apoio, "Conhecer os serviços" e "Pedir orçamento" condicional em `vidro-app/src/components/site/Banner.tsx` (FR-003, FR-012)
- [x] T015 `Servicos`, `ComoAtendemos` e `Esquadrias` em `vidro-app/src/components/site/` (FR-004 a FR-006)
- [x] T016 `Contato` ("Fale com a gente", condicional) em `vidro-app/src/components/site/Contato.tsx` (FR-011, FR-012, FR-016)
- [x] T017 `AreaEquipe` e `Rodape` em `vidro-app/src/components/site/` (FR-007, FR-018)
- [x] T018 `vidro-app/src/app/(site)/page.tsx` e `layout.tsx` compondo as seções, link "Ir para o conteúdo", marcos semânticos, `dynamic = "force-dynamic"` e metadados (título, descrição, `lang` `pt-BR`, Open Graph com a logo) (FR-002, FR-014, FR-015)
- [x] T019 `vidro-app/src/app/not-found.tsx` com 404 em português e "Voltar ao site" (FR-021)
- [x] T020 Cabeçalhos de segurança (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) em `vidro-app/next.config.mjs` e uso de `next/image` sem biblioteca de interface extra (FR-016, FR-020)

## Fase 3: Verificação de qualidade (Cenários 2, 3 e 4)

- [x] T021 [P] [C3] Teste e2e de largura em 320, 390, 820 e 1280 px (`scrollWidth` menor ou igual a `innerWidth`) com contatos longos configurados, FR-008, CA-4, SC-002, em `vidro-app/e2e/site-largura.spec.ts`
- [x] T022 [P] [C2] Teste e2e: "Entrar" do topo e da área da equipe abrem `/sistema`, e "Voltar ao site" do login volta a `/`, FR-007, CA-3, SC-005, em `vidro-app/e2e/site-entrar.spec.ts`
- [x] T023 [P] [C1] Teste e2e do menu: cada âncora rola até a seção e funciona sem JavaScript, FR-001, CA-1, em `vidro-app/e2e/site-menu.spec.ts`
- [x] T024 [P] [C3] Teste e2e de acessibilidade com axe e de foco visível e link "Ir para o conteúdo", FR-015, SC-003, em `vidro-app/e2e/site-acessibilidade.spec.ts`
- [x] T025 [P] [C5] Teste e2e de contatos: com variáveis de exemplo e sem variáveis (sem seção e sem link vazio), FR-011, FR-012, SC-006, em `vidro-app/e2e/site-contatos.spec.ts`
- [x] T026 [P] Teste e2e de que o site não define cookies nem faz chamada a `/api` ou a domínios de terceiros, FR-002, FR-016, SC-007, em `vidro-app/e2e/site-privacidade.spec.ts`
- [x] T027 [P] Teste e2e de cobertura de texto: varredura do conteúdo renderizado contra a lista de termos proibidos e de emoji, FR-009, FR-017, CA-5, SC-004, em `vidro-app/e2e/site-texto.spec.ts`

## Fase 4: Infra e acabamento

- [ ] T028 [P] Documentar `SITE_WHATSAPP`, `SITE_TELEFONE`, `SITE_EMAIL`, `SITE_ENDERECO`, `SITE_INSTAGRAM` e `SITE_FACEBOOK` com valores fictícios de exemplo em `vidro-infra/.env.exemplo` e repassá-las ao serviço `app` em `vidro-infra/docker-compose.yml` (FR-011)
- [ ] T029 [P] Garantir no proxy que `/` é público (sem sessão) e que `/api` não é chamada pelo site, em `vidro-infra/proxy/` (FR-002)
- [ ] T030 [P] Conferir o site em 320, 390 e 820 px e desktop, com e sem contatos, sem rolagem horizontal e com alvos de toque de ao menos 44 px (FR-008, FR-015, SC-002)
- [ ] T031 Medir o LCP em rede 4G simulada (SC-001, até 2,5 s) e executar o roteiro de `quickstart.md`, registrando o resultado no pull request
- [ ] T032 Rodar `tsc --noEmit`, build do app e abrir o pull request para a `dev` (sem emoji, sem menção a IA; sem contatos reais no git)

## Dependências

- T009 a T011 antes de T012 a T020; testes T001 a T008 antes da implementação T009 a T020.
- T010 antes de T013 a T017; T011 antes de T014 e T016; T012 antes de T013 a T017; T013 a T017 antes de T018.
- Testes e2e T021 a T027 são escritos antes (falham) e só passam depois de T018 a T020 e do login da HU-01; T028 e T029 antes de T031; T032 por último.
