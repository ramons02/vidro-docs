# Guia rápido de validação: HU-26 Gerar a lista de compras por fornecedor

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Ter materiais com fornecedores vinculados (HU-06 e HU-21): um perfil em `barra`, um vidro em `m²`, uma roldana em `un` e um material sem fornecedor.
3. Ter um orçamento Aprovado com esquadria de alumínio, vidro e ferragens, e um orçamento em Rascunho.
4. Ter em estoque (HU-25) 2 barras do perfil usado.
5. Subir o app: `npm run dev` em `vidro-app` e entrar com um administrador de teste.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Mais, Lista de compras e escolher o orçamento Aprovado | Materiais agrupados por fornecedor, com quantidade, unidade, preço e subtotal (CA-1) |
| 2 | Conferir a linha do perfil | Quantidade igual ao número de barras do plano de corte (CA-2) |
| 3 | Conferir a linha do vidro | Quantidade em m² igual à área do projeto para têmpera, arredondada para cima (CA-3) |
| 4 | Conferir os totais | Total por fornecedor e total geral corretos (CA-4) |
| 5 | Conferir o abatimento | Perfil mostra necessário 5, em estoque 2, a comprar 3 (FR-007) |
| 6 | Desligar "Abater do estoque" | A comprar passa a ser igual ao necessário e os totais mudam (FR-007) |
| 7 | Conferir o material sem fornecedor | Aparece em "Sem fornecedor", por último, com aviso no topo (FR-008) |
| 8 | Tocar em "Exportar para Excel" | Baixa `lista-compras-orcamento-<número>.xlsx` (CA-5) |
| 9 | Abrir o arquivo no Excel ou no LibreOffice | Mesmas linhas e totais da tela, valores numéricos, sem nome de cliente (SC-004, SC-005) |
| 10 | Escolher o orçamento em Rascunho | "A lista de compras só pode ser gerada para orçamento aprovado." (FR-009) |
| 11 | Desligar a rede e abrir a tela | "Sem conexão. A lista de compras exige conexão." (FR-012) |

## Conferir pela API

```text
curl -i "http://localhost:8080/api/lista-compras/orcamento/144?abaterEstoque=true" -H "Authorization: Bearer <token>"
curl -o lista.xlsx "http://localhost:8080/api/lista-compras/orcamento/144/excel" -H "Authorization: Bearer <token>"
```
Esperado: 200 com o JSON do contrato e o arquivo .xlsx; sem o cabeçalho `Authorization`: 401.

## Conferir cálculo

- Somar à mão os subtotais de um fornecedor e comparar com o total (SC-002).
- Alterar o preço de um material e reabrir a lista: o valor muda, sem arquivo antigo guardado (FR-010, FR-011).
- Rodar `ControllersProtegidosTest`: `ListaComprasController` exige Administrador (FR-014).
- Medir o tempo de abertura da lista com cerca de 30 materiais em rede 4G (SC-001).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
