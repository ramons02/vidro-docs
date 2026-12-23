# Contrato da API: esquadria no orçamento (HU-12)

A esquadria é um tipo de item do contrato `/api/orcamentos` (HU-11). Este contrato descreve o que muda nele e as rotas de apoio. Todos os controladores têm `@PreAuthorize("hasRole('ADMIN')")` na classe e respondem no envelope `ApiResponse`.

## Item de esquadria no POST e PUT /api/orcamentos

Item com `tipo = ESQUADRIA` leva o bloco `esquadria`:

```json
{
  "idLocal": "uuid",
  "tipo": "ESQUADRIA",
  "materialId": 3,
  "larguraCm": "200.0",
  "alturaCm": "120.0",
  "quantidade": 1,
  "esquadria": { "tipologiaId": 7, "linhaId": 2, "corId": 1 }
}
```

O servidor ignora cortes e valores enviados e recalcula tudo.

| Situação | Status | `mensagem` |
|---|---|---|
| Salvo | 200 ou 201 | as do contrato da HU-11 |
| Bloco `esquadria` ausente em item ESQUADRIA | 400 | "Informe a tipologia, a linha e a cor." |
| Tipologia inexistente, inativa ou que não é de alumínio | 422 | "Tipologia inválida. Escolha uma tipologia de alumínio." |
| Linha inexistente ou inativa | 422 | "Linha inativa. Escolha outra linha." |
| Cor inexistente ou inativa | 422 | "Cor inválida." |
| Altura menor ou igual ao desconto | 422 | "A altura deve ser maior que o desconto da linha (N cm)." |
| Orçamento fora de Rascunho | 409 | "Orçamento enviado não pode ser alterado." |

## Item no OrcamentoDTO

Acrescenta ao item (`tipo = ESQUADRIA`):

```json
{
  "valorVidro": "912.00",
  "valorItem": "1668.96",
  "esquadria": {
    "tipologiaId": 7, "tipologiaNome": "Janela 4 folhas",
    "linhaId": 2, "linhaNome": "Suprema 25", "corId": 1, "corNome": "Branco",
    "numFolhas": 4, "marcoMeiaEsquadria": true,
    "precoMetro": "38.00", "trespasseCm": "3.0", "descontoAlturaCm": "4.0",
    "perfilTotalM": "19.920", "valorPerfil": "756.96",
    "cortes": [
      { "ordem": 1, "peca": "Marco superior/inferior", "perfil": "Marco Suprema 25", "quantidade": 2, "medidaCm": "200.0", "anguloGraus": 45 },
      { "ordem": 2, "peca": "Marco lateral", "perfil": "Marco Suprema 25", "quantidade": 2, "medidaCm": "120.0", "anguloGraus": 45 },
      { "ordem": 3, "peca": "Folha travessa", "perfil": "Travessa Suprema 25", "quantidade": 8, "medidaCm": "53.0", "anguloGraus": 90 },
      { "ordem": 4, "peca": "Folha montante", "perfil": "Montante Suprema 25", "quantidade": 8, "medidaCm": "116.0", "anguloGraus": 90 }
    ]
  }
}
```

## GET /api/cores-aluminio

Lista as cores ativas, ordenadas por nome. 200 com `[{ "id": 1, "nome": "Branco" }]`. Usada pelo app para preencher e guardar a lista offline. Controlador `CorAluminioController` somente leitura.

## Dados de apoio (contratos das outras HUs)

- Linhas ativas: `GET /api/linhas-aluminio` (HU-07).
- Tipologias ativas: `GET /api/tipologias` (HU-08, sem parâmetros; o app filtra a categoria `ALUMINIO`).
- Vidros ativos: `GET /api/materiais?categoria=VIDRO` (HU-06).

O app guarda essas respostas no aparelho (HU-22) para calcular offline.

## Regras de segurança e erros

- Sem token: 401; sessão restrita: 403; sem dados pessoais nem medidas em log.
- `NegocioException` vira 422; conflito de versão, 409 (HU-11).
