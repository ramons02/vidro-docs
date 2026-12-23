# Contrato da API: assinatura eletrônica da proposta (HU-14)

Base: `/api/orcamentos/{id}/assinatura`. Controlador `AssinaturaController` com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas no envelope `ApiResponse`. Mensagens em português do Brasil.

## POST /api/orcamentos/{id}/assinatura

Registra a assinatura do cliente.

`AssinaturaRequest`:
```json
{ "imagemPng": "iVBORw0KGgoAAAANSUhEUgAA..." }
```
`imagemPng` é o PNG em base64 puro (sem o prefixo `data:image/png;base64,`).

| Situação | Status | `mensagem` |
|---|---|---|
| Registrada | 201 | "Proposta assinada." |
| Imagem inválida, vazia, grande demais ou não PNG | 400 | "Assinatura inválida. Desenhe novamente." |
| Orçamento Rascunho ou Recusado | 409 | "Envie a proposta para colher a assinatura." |
| Já assinada | 409 | "Proposta já assinada." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |
| Falha ao gerar o PDF assinado | 500 | "Não foi possível registrar a assinatura. Tente novamente." (nada é gravado) |

`dados` em 201: `AssinaturaDTO`.

## GET /api/orcamentos/{id}/assinatura

200 com `AssinaturaDTO`; 404 "Proposta ainda não assinada." quando não houver.

`AssinaturaDTO`:
```json
{
  "assinadoEm": "2026-12-23T10:20:00-03:00",
  "assinadoEmTexto": "23/12/2026 10:20",
  "assinadoPor": "Maria Fernandes",
  "codigoVerificacao": "3F9A-12BC-77D0-A1E4",
  "imagemPng": "iVBORw0KGgoAAAANSUhEUgAA..."
}
```
O DTO NÃO devolve IP, aparelho nem hash do documento.

## Integração com a proposta (HU-13)

- `GET /api/orcamentos/{id}/proposta`: o campo `assinatura` passa a trazer `{ "assinadoEmTexto", "assinadoPor", "codigoVerificacao" }` quando houver assinatura, e nulo quando não houver.
- `GET /api/orcamentos/{id}/proposta.pdf` e `GET /api/publico/propostas/{token}`: servem a versão mais recente, com a assinatura quando existir.

## Regras de segurança e erros

- Sem token 401; sessão restrita 403; imagem, IP e aparelho fora de log.
- O IP vem de `X-Forwarded-For` do proxy da infra (único caminho até a API); o aparelho vem de `User-Agent`, truncado em 300 caracteres.
- Nenhuma rota de alteração ou exclusão existe; o banco bloqueia `UPDATE` e `DELETE`.
- `NegocioException` vira 422; conflitos de estado, 409.
