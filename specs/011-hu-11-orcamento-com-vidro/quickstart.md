# Guia rápido de validação: HU-11 Montar orçamento com itens de vidro

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API: `docker compose up -d banco api` em `vidro-infra`.
2. Ter ao menos dois clientes (HU-05) e os vidros iniciais cadastrados (HU-06), com os preços de exemplo.
3. Subir o app: `npm run dev` em `vidro-app` e entrar como Administrador.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Orçamentos, "Novo orçamento", escolher cliente e descrever a obra | Rascunho com 1 item (CA-1, FR-001) |
| 2 | Tentar salvar sem cliente | "Escolha o cliente." (FR-001) |
| 3 | Item: Temperado incolor 8mm, 120 por 190 cm, qtd 1 | Desenho proporcional, "120 x 190 cm", valor R$ 866,40 (CA-2) |
| 4 | Tocar em "+ Adicionar item", depois "Remover" no segundo | Item surge e sai (CA-3) |
| 5 | Com um só item, procurar "Remover" | Não disponível (CA-3, FR-003) |
| 6 | Mudar a largura | Resumo atualiza na hora: área, itens, instalação 15%, total (CA-4, SC-001) |
| 7 | Mudar a instalação para 10% e a validade para 20 dias | Resumo recalcula (FR-007, FR-008) |
| 8 | Voltar à lista e reabrir | Rascunho salvo (CA-5, FR-005) |
| 9 | Desligar a rede, criar e editar um orçamento | Funciona; mostra "Sem número" e "Aguardando sincronização" (CA-6, FR-006) |
| 10 | Religar a rede | Orçamento sincroniza, recebe número #000N, sem duplicar (FR-009, SC-004) |
| 11 | Alterar o preço do vidro em Materiais e reabrir um rascunho | Rascunho passa a usar o novo preço ao salvar (FR-011) |
| 12 | Enviar um orçamento (HU-13) e depois alterar o preço do vidro | Valor do orçamento enviado não muda (SC-005) |
| 13 | Verificar a tela em 320, 390 e 820 px e desktop | Sem rolagem horizontal (SC-003) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/orcamentos -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"idLocal\":\"0b6f6e0e-2f0e-4a53-9d58-6a5b1a2c3d4e\",\"clienteId\":1,\"descricao\":\"Teste\",\"itens\":[{\"tipo\":\"VIDRO\",\"materialId\":1,\"larguraCm\":\"120.0\",\"alturaCm\":\"190.0\",\"quantidade\":1}]}"
```
Esperado: 201 e totais calculados; repetir a mesma chamada devolve 200 com o mesmo orçamento (D6).

## Testes automatizados

`mvn test` em `vidro-api` (os testes de cálculo são os primeiros a escrever e a passar); `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request. Conferir que `vetores-calculo.json` é idêntico nos dois repositórios.
