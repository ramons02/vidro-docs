# HU-11: Montar orçamento com itens de vidro

**Como** Administrador,
**quero** montar um orçamento com os vidros que o cliente precisa,
**para** apresentar o valor ao cliente com clareza.

**Módulo:** Orçamentos
**Fase:** MVP

## Critérios de aceite
1. **Dado** "Novo orçamento", **quando** o administrador escolher o cliente e informar a descrição da obra, **então** o orçamento começa como Rascunho.
2. **Dado** um item de vidro, **quando** o administrador escolher o tipo de vidro e informar largura, altura (cm) e quantidade, **então** o sistema mostra o desenho proporcional da peça, as medidas e o valor do item.
3. **Dado** o orçamento, **quando** o administrador tocar em "+ Adicionar item", **então** surge um novo item; quando tocar em "Remover" num item, o item sai, e o último item não pode ser removido.
4. **Dado** os itens, **quando** qualquer valor mudar, **então** o resumo mostra a área total, o valor dos itens, a instalação e o total, atualizados na hora.
5. **Dado** o rascunho, **quando** o administrador sair da tela, **então** o orçamento fica salvo.
6. **Dado** o aparelho sem conexão, **quando** o administrador montar o orçamento, **então** o rascunho é guardado no aparelho e sincroniza depois (HU-22).

## Regras e observações
- A instalação é calculada como um percentual do valor dos itens; o protótipo usa 15%. A confirmar: percentual padrão e se pode ser alterado por orçamento.
- O orçamento tem validade; o protótipo usa 15 dias. A confirmar.
- Numeração sequencial dos orçamentos (#0001, #0002...).

## Fora do escopo
- Desconto e condições de pagamento no orçamento.

## Dependências
- HU-05, HU-06 e HU-10.
