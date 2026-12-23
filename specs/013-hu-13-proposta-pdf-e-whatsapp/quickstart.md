# Guia rápido de validação: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API (`docker compose up -d banco api` em `vidro-infra`), com `ARTE_VIDROS_ARQUIVOS` e `ARTE_VIDROS_URL_PUBLICA` definidos no `.env` local, e o app (`npm run dev` em `vidro-app`).
2. Ter um cliente fictício com telefone `(31) 98822-1010`, outro sem telefone, e um orçamento Rascunho com um item de vidro (R$ 866,40) e um de esquadria (R$ 1.668,96), instalação 15%.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir o orçamento e tocar em "Proposta" | Folha com logo, #número, validade "válida por 15 dias a partir do envio", cliente, itens, instalação e total R$ 2.915,66 (CA-1, FR-001) |
| 2 | Tocar em "Gerar PDF" | PDF A4 com a logo e o aviso "Rascunho: valores sujeitos a alteração" (CA-2, FR-002) |
| 3 | Desligar a rede e tocar em "Enviar por WhatsApp" | "O envio exige conexão. O orçamento continua como Rascunho." (CA-5, FR-005) |
| 4 | Religar a rede e tocar em "Enviar por WhatsApp" | Abre o WhatsApp para 5531988221010 com a mensagem e o link (CA-3, FR-003, FR-016) |
| 5 | Voltar ao orçamento | Status Enviado, validade "válida até" 15 dias depois do envio, valores iguais (CA-4, FR-004, FR-011) |
| 6 | Mudar o preço do vidro em Materiais e reabrir a proposta | Valores não mudam (SC-005) |
| 7 | Tentar enviar o orçamento do cliente sem telefone | "O cliente não tem telefone cadastrado." e continua Rascunho (FR-006) |
| 8 | Reenviar o orçamento Enviado | Abre o mesmo link e o status não muda (FR-010) |
| 9 | Abrir o link público em janela sem login | O PDF abre com os mesmos valores (FR-008) |
| 10 | Alterar um caractere do token | 404 "Proposta não encontrada ou expirada." (SC-004) |
| 11 | Conferir 320, 390 e 820 px e desktop | Sem rolagem horizontal (SC-002) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/orcamentos/ID/enviar -H "Authorization: Bearer TOKEN"
```
Esperado: 200 com `urlWhatsapp`, `validoAte` e `status` ENVIADO; repetir devolve o mesmo link.

## Conferir segurança

- Procurar token, telefone e nome do cliente nos registros da API e do proxy: não podem aparecer (SC-006).
- Rota pública sem token válido: 404 uniforme.
- Apagar o arquivo do PDF no volume e abrir o link: o PDF é regenerado com os mesmos valores (FR-009).

## Testes automatizados

`mvn test` em `vidro-api` (inclui extração de texto do PDF); `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
