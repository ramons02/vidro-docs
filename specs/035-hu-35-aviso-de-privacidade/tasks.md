# Tarefas: HU-35

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/privacidade.md](./contracts/privacidade.md)
`API` = `vidro-api/src`, `APP` = `vidro-app/src`. Testes antes da implementação.

## Fase 1: API, dado e PDF

- [ ] T001 [P] Teste de `AvisoPrivacidadePdf` (bloco completo, sem contato, sem site, precedência do contato) em `API/test/java/br/com/artevidros/core/pdf/AvisoPrivacidadePdfTest.java` (FR-001 a FR-004)
- [ ] T002 [P] Teste da proposta com o bloco e sem CPF, telefone e e-mail, e sem contato cadastrado, em `API/test/java/br/com/artevidros/propostas/PropostaPdfGeradorTest.java` (FR-005, SC-001 a SC-003)
- [ ] T003 [P] Testes de `contatoPrivacidade` em `API/test/java/br/com/artevidros/vidracaria/DadosVidracariaTest.java`: opcional, cifrado no banco, 120 caracteres, sem eco do valor (FR-008, FR-009)
- [ ] T004 Migração `API/main/resources/db/migration/V35_1__adicionar_contato_de_privacidade.sql` (FR-008)
- [ ] T005 Campo em `DadosVidracariaModel`, `DTO`, `Request`, `Validation`, `Service`, `RepositoryImpl` e `InventarioProtegido` (FR-008, FR-009)
- [ ] T006 `EmpresaPdf` com `contatoPrivacidade`, `siteUrl` e `contatoParaPrivacidade()`; `EmpresaPdfService` lê `arte-vidros.url-publica` (FR-003, FR-004)
- [ ] T007 `AvisoPrivacidadePdf` em `API/main/java/br/com/artevidros/core/pdf/` (FR-001, FR-002, FR-007)
- [ ] T008 Usar o bloco em `DocumentoPdf` (contrato e recibo) e em `PropostaPdfGerador`; remover a linha curta do rodapé (FR-006)
- [ ] T009 Suite completa da API com 0 falhas

## Fase 2: App

- [ ] T010 [P] Teste da página `/privacidade` (sem sessão, seções, direitos, sem número e sem dado técnico, acessibilidade) em `APP/tests/PaginaPrivacidade.test.tsx` (FR-011 a FR-014)
- [ ] T011 [P] Teste do campo "Contato de privacidade" em `APP/tests/DadosVidracaria.test.tsx` (FR-010)
- [ ] T012 Campo em `APP/lib/vidracaria/api.ts` e `APP/components/vidracaria/DadosVidracaria.tsx` (FR-010)
- [ ] T013 Página `APP/app/(site)/privacidade/page.tsx` e estilos em `site.css` (FR-011, FR-012)
- [ ] T014 `npm run lint`, `typecheck`, `test` e `build` limpos

## Fase 3: Documentação

- [ ] T015 Marcar as tarefas, a spec e o índice `HUs/README.md` como Implementada e registrar a verificação em `analise.md`
