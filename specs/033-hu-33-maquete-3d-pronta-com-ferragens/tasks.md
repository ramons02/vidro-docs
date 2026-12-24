# Tarefas: HU-33

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/projeto-3d.md](./contracts/projeto-3d.md)
`BR` = `vidro-api/src/main/java/br/com/artevidros`, `TS` = `vidro-api/src/test/java/br/com/artevidros`, `APP` = `vidro-app/src`, `T3D` = `vidro-app/tests/projeto3d`. Testes antes da implementação.

## Fase 1: API

- [x] T001 [P] Teste de contrato: item público traz `modelo` e `categoria` (nulos em vidro) e continua sem dado pessoal, em `TS/projeto3d/` (FR-008, SC-002)
- [x] T002 `ItemProjeto3dDTO` e `OrcamentoProjeto3dAdaptador` com a junção em `tipologias` (FR-008)

## Fase 2: Núcleo no app

- [x] T003 [P] Testes de `resolverFamilia` (palavras-chave, modelo, vidro por material, tipologia própria, "Ver como") em `T3D/familia.test.ts` (FR-002, SC-004)
- [x] T004 Tipos e `resolverFamilia` em `APP/lib/projeto3d/familia.ts` (FR-002)
- [x] T005 [P] Testes de `ferragens` (quantidades por família, por peça e no item, vínculo com materiais) em `T3D/ferragens.test.ts` (FR-005, FR-007)
- [x] T006 `listaDaMaquete` e `acharMaterial` em `APP/lib/projeto3d/ferragens.ts` (FR-005, FR-007)
- [x] T007 [P] Testes de `montarModelo` por família: peças, extensão largura por altura, folhas sem colisão, limite de peças, `afastar` em `T3D/modelo.test.ts` (FR-001, FR-009, FR-012)

## Fase 3: Lotes de maquetes (app, `APP/lib/projeto3d/maquete/`)

- [x] T008 Lote janelas: correr (2, 3, 4, 6 folhas), maxim-ar, basculante, pivotante, fixa, de abrir (FR-003)
- [x] T009 Lote portas: de abrir, de correr, pivotante, camarão
- [x] T010 Lote box: frontal, de canto, de abrir
- [x] T011 Lote guarda-corpo e sacada: guarda-corpo, sacada e cortina de vidro
- [x] T012 Lote vidro liso, espelho e tampo: espessura, borda, fixadores
- [x] T013 Lote outros: divisória, vitrine, fachada e pele de vidro

## Fase 4: Cena, lista e telas

- [x] T014 [P] Testes do componente: `ListaFerragens`, fallback sem WebGL com medidas e lista, "Afastar", ausência de preço, em `T3D/`
- [x] T015 `Cena3d`: cilindros, materiais, arestas, reuso de geometrias, "Afastar", texto alternativo (FR-004, FR-009, FR-011, FR-012, FR-014)
- [x] T016 `ListaFerragens` e página pública `Projeto3dPublico` com lista e "Afastar" (FR-005, FR-006, CA-5, CA-9)
- [x] T017 Tela do sistema `PosicionarAmbiente`: bloco da maquete, "Ver como", lista com material de Materiais (FR-007, FR-010)
- [x] T018 Mapas de `deItem` e `paraItem` com `modelo` e `categoria` (FR-008)

## Fase 5: Verificação

- [x] T019 e2e `e2e/maquete-3d.spec.ts`: uma captura por família, em 320, 390 e 820 px para a janela de 2 folhas, com conferência visual (SC-001, FR-015)
- [x] T020 Executar o `quickstart.md`, copiar os PNGs de exemplo e abrir os pull requests
