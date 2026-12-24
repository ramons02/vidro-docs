# Contrato da API: projeto 3D (HU-28)

Envelope `ApiResponse` nas respostas JSON.

## Administrador (`/api/orcamentos/{id}/projeto-3d`)

| Rota | Efeito |
|---|---|
| `GET` | estado do link (`NAO_CRIADO`, `VIGENTE`, `DESATIVADO`), `url`, foto e posição; não cria nada |
| `POST /link` | obtém ou cria; 422 "O link 3D está desativado. Gere um novo link." |
| `GET /qrcode` | PNG do link vigente |
| `POST /desativar` | 200 "Link 3D desativado." |
| `POST /renovar` | 201 "Novo link 3D criado." |
| `PUT /foto` | multipart `arquivo`; 200 "Foto salva." (apaga a posição); 400 "Envie uma foto JPG ou PNG de até 2 MB." |
| `GET /foto` | imagem |
| `DELETE /foto` | 200 "Foto excluída." |
| `PUT /posicao` | `{ "itemId", "x", "y", "largura", "rotacao", "giro" }`; 200 "Posição salva."; 422 sem foto ou item de outro orçamento |

Orçamento recusado: 409 nas alterações. Inexistente: 404 "Orçamento não encontrado.".

`EnvioDTO` (HU-13) passa a ter o link 3D dentro de `mensagem`.

## Público

- `GET /api/publico/projeto-3d/{token}`: `{ "empresa", "itens": [ { "tipo", "rotulo", "folhas", "corPerfil", "vidro", "larguraCm", "alturaCm", "quantidade" } ], "ambiente": { "indiceItem", "x", "y", "largura", "rotacao", "giro", "larguraPx", "alturaPx" } ou null }`.
- `GET /api/publico/projeto-3d/{token}/foto`: imagem, só com posição salva.

Falhas: 404 "Link inválido ou expirado.", corpo idêntico. Cabeçalhos do FR-014.
