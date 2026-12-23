# Guia rápido de validação: HU-12 Montar orçamento com esquadria de alumínio

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API (`docker compose up -d banco api` em `vidro-infra`) e o app (`npm run dev` em `vidro-app`).
2. Ter cadastradas as linhas Suprema 25 (R$ 38,00 por metro, trespasse 3, desconto 4) e Gold 30 (R$ 52,00, 3,5, 4,5), a tipologia "Janela 4 folhas" com meia esquadria, o vidro Temperado incolor 8mm a R$ 380,00 por m² e um cliente.
3. Abrir um orçamento em Rascunho (HU-11).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | No item, tocar em "Esquadria de alumínio" | Aparecem tipologia, linha do perfil, cor e tipo de vidro, além de largura, altura e quantidade (CA-1, FR-001) |
| 2 | Escolher Janela 4 folhas, Suprema 25, Branco, vidro Temperado incolor 8mm, vão 200 x 120, quantidade 1 | Tabela: Marco superior/inferior 2 x 200 em 45° / 45°; Marco lateral 2 x 120 em 45° / 45°; Folha travessa 8 x 53 em 90° / 90°; Folha montante 8 x 116 em 90° / 90° (CA-2, CA-3, FR-002 a FR-004) |
| 3 | Ler o rodapé do item | "Perfil total: 19,92 m", linha Suprema 25 e cor Branco (CA-4, FR-005) |
| 4 | Ler o valor do item | R$ 1.668,96 (vidro 912,00 mais perfil 756,96) (CA-5, FR-006) |
| 5 | Trocar a linha para Gold 30 | Travessas 8 x 53,5, montantes 8 x 115,5; valor recalculado (CA-6, FR-007) |
| 6 | Mudar a altura para 4 cm com a linha Suprema 25 | "A altura deve ser maior que o desconto da linha (4 cm)." (FR-011) |
| 7 | Usar uma tipologia de 3 folhas com largura 100 | Travessa 36,3 (FR-009) |
| 8 | Trocar a quantidade para 2 | Quantidades da lista dobram; metros dobram (FR-004, FR-005) |
| 9 | Desligar a rede e repetir os passos 2 a 5 | Funciona offline (FR-014); ao religar, sincroniza e o servidor confirma os mesmos valores |
| 10 | Enviar o orçamento (HU-13) e alterar o desconto da linha | O orçamento enviado não muda (FR-010, SC-004) |
| 11 | Conferir 320, 390 e 820 px e desktop | Sem rolagem horizontal; tabela legível (SC-003) |

Conferência do passo 5: Gold 30 tem trespasse 3,5 e desconto 4,5: travessa 200 / 4 + 3,5 = 53,5 e montante 120 - 4,5 = 115,5.

## Conferir pela API

```text
curl -i -X PUT http://localhost:8080/api/orcamentos/ID -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d @orcamento-esquadria.json
```
Esperado: 200, `perfilTotalM` "19.920", `valorItem` "1668.96" e 4 linhas em `cortes`. Enviar valores calculados falsos no corpo não os altera (FR-015).

## Testes automatizados

`mvn test` em `vidro-api` (os testes de `CalculoEsquadria` com os vetores V1 a V8 passam antes de qualquer tela); `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
