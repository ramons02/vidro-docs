# Guia rápido de validação: HU-27 Gerar contratos e recibos

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Ter um orçamento Aprovado de cliente fictício com telefone e um orçamento em Rascunho.
3. Subir o app: `npm run dev` em `vidro-app` e entrar com um administrador de teste.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Mais, Contratos e recibos e escolher o orçamento Aprovado | Contrato com contratada, contratante, objeto, valor, prazo e garantia (CA-1) |
| 2 | Gerar o contrato com entrada 40%, prazo 20 e garantia 6 | Texto e valores refletem os números informados (FR-003) |
| 3 | Gerar de novo | O contrato anterior é substituído (FR-004) |
| 4 | Trocar para a aba Recibo | Recibo com nome do cliente, valor sugerido e referência ao orçamento (CA-2, FR-006) |
| 5 | Tentar um valor maior que o saldo | "A soma dos recibos não pode passar do valor do orçamento." (FR-006) |
| 6 | Cancelar um recibo | Sai da soma; o número não é reaproveitado (FR-007) |
| 7 | Tocar em "Gerar PDF" no contrato e no recibo | Arquivos com a logo, sem campo `{{...}}` (CA-3, SC-004, SC-006) |
| 8 | Tocar em "Enviar por WhatsApp" no celular | Abre o compartilhamento com o PDF; conversa com o cliente (CA-4) |
| 9 | Repetir no desktop | PDF baixado e conversa aberta pelo link do WhatsApp com o telefone (FR-009) |
| 10 | Editar uma cláusula do modelo e salvar | Aviso de exemplo some; novo contrato usa o texto novo; contrato antigo permanece igual (CA-5, FR-010, SC-005) |
| 11 | Salvar o modelo com `{{xyz}}` | "Campo desconhecido: {{xyz}}." (FR-011) |
| 12 | Escolher o orçamento em Rascunho | "Contrato e recibo só podem ser gerados para orçamento aprovado." (FR-002) |
| 13 | Desligar a rede e abrir a tela | "Sem conexão. Contratos e recibos exigem conexão." (FR-015) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/contratos -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d "{\"orcamentoId\":144}"
curl -o contrato.pdf http://localhost:8080/api/contratos/5/pdf -H "Authorization: Bearer <token>"
```
Esperado: 201 com o contrato e um PDF válido; sem o cabeçalho `Authorization`: 401.

## Conferir cálculo e segurança

- Entrada mais restante é igual ao valor total em vários percentuais, inclusive os que geram centavos quebrados (SC-002).
- Procurar nome, telefone, complemento e texto dos documentos nos registros da API: não podem aparecer (FR-018).
- Rodar `ControllersProtegidosTest`: os três controladores exigem Administrador (FR-016).
- Medir os toques e o tempo do PDF em rede 4G (SC-001).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
