# Guia rápido de validação: HU-10 Usar a calculadora na visita técnica

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Ter ao menos dois tipos de vidro cadastrados pela HU-06, por exemplo "Temperado incolor 8mm" (380,00 por m²) e "Comum incolor 4mm" (150,00 por m²).
3. Entrar no app com um administrador de teste: `npm run dev` em `vidro-app`. Abrir a calculadora uma vez com conexão, para o aparelho guardar a lista de vidros.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir a Calculadora | Campos vazios, Qtd 1, primeiro vidro selecionado, "Preencha as medidas para ver o resultado." |
| 2 | Largura 120, altura 190, Qtd 1, Temperado incolor 8mm | Área 2,28 m², preço R$ 380,00, valor R$ 866,40 (CA-1, caso C1) |
| 3 | Mudar a quantidade para 3 | Área 6,84 m², valor R$ 2.599,20, sem tocar em nada mais (CA-2) |
| 4 | Trocar para Comum incolor 4mm | Preço R$ 150,00 e valor atualizados na hora (CA-2) |
| 5 | Largura 123,4, altura 56,7, Qtd 1, vidro a R$ 450,00 | Área 0,70 m² e valor R$ 314,87 (caso C3) |
| 6 | Largura 120,55 e sair do campo | O campo passa a mostrar 120,6 (FR-005) |
| 7 | Apagar a largura | "Informe a largura." e "Usar no orçamento" desabilitado (FR-005, FR-009) |
| 8 | Largura 1001 | "A largura deve ser de até 1.000,0 cm." |
| 9 | Qtd 0 ou 1,5 | "Informe a quantidade." |
| 10 | Medidas válidas e "Usar no orçamento" | Abre novo orçamento de vidro com as mesmas medidas, quantidade e vidro, e o mesmo valor (CA-3, SC-005) |
| 11 | Ligar o modo avião, recarregar e repetir os passos 2 a 4 | Funciona igual; aparece "Sem conexão. Usando os preços de dd/mm/aaaa." (CA-4, SC-003) |
| 12 | Ainda offline, "Usar no orçamento" | Cria o rascunho local (FR-011) |
| 13 | Limpar os dados do aparelho, ficar sem conexão e abrir a calculadora | "Sem lista de vidros salva neste aparelho. Conecte-se uma vez para carregar." (FR-010) |
| 14 | Inativar todos os vidros e abrir a calculadora | "Nenhum tipo de vidro cadastrado. Cadastre em Materiais." (FR-012) |
| 15 | Observar a largura da tela | Sem rolagem horizontal; resultado visível (FR-015, SC-004) |

## Conferir a regra de cálculo

Rodar os testes: `mvn test` em `vidro-api` (`CalculoVidroTest`, `ArredondamentoTest`) e `npm test` em `vidro-app` (`calculo.test.ts`). Todos os vetores C1 a C9 passam nos dois lados e o teste de igualdade dos arquivos `vetores-calculo.json` passa (SC-002).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
