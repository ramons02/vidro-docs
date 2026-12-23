# Contrato da API: projeto 3D por QR Code (HU-28)

Duas áreas: administrativa em `/api/projeto-3d` e pública em `/api/publico/projeto-3d`. As respostas JSON usam o envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

`Projeto3dController` tem `@PreAuthorize("hasRole('ADMIN')")` na classe. `Projeto3dPublicoController` é a única exceção e consta em `PUBLICOS` do `ControllersProtegidosTest`; o `SecurityConfig` libera somente `GET /api/publico/projeto-3d/*`.

## Área administrativa

`Projeto3dLinkDTO`:
```json
{ "orcamentoId": 144, "url": "https://exemplo.com.br/3d/Xk3...43caracteres", "criadoEm": "2026-12-23T10:15:00-03:00", "vigente": true }
```

### GET /api/projeto-3d/orcamento/{orcamentoId}
Consulta o estado sem criar nada. 200 com `{ "estado": "NAO_CRIADO" | "VIGENTE" | "DESATIVADO", "url": "..." }` (`url` só quando `VIGENTE`). 404 "Orçamento não encontrado." Usada pela proposta para decidir o que mostrar.

### POST /api/projeto-3d/orcamento/{orcamentoId}/link
Obtém o link vigente ou cria um, mas só cria quando o orçamento nunca teve link (idempotente).

| Situação | Status | `mensagem` |
|---|---|---|
| Link já existente | 200 | "Link 3D disponível." |
| Link criado | 201 | "Link 3D criado." |
| Link desativado e nenhum vigente | 422 | "O link 3D está desativado. Gere um novo link." |
| Orçamento inexistente | 404 | "Orçamento não encontrado." |

### GET /api/projeto-3d/orcamento/{orcamentoId}/qrcode
Obtém (ou cria, se o orçamento nunca teve link) o link vigente e devolve a imagem; com link desativado responde 422 como a rota acima. 200 `image/png` (resposta binária sem envelope), `Cache-Control: no-store`. Parâmetro opcional `tamanho` em pixels, de 200 a 800 (padrão 480); fora da faixa: 400 "Tamanho inválido." Orçamento inexistente: 404 em `ApiResponse`. O QR Code codifica `url`.

### POST /api/projeto-3d/orcamento/{orcamentoId}/desativar
Desativa o link vigente. 200 "Link 3D desativado." (idempotente: sem link vigente também responde 200).

### POST /api/projeto-3d/orcamento/{orcamentoId}/renovar
Desativa o vigente (se houver) e cria outro. 201 "Novo link 3D criado." com `Projeto3dLinkDTO`.

## Área pública

### GET /api/publico/projeto-3d/{token}
Sem autenticação. 200 com `Projeto3dPublicoDTO`:

```json
{
  "empresa": "Arte Vidros",
  "itens": [
    {
      "tipo": "ESQUADRIA", "rotulo": "Janela de correr 2 folhas", "folhas": 2,
      "corPerfil": "Branco", "vidro": "Temperado incolor 8 mm",
      "larguraCm": 150.0, "alturaCm": 120.0, "quantidade": 1
    },
    {
      "tipo": "VIDRO", "rotulo": "Vidro temperado incolor 8 mm", "folhas": null,
      "corPerfil": null, "vidro": "Temperado incolor 8 mm",
      "larguraCm": 80.0, "alturaCm": 200.0, "quantidade": 2
    }
  ]
}
```

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Projeto 3D." |
| Token inexistente, desativado, de formato inválido ou de orçamento inexistente | 404 | "Link inválido ou expirado." |

O corpo 404 é sempre idêntico e o tempo de resposta é equivalente. Cabeçalhos de toda resposta pública: `Cache-Control: no-store`, `X-Robots-Tag: noindex`, `Referrer-Policy: no-referrer`; nenhum `Set-Cookie`. O DTO NÃO contém nome, telefone ou endereço do cliente, valores em R$, número do orçamento nem observações internas.

## Página pública do app

`GET <app>/3d/<token>` é uma página do app (fora de `/sistema`) que chama `GET /api/publico/projeto-3d/{token}`. Contém `<meta name="robots" content="noindex, nofollow">`, não usa cookies nem scripts de terceiros e não é guardada pelo service worker.

## Regras de segurança

- Sem sessão válida nas rotas administrativas: 401. Sessão com escopo `TROCA_SENHA`: 403.
- O token não é registrado em log da API; o proxy não registra o caminho dessas rotas.
- Nenhuma resposta de erro inclui detalhe de pilha ou SQL.

## Códigos e exceções

400 validação; 401 `AuthenticationException`; 403 `AccessDeniedException`; 404 não encontrado (uniforme na área pública); 422 `NegocioException`. Todos tratados no `GlobalExceptionHandler`.
