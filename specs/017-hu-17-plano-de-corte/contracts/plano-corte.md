# Contrato da API: plano de corte (HU-17)

Bases: `/api/plano-corte` e `/api/parametros-producao`. Todo controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas em `ApiResponse`, exceto o PDF. Medidas em cm e metros como decimais em texto JSON, nunca `float`.

## GET /api/plano-corte/{orcamentoId}

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Plano de corte calculado." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Status diferente de Aprovado | 422 | "O plano de corte só é gerado para orçamento Aprovado." |
| Sem esquadria | 422 | "Este orçamento não tem esquadria de alumínio." |

`dados` (`PlanoCorteDTO`), caso de referência (vão 200 x 120, 4 folhas, Suprema 25, trespasse 3, desconto 4, barra 600, serra 0,3):
```json
{
  "orcamentoId": 144,
  "numero": "#0144",
  "cliente": "Ana Paula Lima",
  "comprimentoBarraCm": "600.0",
  "perdaSerraCm": "0.3",
  "linhasUsadas": [ { "linha": "Suprema 25", "trespasseCm": "3.0", "descontoAlturaCm": "4.0" } ],
  "totalPerfilMetros": "19.92",
  "totalBarras": 5,
  "grupos": [
    {
      "perfil": "Marco Suprema 25", "cor": "Branco", "totalPecas": 4, "totalMetros": "6.40",
      "barras": [
        { "numero": 1, "usadoCm": "520.6", "sobraCm": "79.4",
          "pecas": [
            { "itemId": 901, "peca": "Marco superior/inferior", "medidaCm": "200.0", "angulo": "45° / 45°" },
            { "itemId": 901, "peca": "Marco superior/inferior", "medidaCm": "200.0", "angulo": "45° / 45°" },
            { "itemId": 901, "peca": "Marco lateral", "medidaCm": "120.0", "angulo": "45° / 45°" } ] },
        { "numero": 2, "usadoCm": "120.0", "sobraCm": "480.0", "pecas": [ { "itemId": 901, "peca": "Marco lateral", "medidaCm": "120.0", "angulo": "45° / 45°" } ] }
      ]
    },
    { "perfil": "Travessa Suprema 25", "cor": "Branco", "totalPecas": 8, "totalMetros": "4.24",
      "barras": [ { "numero": 1, "usadoCm": "426.1", "sobraCm": "173.9", "pecas": [] } ] },
    { "perfil": "Montante Suprema 25", "cor": "Branco", "totalPecas": 8, "totalMetros": "9.28",
      "barras": [ { "numero": 1, "usadoCm": "581.2", "sobraCm": "18.8", "pecas": [] },
                  { "numero": 2, "usadoCm": "348.6", "sobraCm": "251.4", "pecas": [] } ] }
  ],
  "pecasForaDaBarra": [],
  "avisos": [],
  "podeEnviar": true,
  "envios": [ { "id": 3, "enviadoEm": "2026-12-23T10:15:00-03:00" } ]
}
```
(`pecas: []` nos exemplos acima está abreviado; a resposta real traz todas as peças de cada barra.) `pecasForaDaBarra` traz `{ itemId, peca, medidaCm }` e gera o aviso "Peça de 700,0 cm maior que a barra de 600,0 cm."; com ele `podeEnviar` é falso.

## POST /api/plano-corte/{orcamentoId}/pdf

Sem corpo. 200 `application/pdf`, `Content-Disposition: attachment; filename="plano-corte-0144.pdf"`. Erros 404 e 422 (status, sem esquadria, `podeEnviar` falso) em `ApiResponse`.

## POST /api/plano-corte/{orcamentoId}/envios

Registra o envio depois de concluído no aparelho. Sem corpo. 201 "Envio registrado." ou 422 "Há pendências no plano de corte."

## GET /api/parametros-producao

200 `{ "comprimentoBarraCm": "600.0", "perdaSerraCm": "0.3" }`.

## PUT /api/parametros-producao

Request `ParametrosProducaoRequest`: `{ "comprimentoBarraCm": "600.0", "perdaSerraCm": "0.5" }`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Parâmetros de corte salvos." |
| Perda de serra fora de 0 a 1 cm | 400 | "A perda de serra deve ficar entre 0 e 1 cm." |
| Barra menor ou igual a zero ou acima de 1.200 cm | 400 | "O comprimento da barra deve ser maior que zero e no máximo 1.200 cm." |

## Regras de segurança

- Todas as rotas exigem token de Administrador; sem token, 401.
- Nenhum log com nome ou dados do cliente.
- O PDF não é gravado no servidor.
