# Guia rápido de validação: HU-09 Cadastrar tipologia própria

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (migrações até `V9_1`).
2. Entrar no app com um administrador de teste e cadastrar duas linhas pela HU-07 (Suprema 25: 38,00, 3 e 4; Gold 30: 52,00, 3,5 e 4,5).
3. Abrir Mais, Tipologias.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Tocar em "+ Nova tipologia" | Formulário com nome, categoria, folhas, modelo e linha do perfil (CA-1) |
| 2 | Mudar categoria, folhas e modelo | O desenho de prévia muda na hora (CA-2, SC-002) |
| 3 | Em Alumínio, escolher Gold 30 | Trespasse 3,5 e desconto 4,5 preenchidos e editáveis (CA-3) |
| 4 | Trocar para Suprema 25 | Campos voltam para 3 e 4 (FR-005) |
| 5 | Desmarcar "Marco com meia esquadria (corte 45°)" | Marco passa de "45° / 45°" para "90° / 90°" na prévia (CA-4) |
| 6 | Com 4 folhas, linha Suprema 25 | Prévia: marco 2 x 200,0 e 2 x 120,0; travessa 8 x 53,0; montante 8 x 116,0 (CA-5, SC-004) |
| 7 | Alterar o desconto para 4,5 | Montante vira 115,5 (CA-5) |
| 8 | Digitar -1 em trespasse | Valor negativo não é aceito (FR-006) |
| 9 | Salvar sem nome | "Informe o nome da tipologia." (CA-6) |
| 10 | Salvar com nome de uma tipologia existente | "Já existe uma tipologia com esse nome." (FR-010) |
| 11 | Salvar "Janela veneziana 3 folhas" | "Tipologia cadastrada."; aparece em Minhas com etiqueta "Minha" e "Excluir" (CA-7) |
| 12 | Mudar categoria para Vidro comum | Linha, descontos, meia esquadria e prévia de corte somem (FR-012) |
| 13 | Inativar todas as linhas e abrir o formulário em Alumínio | Aviso de cadastrar linha e Salvar desabilitado (FR-015) |
| 14 | Tocar em "Excluir" e confirmar | Tipologia some da biblioteca; mensagem de confirmação conforme FR-013 |
| 15 | Desligar a rede, abrir o formulário e tocar em Salvar | Formulário e prévia funcionam; aviso "Sem conexão. Conecte-se para salvar a tipologia."; dados mantidos (FR-016) |

## Conferir pela API

```text
curl -i -X POST -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"nome\":\"Teste\",\"categoria\":\"VIDRO_COMUM\",\"folhas\":1,\"modelo\":\"VIDRO_FIXO\"}" http://localhost:8080/api/tipologias
curl -i -X DELETE -H "Authorization: Bearer TOKEN" http://localhost:8080/api/tipologias/1
```
Esperado: 201 com `propria: true`; e 422 "Tipologias da biblioteca não podem ser excluídas." para o id 1 (biblioteca). Sem o cabeçalho, 401.

## Conferir a regra de cálculo

Rodar os testes dos vetores P1 a P9 (`npm test` em `vidro-app`): todos passam; o resultado de P1, P3, P4, P5 e P6 é igual ao de V1, V3, V4, V5 e V6 da spec 012.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
