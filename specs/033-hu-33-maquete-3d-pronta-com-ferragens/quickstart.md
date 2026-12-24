# Validação rápida: HU-33

1. API: `mvn -q -B test` (testes do `projeto3d`).
2. App: `npm run test`, `npx tsc --noEmit`, `npm run lint`.
3. e2e só do 3D: `npx playwright test e2e/maquete-3d.spec.ts e2e/projeto-3d-publico.spec.ts`.
4. Abrir `/3d/<token>` com um item "Janela 2 folhas": deve aparecer a janela com trilhos, duas folhas, puxador e fecho, e a lista abaixo.
5. No sistema, abrir o 3D do orçamento: escolher "Ver como" e percorrer as famílias; ligar "Afastar as peças".
6. As capturas de conferência ficam em `test-results` e são copiadas para as Imagens de exemplo.
