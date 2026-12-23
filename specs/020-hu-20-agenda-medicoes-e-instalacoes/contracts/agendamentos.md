# Contrato da API: agenda (HU-20)

Base: `/api/agendamentos`. Controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas em `ApiResponse`. Datas `AAAA-MM-DD`, horas `HH:mm`, fuso America/Sao_Paulo.

`AgendamentoDTO`:
```json
{
  "id": 31, "tipo": "MEDICAO",
  "cliente": { "id": 5, "nome": "Ana Paula Lima" },
  "orcamento": { "id": 144, "numero": "#0144" },
  "data": "2026-12-24", "hora": "14:00",
  "endereco": "Rua das Acácias, 120, Belo Horizonte",
  "observacao": "Levar trena a laser",
  "situacao": "AGENDADO",
  "rotuloDia": "AMANHA"
}
```
`rotuloDia` é `HOJE`, `AMANHA` ou nulo; `orcamento` é nulo quando não há vínculo.

## GET /api/agendamentos

Parâmetros opcionais: `incluirCancelados` (padrão falso), `de` e `ate` (padrão: de hoje em diante), `limite` (padrão 100, máximo 500), `orcamentoId`. Ordem: `data`, `hora`, `id`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Agenda carregada." |
| Período inválido | 400 | "Período inválido." |

Com `orcamentoId`, devolve os compromissos do orçamento (sem filtro de data, cancelados só se `incluirCancelados`), usado na tela do orçamento (CA-5).

## GET /api/agendamentos/proximos?limite=3

Compromissos `AGENDADO` a partir de agora (data e hora), limite padrão 3 e máximo 20, para a tela Início (CA-4). 200 "Próximos compromissos carregados."

## GET /api/agendamentos/{id}

Herdado do `GenericController`. 200 com `AgendamentoDTO`; 404 "Compromisso não encontrado."

## POST /api/agendamentos

Request `AgendamentoRequest`:
```json
{ "tipo": "MEDICAO", "clienteId": 5, "orcamentoId": 144, "data": "2026-12-24", "hora": "14:00",
  "endereco": "Rua das Acácias, 120, Belo Horizonte", "observacao": null }
```

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 201 | "Compromisso marcado." |
| Campo obrigatório ausente | 400 | "Informe o tipo, o cliente, a data, a hora e o endereço." |
| Hora inválida | 400 | "Informe uma hora válida." |
| Data anterior a hoje | 422 | "A data não pode ser anterior a hoje." |
| Cliente inexistente ou inativo | 422 | "Cliente não encontrado ou inativo." |
| Orçamento de outro cliente | 422 | "O orçamento não é deste cliente." |
| Instalação com orçamento não Aprovado | 422 | "Instalação só pode ser ligada a orçamento Aprovado." |

`dados`: `AgendamentoDTO` e `avisos`, por exemplo `["Já existe compromisso neste horário."]`.

## PUT /api/agendamentos/{id}

Mesmo corpo e validações; 200 "Compromisso atualizado." Compromisso cancelado: 422 "Compromisso cancelado não pode ser editado."; inexistente: 404.

## POST /api/agendamentos/{id}/cancelar

Sem corpo. 200 "Compromisso cancelado." Já cancelado: 200 idempotente. Inexistente: 404.

## Rotas herdadas

`GET /api/agendamentos/{id}` e a listagem genérica estão protegidas pelo mesmo `@PreAuthorize` (e pelo `PerfilHerdadoConfig`); a listagem de `GET /api/agendamentos` é sobrescrita pela regra acima. Não existe `DELETE`: o fluxo é cancelar.

## Regras de segurança

- Todas as rotas exigem token de Administrador; sem token, 401.
- Nenhum log com nome do cliente ou endereço.
- Erros sem detalhe de pilha.
