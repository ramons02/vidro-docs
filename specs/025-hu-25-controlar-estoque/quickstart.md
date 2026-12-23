# Guia rápido de validação: HU-25 Controlar o estoque

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Ter ao menos três materiais ativos cadastrados (HU-06), um em `m²`, um em `barra` e um em `un`, e um fornecedor vinculado a um deles (HU-21).
3. Subir o app: `npm run dev` em `vidro-app` e entrar com um administrador de teste.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Mais, Estoque | Lista com nome, unidade, quantidade e mínimo (CA-1) |
| 2 | Adicionar o material em `barra` com mínimo 6 | Item aparece com quantidade 0 (FR-008) |
| 3 | Adicionar o mesmo material de novo | "Este material já está no estoque." (FR-008) |
| 4 | Entrada de 10 barras com a data de hoje | Quantidade 10 e movimento no histórico (CA-2) |
| 5 | Saída de 5 barras | Quantidade 5, marca "Baixo" e aviso "Atenção: 1 item abaixo do estoque mínimo" (CA-2, CA-3) |
| 6 | Saída de 9 barras | "Saída maior que o estoque. Disponível: 5 barra." e quantidade inalterada (CA-4) |
| 7 | Entrada de "1,5" em item de `barra` | "Esta unidade aceita apenas quantidades inteiras." (FR-005) |
| 8 | Entrada de "2,5" em item de `m²` | Aceita e soma 2,5 (FR-005) |
| 9 | Data de amanhã em um movimento | "A data não pode ser futura." (FR-004) |
| 10 | Alterar o mínimo para 0 | Marca "Baixo" e aviso somem (FR-007) |
| 11 | Abrir o histórico do item | Movimentos do mais recente ao mais antigo, com saldo após (FR-010) |
| 12 | Inativar o item | Some da lista e do aviso; reativar traz de volta com o saldo (FR-009) |
| 13 | Desligar a rede e abrir Estoque | "Sem conexão. O estoque exige conexão." e ações desabilitadas (FR-012) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/estoque/1/movimentos -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d "{\"tipo\":\"SAIDA\",\"quantidade\":999,\"dataMovimento\":\"2026-12-23\"}"
```
Esperado: 422 e `"mensagem": "Saída maior que o estoque. Disponível: ..."`. Sem o cabeçalho `Authorization`: 401.

Concorrência (SC-002): disparar duas saídas simultâneas que somadas excedem o saldo; apenas uma é aceita e o saldo final nunca fica negativo.

## Conferir consistência

- Para cada item, conferir que a quantidade atual é a soma das entradas menos a soma das saídas do histórico (SC-004).
- Rodar `ControllersProtegidosTest`: `EstoqueController` e as rotas herdadas exigem Administrador (FR-014).
- Medir o tempo de abertura da lista com 500 itens de teste em rede 4G (SC-005).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
