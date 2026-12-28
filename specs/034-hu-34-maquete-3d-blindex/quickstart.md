# Validação rápida: HU-34

1. App: `npm run test`, `npx tsc --noEmit`, `npm run lint`.
2. e2e só do 3D: `npx playwright test e2e/maquete-3d.spec.ts e2e/projeto-3d-publico.spec.ts` (use `PW_CANAL=msedge` no Windows).
3. Abrir `/3d/<token>` com um item de vidro "Temperado incolor 8mm Janela de correr 2 folhas": duas folhas de vidro sem moldura, trilhos superior e inferior, roldanas com cantoneira, puxador concha; a lista abaixo.
4. Abrir um item de esquadria de alumínio (Janela 2 folhas, linha e cor): continua com marco e moldura.
5. No sistema, abrir o 3D do orçamento: trocar "Estilo" e percorrer "Ver como"; ligar "Afastar as peças".
6. As capturas ficam em `test-results`; com `MAQUETE_PNG_DIR` definida, são copiadas como "Blindex - <modelo>.png".
