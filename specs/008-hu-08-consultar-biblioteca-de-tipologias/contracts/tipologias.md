# Contrato da API: tipologias, consulta (HU-08)

Base: `/api/tipologias`. Todas as respostas usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. O controlador inteiro tem `@PreAuthorize("hasRole('ADMIN')")`; sem sessão: 401; token restrito de troca de senha: 403. Esta HU expõe só leitura; o cadastro e a exclusão das próprias entram na HU-09 no mesmo controlador.

## TipologiaDTO

```json
{
  "id": 9,
  "nome": "Janela 2 folhas",
  "categoria": "ALUMINIO",
  "folhas": 2,
  "modelo": "JANELA",
  "propria": false,
  "linhaAluminioId": null,
  "linhaAluminioNome": null,
  "trespasseCm": null,
  "descontoAlturaCm": null,
  "meiaEsquadria": true,
  "ativo": true,
  "dataHoraCriacao": "2026-12-23T10:00:00-03:00"
}
```

- `categoria`: `VIDRO_TEMPERADO`, `VIDRO_COMUM` ou `ALUMINIO`. Rótulos no app: "Vidro temperado", "Vidro comum", "Alumínio".
- `modelo`: `JANELA`, `PORTA`, `BOX` ou `VIDRO_FIXO`. Rótulos: "Janela", "Porta", "Box", "Vidro fixo".
- Nas de biblioteca de alumínio, `linhaAluminioId`, `linhaAluminioNome`, `trespasseCm` e `descontoAlturaCm` são nulos: valem os da linha escolhida no orçamento (research D2).
- Nas próprias de alumínio, esses campos vêm preenchidos (HU-09), com decimais em string com ponto (`"3.0"`), igual à HU-07, à HU-11 e à HU-22.
- Demais categorias: `meiaEsquadria` nulo.

## GET /api/tipologias

Sem parâmetros. 200 com a lista de `TipologiaDTO` ativas, nesta ordem: próprias (mais recentes primeiro) e depois a biblioteca por `id`. O filtro por categoria é feito no app (FR-002).

## GET /api/tipologias/{id}

200 com `TipologiaDTO`; 404 "Tipologia não encontrada." se o id não existe ou está inativo.

## Rotas de escrita nesta HU

Nenhuma. `PUT` e `DELETE` em `/api/tipologias/{id}` respondem 405 nesta HU; a HU-09 passa a aceitar `DELETE` só nas tipologias próprias (FR-008, FR-010). O `POST` e o `DELETE` (este só para tipologias próprias, com 422 para as da biblioteca) são criados na HU-09, que atualiza o teste de somente leitura.

## Endereço de "Usar" no app (FR-004)

`/sistema/orcamentos/novo?tipologia=<id>`. A tela de novo orçamento lê o parâmetro, busca a tipologia (ou a cópia local) e abre o item de vidro (HU-11) quando `categoria` é de vidro, ou o item de esquadria (HU-12) quando é `ALUMINIO`.

## Regras de segurança

- `@PreAuthorize("hasRole('ADMIN')")` na classe; rotas herdadas protegidas pelo `PerfilHerdadoConfig`; controlador em `ControllersProtegidosTest`.
- Nenhuma resposta inclui detalhe de pilha.

## Códigos e exceções

401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado; 405 método não permitido. Tratados no `GlobalExceptionHandler`.
