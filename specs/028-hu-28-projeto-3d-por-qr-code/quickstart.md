# Guia rápido de validação: HU-28 Mostrar o projeto em 3D por QR Code

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git, com `APP_URL_PUBLICA` apontando para o endereço de teste do app).
2. Ter um orçamento fictício com uma janela de correr de 2 folhas (150 x 120 cm) e um vidro (80 x 200 cm).
3. Subir o app: `npm run dev` em `vidro-app` e entrar com um administrador de teste.

## Conferir pela interface do administrador (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir a proposta do orçamento | QR Code com a chamada "Veja em 3D" (CA-1, FR-001) |
| 2 | Ler o QR Code com a câmera de um celular | Abre `/3d/<token>` (CA-2, FR-003) |
| 3 | Gerar o PDF da proposta e ler o QR Code do PDF | Abre a mesma página (CA-4, SC-005) |
| 4 | Tocar em "Desativar link 3D" | O QR Code some da proposta e aparece "Link 3D desativado"; reabrir a proposta não cria outro link (FR-011) |
| 5 | Abrir de novo o link antigo | "Link inválido ou expirado." (FR-010, SC-006) |
| 6 | Tocar em "Gerar novo link" | Novo QR Code; o link antigo continua inválido (FR-011) |
| 7 | Desligar a rede e abrir a proposta | "QR Code disponível com conexão" no lugar da imagem (FR-014) |

## Conferir pela página pública (320, 390 e 820 px, sem estar logado)

| # | Passo | Resultado esperado |
|---|---|---|
| 8 | Abrir o link em janela anônima | Modelo 3D da janela com as medidas, sem login (CA-2) |
| 9 | Arrastar com um dedo ou com o mouse | O modelo gira (CA-3, FR-006) |
| 10 | Pinça ou roda do mouse | Aproxima e afasta, dentro dos limites (CA-3) |
| 11 | Tocar em "Reiniciar vista" | Volta ao ângulo inicial (FR-006) |
| 12 | Trocar para o item 2 de 2 | Mostra a placa de vidro de 80 x 200 cm e "Quantidade: 2" (FR-007) |
| 13 | Ler o texto da página | Aviso de ilustração, nome e logo Arte Vidros, sem nome do cliente, valores ou número do orçamento (FR-005, FR-009) |
| 14 | Abrir um token inventado | "Link inválido ou expirado." sem outra informação (FR-010) |
| 15 | Abrir em navegador sem WebGL (ou desativar o WebGL) | Mensagem de aviso e lista de medidas (FR-017) |
| 16 | Desligar a rede e abrir o link | "Sem conexão. A visualização 3D exige conexão." (FR-014) |

## Conferir pela API

```text
curl -i http://localhost:8080/api/publico/projeto-3d/<token>
curl -i http://localhost:8080/api/publico/projeto-3d/token-inexistente
curl -i http://localhost:8080/api/projeto-3d/orcamento/144/link
```
Esperado: o primeiro 200 com `Cache-Control: no-store`, `X-Robots-Tag: noindex`, `Referrer-Policy: no-referrer` e sem `Set-Cookie`; o segundo 404 com o corpo igual ao de um token desativado; o terceiro 401 sem o cabeçalho `Authorization`.

## Conferir segurança

- Procurar o token nos registros da API e do proxy: não pode aparecer (FR-016).
- Confirmar que a resposta pública não traz nome, telefone, endereço, valores nem número do orçamento (SC-003).
- Rodar `ControllersProtegidosTest`: só o controlador público consta em `PUBLICOS` (FR-015).
- Medir o tempo até o modelo aparecer em 4G e em celular de entrada (SC-001).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
