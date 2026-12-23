# Guia rápido de validação: HU-17 Gerar o plano de corte

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco, API e app como na HU-01.
2. Carga de teste: linha "Suprema 25" (trespasse 3, desconto de altura 4), cor Branco; parâmetros padrão (barra 600, serra 0,3).
3. Orçamento Aprovado com janela de 4 folhas, vão 200 x 120, Suprema 25, Branco, quantidade 1.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir o orçamento Aprovado e tocar em "Plano de corte" | Cartão com Suprema 25, trespasse 3,0 cm, desconto 4,0 cm e perfil total 19,92 m (CA-1) |
| 2 | Conferir os grupos | Marco Suprema 25 (2 barras), Travessa Suprema 25 (1 barra), Montante Suprema 25 (2 barras), 5 barras no total (CA-2, CA-3) |
| 3 | Conferir a barra 1 do marco | Peças 200, 200 e 120 cm; uso 520,6 cm; sobra 79,4 cm (CA-3) |
| 4 | Conferir a barra 1 do montante | 5 peças de 116 cm; uso 581,2 cm; sobra 18,8 cm (CA-3) |
| 5 | Conferir os ângulos | Marco 45° / 45°; travessas e montantes 90° / 90° (CA-4) |
| 6 | Alterar a perda de serra para 0 e salvar | Barra 1 do marco passa a usar 520,0 cm; do montante, 580,0 cm (FR-007) |
| 7 | Voltar a perda para 0,3 | Valores do passo 3 e 4 de volta |
| 8 | Tocar em "Enviar plano de corte" | PDF baixado com as mesmas barras; envio no histórico (CA-5) |
| 9 | Desligar a rede e tocar em enviar | "Sem conexão. Conecte-se para enviar." (FR-012) |
| 10 | Abrir um orçamento Enviado | Aba não oferecida; API responde 422 (FR-001) |
| 11 | Orçamento Aprovado só com vidro | "Este orçamento não tem esquadria de alumínio." (FR-001) |
| 12 | Item de esquadria com vão de 700 cm de largura | Aviso de peça maior que a barra e envio desabilitado (FR-008) |

## Conferir pela API

```text
curl -i http://localhost:8080/api/plano-corte/144 -H "Authorization: Bearer <token de teste>"
```
Esperado: 200, `totalBarras` igual a 5 e `totalPerfilMetros` igual a `"19.92"`. Sem token: 401.

## Conferir segurança e cálculo

- Rodar `ControllersProtegidosTest` e o teste de ausência de `double` e `float`.
- Em toda barra, uso mais sobra igual a 600,0 cm (SC-004).

## Testes automatizados

`mvn test` em `vidro-api` (o encaixe roda sem banco); `npm test` e `npm run e2e` em `vidro-app`; a checagem de tipos (`tsc` sem emissão de arquivos) e o build antes do pull request.
