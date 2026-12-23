# HU-27: Gerar contratos e recibos

**Como** Administrador,
**quero** gerar o contrato e os recibos a partir do orçamento aprovado,
**para** formalizar o serviço e comprovar os pagamentos em poucos cliques.

**Módulo:** Documentos
**Fase:** F2

## Critérios de aceite
1. **Dado** um orçamento Aprovado, **quando** o administrador abrir Contratos e recibos, **então** vê o contrato preenchido com contratada, contratante, objeto, valor, prazo e garantia.
2. **Dado** a tela, **quando** o administrador trocar para a aba Recibo, **então** vê o recibo com o nome do cliente, o valor recebido e a referência ao orçamento.
3. **Dado** o documento, **quando** o administrador tocar em "Gerar PDF", **então** o sistema gera o arquivo com a logo.
4. **Dado** o documento, **quando** o administrador tocar em "Enviar por WhatsApp", **então** abre a conversa com o cliente com o documento.
5. **Dado** o modelo de contrato, **quando** o administrador editar as cláusulas, **então** os próximos contratos usam o texto novo.

## Regras e observações
- O protótipo usa 50% de entrada e 50% na entrega, prazo de 15 dias úteis e garantia de 12 meses. Todos esses valores são exemplos. A confirmar com os donos.
- A confirmar: revisão jurídica do modelo de contrato.

## Fora do escopo
- Assinatura eletrônica do contrato (a HU-14 cobre só a proposta).

## Dependências
- HU-15 e HU-19.
