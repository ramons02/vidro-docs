# HU-16: Gerar o projeto para têmpera

**Como** Administrador,
**quero** gerar a lista de vidros com as medidas exatas para a beneficiadora,
**para** pedir o vidro temperado sem erro de medida.

**Módulo:** Produção
**Fase:** MVP

## Critérios de aceite
1. **Dado** um orçamento Aprovado, **quando** o administrador abrir a aba "Projeto p/ têmpera", **então** vê a lista de vidros com peça, quantidade, medida (largura por altura) e espessura.
2. **Dado** a lista, **quando** exibida, **então** mostra o tipo de vidro, a lapidação, os furos, a área total em m² e o fornecedor.
3. **Dado** a aba, **quando** o administrador tocar em "Enviar para a têmpera", **então** o projeto técnico é enviado à beneficiadora em PDF ou por WhatsApp.
4. **Dado** a lista, **quando** o orçamento for alterado, **então** a lista se atualiza.

## Regras e observações
- A medida do vidro é a medida da folha menos folgas que dependem da linha e do fabricante; os valores do protótipo são ilustrativos. A confirmar: descontos reais de vidro por linha.
- Envio exige conexão (HU-22).

## Fora do escopo
- Pedido de compra ao fornecedor com controle de recebimento.

## Dependências
- HU-12, HU-15 e HU-21.
