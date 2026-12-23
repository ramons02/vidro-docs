# Contrato da API: acompanhamento de orçamentos (HU-15)

Base: `/api/orcamentos`. Rotas adicionadas ao `OrcamentoController` (HU-11), que tem `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas no envelope `ApiResponse`. Mensagens em português do Brasil.

## GET /api/orcamentos

Lista paginada.

| Parâmetro | Tipo | Observação |
|---|---|---|
| `status` | opcional | `RASCUNHO`, `ENVIADO`, `APROVADO` ou `RECUSADO`; outro valor responde 400 "Status inválido." |
| `busca` | opcional | parte do nome do cliente (sem diferenciar maiúsculas e acentos) ou número com ou sem `#` |
| `pagina` | opcional | a partir de 0 (padrão 0) |
| `tamanho` | opcional | padrão 20, máximo 100 (acima disso vale 100) |

200 com:
```json
{
  "sucesso": true, "mensagem": "OK",
  "dados": {
    "itens": [
      { "id": 41, "idLocal": "uuid", "numero": 148, "numeroFormatado": "#0148",
        "clienteNome": "Maria Fernandes", "descricao": "Box de banheiro",
        "valorTotal": "1850.00", "status": "APROVADO",
        "enviadoEm": "2026-12-10T09:00:00-03:00", "decididoEm": "2026-12-12T14:30:00-03:00",
        "assinado": true, "atualizadoEm": "2026-12-12T14:30:00-03:00" }
    ],
    "pagina": 0, "tamanho": 20, "total": 37
  },
  "erros": []
}
```

Ordenação por `numero` decrescente. Lista vazia devolve `itens: []` e `total: 0` com 200.

## POST /api/orcamentos/{id}/aprovar

Sem corpo. Marca o orçamento Enviado como Aprovado e grava `decididoEm` e `decididoPor`.

| Situação | Status | `mensagem` |
|---|---|---|
| Aprovado agora | 200 | "Orçamento aprovado." |
| Já estava Aprovado | 200 | "Orçamento aprovado." (sem alterar data nem usuário) |
| Rascunho ou Recusado | 409 | "Só orçamento Enviado pode ser aprovado ou recusado." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |

`dados`: `OrcamentoResumoDTO` atualizado.

## POST /api/orcamentos/{id}/recusar

Sem corpo. Marca o orçamento Enviado como Recusado.

| Situação | Status | `mensagem` |
|---|---|---|
| Recusado agora | 200 | "Orçamento recusado." |
| Já estava Recusado | 200 | "Orçamento recusado." (sem alterar data nem usuário) |
| Rascunho ou Aprovado | 409 | "Só orçamento Enviado pode ser aprovado ou recusado." |
| Orçamento assinado | 409 | "Orçamento assinado não pode ser recusado." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |

## Rotas herdadas bloqueadas

O `OrcamentoController` NÃO expõe inativar (`toggle-status`), excluir nem a listagem genérica sem filtro: respondem 404 ou 405 (teste dedicado). O `ControllersProtegidosTest` continua cobrindo o controlador.

## Navegação no app (referência)

| Status | Ao tocar na lista |
|---|---|
| Rascunho | `/sistema/orcamentos/[ref]` (editor, HU-11) |
| Enviado | `/sistema/orcamentos/[ref]/proposta` (reenviar, assinar, Aprovar, Recusar) |
| Aprovado | `/sistema/orcamentos/[ref]/relatorio` (abas) |
| Recusado | `/sistema/orcamentos/[ref]/proposta` somente leitura |

## Regras de segurança e erros

- Sem token 401; sessão restrita 403.
- Nomes de clientes, números e valores fora de log.
- Parâmetros de busca sempre ligados à consulta (sem concatenação), com escape de `%` e `_`.
- `NegocioException` vira 422; conflito de estado, 409.
