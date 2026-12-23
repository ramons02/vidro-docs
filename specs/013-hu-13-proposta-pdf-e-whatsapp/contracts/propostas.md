# Contrato da API: proposta em PDF e envio por WhatsApp (HU-13)

Controladores `PropostaController` (base `/api/orcamentos/{id}`) e `PropostaPublicaController` (base `/api/publico/propostas`). O primeiro tem `@PreAuthorize("hasRole('ADMIN')")` na classe; o segundo é a única rota pública, listada em `PUBLICOS` no `ControllersProtegidosTest`. Respostas JSON no envelope `ApiResponse`; o PDF é binário.

## GET /api/orcamentos/{id}/proposta

Dados da folha da proposta (mesmo conteúdo do PDF). 200 com `PropostaDTO`; 404 "Orçamento não encontrado.".

```json
{
  "numeroFormatado": "#0148",
  "status": "RASCUNHO",
  "emitidaEm": "2026-12-23",
  "validade": { "dias": 15, "validoAte": null, "texto": "válida por 15 dias a partir do envio" },
  "cliente": { "nome": "Maria Fernandes" },
  "descricao": "Box de banheiro",
  "itens": [
    { "posicao": 1, "descricao": "Vidro Temperado incolor 8mm", "detalhe": "120,0 x 190,0 cm, 1 un", "valor": "866.40" },
    { "posicao": 2, "descricao": "Janela 4 folhas, Suprema 25, Branco", "detalhe": "Vão 200,0 x 120,0 cm, vidro Temperado incolor 8mm", "valor": "1668.96" }
  ],
  "valorItens": "2535.36",
  "instalacao": { "percentual": "15.00", "valor": "380.30" },
  "valorTotal": "2915.66",
  "assinatura": null
}
```

Depois do envio, `validade.validoAte` traz a data (`2027-01-07`) e `texto` vira "válida até 07/01/2027". O campo `assinatura` é preenchido pela HU-14.

## GET /api/orcamentos/{id}/proposta.pdf

Autenticado (cabeçalho `Authorization`). Devolve `application/pdf` com `Content-Disposition: inline; filename="proposta-0148.pdf"`. Em Rascunho, gera na hora com o aviso e sem gravar; nos demais status, serve o arquivo gravado (regenera se faltar).

| Situação | Status |
|---|---|
| Sucesso | 200 |
| Orçamento inexistente | 404 |
| Falha ao gerar | 500 com `ApiResponse` "Não foi possível gerar a proposta. Tente novamente." |

## POST /api/orcamentos/{id}/enviar

Sem corpo. Gera o PDF, cria o link, congela o orçamento e o marca como Enviado (ou, se já Enviado ou Aprovado, apenas reenvia). Idempotente: repetir devolve o mesmo resultado.

`EnvioDTO`:
```json
{
  "status": "ENVIADO",
  "enviadoEm": "2026-12-23T10:15:00-03:00",
  "validoAte": "2027-01-07",
  "linkPublico": "https://app.exemplo.com.br/api/publico/propostas/TOKEN",
  "mensagem": "Olá, Maria! Segue a proposta #0148 da Arte Vidros, no valor de R$ 2.915,66, válida até 07/01/2027: https://app.exemplo.com.br/api/publico/propostas/TOKEN",
  "urlWhatsapp": "https://wa.me/5531988221010?text=Ol%C3%A1%2C%20Maria..."
}
```

| Situação | Status | `mensagem` |
|---|---|---|
| Enviado ou reenviado | 200 | "Proposta pronta para envio." |
| Orçamento sem item ou total zero | 422 | "O orçamento precisa de itens com valor." |
| Cliente inativo | 422 | "Cliente inativo. Escolha outro cliente ou reative o cadastro." |
| Cliente sem telefone | 422 | "O cliente não tem telefone cadastrado." |
| Telefone inválido | 422 | "Telefone do cliente inválido. Corrija o cadastro." |
| Orçamento Recusado | 409 | "Orçamento recusado não pode ser enviado." |
| Falha ao gerar o PDF | 500 | "Não foi possível gerar a proposta. Tente novamente." (nada é alterado) |
| Orçamento inexistente no servidor | 404 | "Sincronize o orçamento antes de enviar." |

O endereço base do link público vem da configuração `arte-vidros.url-publica` (variável de ambiente), nunca de cabeçalhos da requisição.

## GET /api/publico/propostas/{token}

Público, sem login. 200 `application/pdf`, `Content-Disposition: inline`, `Cache-Control: no-store`, `X-Robots-Tag: noindex`. Token inexistente, expirado ou revogado: 404 com o mesmo corpo `ApiResponse` "Proposta não encontrada ou expirada.". Não registra o caminho nem o token em log.

## Regras de segurança

- Rotas autenticadas exigem Administrador; sessão restrita (`TROCA_SENHA`) recebe 403.
- Nenhum telefone, e-mail ou endereço no PDF nem na resposta pública.
- Limite de tamanho do PDF gerado e tempo máximo de geração de 10 segundos.
- `NegocioException` vira 422; falhas internas não vazam detalhe de pilha.
