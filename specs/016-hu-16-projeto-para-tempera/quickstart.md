# Guia rápido de validação: HU-16 Gerar o projeto para têmpera

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco, API e app como na HU-01.
2. Carga de teste: linha "Suprema 25" (trespasse 3, desconto de altura 4, folgas de vidro 6 e 7) e linha "Gold 30" sem folgas de vidro; material "Temperado incolor 8mm" (categoria Vidro, 8 mm, temperado) do fornecedor fictício "Vidros BH Têmpera" com WhatsApp; material "Comum incolor 4mm" (não temperado).
3. Criar um orçamento, enviá-lo e aprová-lo (os itens ficam congelados) com: janela de 4 folhas, vão 200 x 120, Suprema 25, vidro temperado 8 mm; e um vidro avulso temperado 100 x 80, quantidade 2; e um vidro comum.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir o orçamento Aprovado e tocar em "Projeto p/ têmpera" | Lista com folha da esquadria 4 peças de 47,0 x 109,0 cm, 8 mm, e vidro avulso 2 peças de 100,0 x 80,0 cm (CA-1) |
| 2 | Conferir cabeçalho e rodapé da lista | Tipo, lapidação Reta, "Sem furos", fornecedor e área total 2,05 + 1,60 = 3,65 m² (CA-2) |
| 3 | Ver o aviso de itens fora | "1 item sem têmpera ficou fora da lista." (FR-007) |
| 4 | Informar Polida e 2 furos de 12 mm no vidro avulso e salvar | Dados mantidos ao recarregar (FR-006) |
| 5 | Mudar as folgas de vidro da linha para 7 e 8 e recarregar a aba | A lista continua com 47,0 x 109,0 cm (folgas guardadas, SC-006) |
| 6 | Tocar em "Atualizar folgas da linha" antes de qualquer envio | Vidros passam a 46,0 x 108,0 cm (FR-015) |
| 7 | Tocar em "Enviar para a têmpera", escolher PDF | PDF baixado; envio no histórico (CA-3, FR-014) |
| 8 | Escolher WhatsApp | Abre conversa com o número do fornecedor e mensagem pronta (CA-3) |
| 9 | Desligar a rede e tocar em enviar | "Sem conexão. Conecte-se para enviar." (FR-011) |
| 10 | Abrir um orçamento Enviado | Aba não oferecida; API responde 422 (FR-001) |
| 11 | Depois do envio, tocar em "Atualizar folgas da linha" | Botão desabilitado; a API responde 409 (FR-015) |
| 12 | Em uma esquadria cuja linha "Gold 30" não tem folgas, abrir a aba | Aviso "Informe as folgas de vidro da linha Gold 30." e envio desabilitado (FR-004) |

## Conferir pela API

```text
curl -i http://localhost:8080/api/projeto-tempera/144 -H "Authorization: Bearer <token de teste>"
```
Esperado, com as folgas originais 6 e 7 (antes do passo 6): 200 com `grupos`, `areaTotalM2` igual a `"3.65"` e `podeEnviar` verdadeiro. Sem token: 401.

## Conferir o PDF

Abrir o PDF: logo, número, cliente, todas as peças da tela e a mesma área total (SC-004).

## Conferir segurança

- Procurar nome e telefone do cliente nos registros da API: não podem aparecer.
- Rodar `ControllersProtegidosTest`.

## Testes automatizados

`mvn test` em `vidro-api` (grupo `projetotempera` roda sem banco no cálculo); `npm test` e `npm run e2e` em `vidro-app`; a checagem de tipos (`tsc` sem emissão de arquivos) e o build antes do pull request.
