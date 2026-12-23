# Contrato da API: orçamentos com itens de vidro (HU-11)

Base: `/api/orcamentos`. Controlador `OrcamentoController` com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas no envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Valores monetários como string decimal com ponto no JSON (`"2548.86"`); o app formata em R$ com vírgula. Medidas em cm, áreas em m².

## POST /api/orcamentos

Cria o rascunho (idempotente por `idLocal`).

`OrcamentoRequest`:
```json
{
  "idLocal": "0b6f6e0e-2f0e-4a53-9d58-6a5b1a2c3d4e",
  "clienteId": 12,
  "descricao": "Box de banheiro",
  "percentualInstalacao": "15.00",
  "validadeDias": 15,
  "itens": [
    { "idLocal": "uuid", "tipo": "VIDRO", "materialId": 3, "larguraCm": "120.0", "alturaCm": "190.0", "quantidade": 1 }
  ]
}
```

`percentualInstalacao` e `validadeDias` são opcionais (padrões 15,00 e 15).

| Situação | Status | `mensagem` |
|---|---|---|
| Criado | 201 | "Orçamento criado." |
| `idLocal` já existente | 200 | "Orçamento já sincronizado." (devolve o existente) |
| Cliente ausente ou inativo | 422 | "Escolha o cliente." |
| Descrição vazia | 400 | "Informe a descrição da obra." |
| Sem item | 422 | "O orçamento precisa de ao menos um item." |
| Medida ou quantidade inválida | 400 | "Informe a largura." / "Informe a altura." / "Informe a quantidade." (`erros` com campo e posição) |
| Material inativo ou que não é vidro em m² | 422 | "Material inativo. Escolha outro tipo de vidro." |

## GET /api/orcamentos/{id}

200 com `OrcamentoDTO`; 404 "Orçamento não encontrado.".

## PUT /api/orcamentos/{id}

Corpo igual ao POST mais `versao` (obrigatória). Itens enviados com `id` são atualizados; itens do servidor ausentes no corpo ficam `ativo = false`.

| Situação | Status | `mensagem` |
|---|---|---|
| Salvo | 200 | "Orçamento salvo." |
| Versão desatualizada | 409 | "O orçamento foi alterado em outro aparelho." com `dados` = `OrcamentoDTO` atual |
| Status diferente de Rascunho | 409 | "Orçamento enviado não pode ser alterado." |
| Demais validações | as do POST | |

## OrcamentoDTO

```json
{
  "id": 41, "idLocal": "uuid", "numero": 148, "numeroFormatado": "#0148",
  "clienteId": 12, "clienteNome": "Maria Fernandes",
  "descricao": "Box de banheiro", "status": "RASCUNHO",
  "percentualInstalacao": "15.00", "validadeDias": 15,
  "areaTotalM2": "2.2800", "valorItens": "866.40", "valorInstalacao": "129.96", "valorTotal": "996.36",
  "versao": 3, "atualizadoEm": "2026-12-23T10:15:00-03:00",
  "itens": [
    { "id": 90, "idLocal": "uuid", "posicao": 1, "tipo": "VIDRO", "materialId": 3,
      "vidroNome": "Temperado incolor 8mm", "vidroPrecoM2": "380.00",
      "larguraCm": "120.0", "alturaCm": "190.0", "quantidade": 1,
      "areaM2": "2.2800", "valorItem": "866.40" }
  ]
}
```

## Regras de segurança e erros

- Sessão restrita (`TROCA_SENHA`) e sem token: 403 e 401, tratados no `GlobalExceptionHandler`.
- O servidor ignora valores calculados vindos do cliente e recalcula tudo.
- Nenhum log com descrição, nome do cliente ou valores.
- `NegocioException` vira 422; conflito de versão 409.
- Os totais e a numeração existem só no servidor; o app mostra a prévia local até sincronizar.
