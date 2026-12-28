# Tarefas: HU-34

**Entrada**: [spec.md](./spec.md), [plan.md](./plan.md), [data-model.md](./data-model.md), [contracts/maquete-blindex.md](./contracts/maquete-blindex.md)
`APP` = `vidro-app/src`, `T3D` = `vidro-app/src/tests/projeto3d`, `MQ` = `APP/lib/projeto3d/maquete`. Sem API e sem migração. Testes antes da implementação.

## Fase 1: Núcleo (Lote 1)

- [ ] T001 [P] Testes de `estiloDoItem` (vidro, esquadria de alumínio, categoria VIDRO_TEMPERADO, API antiga) em `T3D/estilo.test.ts` (FR-001)
- [ ] T002 Tipos `EstiloMaquete`, `estiloDoItem` e parâmetro `estilo` em `montarModelo`, com `Modelo.estilo` em `MQ/index.ts` e `MQ/familia.ts` (FR-001)
- [ ] T003 [P] Teste de regressão: item de esquadria de alumínio mantém marco e moldura por família (SC-002) em `T3D/modelo.test.ts`
- [ ] T004 [P] Teste "sem moldura": para toda família Blindex nenhuma peça `marco` nem `perfilFolha` e o vidro é a peça de maior área (FR-002, FR-003, SC-001) em `T3D/blindex.test.ts`
- [ ] T005 Helpers Blindex (placa com borda, trilho, perfil U, cantoneira, braçadeira, concha) em `MQ/blindex.ts` (FR-004, FR-005)
- [ ] T006 Catálogo da lista com as chaves Blindex e nomes de ferragem em `APP/lib/projeto3d/ferragens.ts` (FR-007)
- [ ] T007 Cena3d: inox, cromado, preto fosco, vidro com aresta e mapa de ambiente gerado uma vez, liberado ao desmontar (FR-006, FR-011) em `APP/components/projeto3d/Cena3d.tsx`
- [ ] T008 Seletor "Estilo" e "Ver como" em `APP/components/projeto3d/MaqueteSistema.tsx`, com teste de componente em `T3D/Maquete.test.tsx` (FR-008)

## Fase 2: Janelas (Lote 1)

- [ ] T009 Deslizante Blindex (trilhos paralelos, roldanas com cantoneira, concha, fecho, escovas) em `MQ/blindex-correr.ts`
- [ ] T010 Janela de correr, maxim-ar, basculante, pivotante, fixa e de abrir Blindex em `MQ/janelas.ts` (CA-1, CA-4)

## Fase 3: Portas e box (Lote 2)

- [ ] T011 Porta de abrir, pivotante, de correr e camarão Blindex em `MQ/portas.ts` (CA-2)
- [ ] T012 Box frontal, de canto e de abrir Blindex em `MQ/box.ts` (CA-3)

## Fase 4: Demais produtos (Lote 3)

- [ ] T013 Guarda-corpo, sacada e cortina, divisória, vitrine e fachada Blindex em `MQ/guarda.ts` e `MQ/outros.ts` (CA-5)
- [ ] T014 Vidro liso, espelho e tampo Blindex em `MQ/vidros.ts` (CA-5)

## Fase 5: Verificação (Lote 4)

- [ ] T015 Atualizar `T3D/casos.ts` (casos de janela e porta como item de vidro, mais um caso de esquadria de alumínio) e os testes de família, ferragens e modelo
- [ ] T016 e2e `e2e/maquete-3d.spec.ts`: uma captura por família Blindex e uma da esquadria de alumínio; 320, 390 e 820 px para a janela de correr; conferência visual dos PNGs (CA-8, FR-012)
- [ ] T017 Executar o `quickstart.md`, copiar os PNGs para `Downloads\Blindex - <modelo>.png` e mover os antigos "Maquete 3D - *.png" para `Maquete 3D antiga\`
- [ ] T018 Marcar a HU-34 como `Implementada` no `HUs/README.md` e na spec, e registrar a verificação em `analise.md`
