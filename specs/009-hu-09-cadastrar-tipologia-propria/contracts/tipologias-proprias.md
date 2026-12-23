# Contrato da API: tipologias próprias, cadastro e exclusão (HU-09)

Base: `/api/tipologias` (mesmo `TipologiaController` da HU-08, que já tem `@PreAuthorize("hasRole('ADMIN')")` na classe). Respostas no envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Decimais como string com ponto (`"3.0"`), igual às HU-07, HU-08 e HU-11. O `TipologiaDTO` é o da HU-08.

## POST /api/tipologias

`TipologiaRequest`:

```json
{
  "nome": "Janela veneziana 3 folhas",
  "categoria": "ALUMINIO",
  "folhas": 3,
  "modelo": "JANELA",
  "linhaAluminioId": 1,
  "trespasseCm": "3.0",
  "descontoAlturaCm": "4.0",
  "meiaEsquadria": true
}
```

- `propria` não existe no corpo; a API grava sempre `true`.
- Em `VIDRO_TEMPERADO` e `VIDRO_COMUM`, `linhaAluminioId`, `trespasseCm`, `descontoAlturaCm` e `meiaEsquadria` são ignorados e gravados nulos.
- Em `ALUMINIO`, `linhaAluminioId` é obrigatório e deve ser de linha ativa; `trespasseCm` e `descontoAlturaCm` ausentes copiam os da linha; `meiaEsquadria` ausente vale `true`.

| Situação | Status | `mensagem` | `dados` / `erros` |
|---|---|---|---|
| Sucesso | 201 | "Tipologia cadastrada." | `TipologiaDTO` (com `propria: true`) |
| Nome vazio ou só espaços | 400 | "Informe o nome da tipologia." | `erros` com `nome` |
| Nome acima de 80 caracteres | 400 | "O nome deve ter no máximo 80 caracteres." | `erros` com `nome` |
| Categoria ou modelo inválido | 400 | "Categoria inválida." / "Modelo inválido." | `erros` com o campo |
| Folhas fora de 1 a 8 | 400 | "O número de folhas deve ser de 1 a 8." | `erros` com `folhas` |
| Trespasse ou desconto negativo | 400 | "O trespasse não pode ser negativo." / "O desconto não pode ser negativo." | `erros` com o campo |
| Escala ou limite excedido | 400 | "Valor fora do limite permitido." | `erros` com o campo |
| Alumínio sem `linhaAluminioId` | 400 | "Escolha a linha do perfil." | `erros` com `linhaAluminioId` |
| Linha inexistente ou inativa | 422 | "Escolha uma linha de alumínio ativa." | `erros` com `linhaAluminioId` |
| Nome já usado por tipologia ativa | 422 | "Já existe uma tipologia com esse nome." | `erros` com `nome` |

## DELETE /api/tipologias/{id}

Exclusão lógica (`ativo = false`).

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso (tipologia própria ativa) | 200 | "Tipologia excluída." |
| Tipologia da biblioteca | 422 | "Tipologias da biblioteca não podem ser excluídas." |
| Inexistente ou já excluída | 404 | "Tipologia não encontrada." |

Esta HU passa a aceitar `POST` e `DELETE`; o `PUT` segue respondendo 405 (não há edição). O teste da HU-08 que esperava 405 para `DELETE` passa a esperar 422 para a biblioteca e 200 para as próprias.

## Regras de segurança

- Sem sessão: 401; token restrito de troca de senha: 403.
- O corpo nunca define `propria`, `id` nem `ativo`.
- Nenhuma resposta inclui detalhe de pilha.

## Prévia da lista de corte: função do app e vetores de teste

Função: `listaDeCorte({ larguraCm, alturaCm, folhas, trespasseCm, descontoAlturaCm, meiaEsquadria, quantidade })` em `vidro-app/src/lib/esquadria/listaCorte.ts`, com `decimal.js`, retornando 4 linhas na ordem: Marco superior/inferior, Marco lateral, Folha travessa, Folha montante. Entradas e saídas em texto decimal com ponto.

Regra: `travessa = round1(L / n + T)`; `montante = round1(A - D)`; `round1` é 1 casa decimal HALF_UP; marco usa L e A sem desconto; quantidades: 2, 2, `2n`, `2n`; ângulo do marco "45° / 45°" com meia esquadria e "90° / 90°" sem; folhas "90° / 90°". Fictícios.

| Caso | Entrada (L x A; n; T; D; meia) | Resultado esperado |
|---|---|---|
| P1 | 200 x 120; 4; 3; 4; sim | Marco sup/inf 2 x 200,0 em 45/45; marco lateral 2 x 120,0 em 45/45; travessa 8 x 53,0; montante 8 x 116,0 (igual a V1 da HU-12) |
| P2 | 200 x 120; 2; 3; 4; sim | Travessa 4 x 103,0; montante 4 x 116,0 |
| P3 | 100 x 120; 3; 3; 4; sim | Travessa 6 x 36,3 (de 36,3333); montante 6 x 116,0 (V3 da HU-12) |
| P4 | 100,5 x 120; 2; 3; 4; sim | Travessa 4 x 53,3 (de 53,25, HALF_UP; o bancário daria 53,2) (V4 da HU-12) |
| P5 | 60 x 40; 1; 3; 4; sim | Travessa 2 x 63,0; montante 2 x 36,0 (V5 da HU-12) |
| P6 | 200 x 120; 4; 3; 4; não | Marco em 90/90; demais iguais a P1 (V6 da HU-12) |
| P7 | 200 x 120; 2; 3,5; 4,5; sim | Travessa 4 x 103,5; montante 4 x 115,5 |
| P8 | 200 x 120; 2; 0; 0; sim | Travessa 4 x 100,0; montante 4 x 120,0 (sem folga) |
| P9 | 200 x 120; 2; 3; 120; sim | Sem montante válido: a prévia mostra "Desconto igual ou maior que o vão de exemplo." |

Conferência de P7: 200 / 2 + 3,5 = 103,5; 120 - 4,5 = 115,5.

## Códigos e exceções

400 `MethodArgumentNotValidException` e validações de campo; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404; 422 `NegocioException` (linha inativa, nome repetido, exclusão da biblioteca). Tratados no `GlobalExceptionHandler`.
