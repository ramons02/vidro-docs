# HU-26: Gerar a lista de compras por fornecedor

**Como** Administrador,
**quero** gerar a lista de materiais de uma obra agrupada por fornecedor,
**para** comprar tudo de uma vez e exportar para planilha.

**Módulo:** Produção
**Fase:** F2

## Critérios de aceite
1. **Dado** um orçamento Aprovado, **quando** o administrador abrir a lista de compras, **então** vê os materiais agrupados por fornecedor, cada um com quantidade, unidade, preço e subtotal.
2. **Dado** os perfis de alumínio, **quando** listados, **então** a quantidade vem do número de barras de 6 m do plano de corte (HU-17).
3. **Dado** os vidros, **quando** listados, **então** a quantidade vem da área em m² do projeto para têmpera (HU-16).
4. **Dado** a lista, **quando** exibida, **então** mostra o total por fornecedor.
5. **Dado** o botão "Exportar para Excel", **quando** tocado, **então** o sistema gera um arquivo .xlsx com a lista.

## Regras e observações
- A confirmar: abater do estoque o que já existe antes de comprar.

## Fora do escopo
- Pedido de compra enviado direto ao fornecedor.

## Dependências
- HU-16, HU-17, HU-21 e HU-25.
