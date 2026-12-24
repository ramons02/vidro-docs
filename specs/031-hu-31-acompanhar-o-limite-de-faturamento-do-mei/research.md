# Pesquisa e decisões: HU-31

- **D1. Critério (decidido por Ramon em 24/12/2026)**: conta o recebimento. O total é a soma das receitas realizadas do financeiro (HU-19) pela data do lançamento e das vendas externas. Recibos (HU-27) não são somados, para não contar duas vezes o mesmo recebimento. A consulta fica isolada em uma classe para trocar o critério se a contadora indicar outro.
- **D2. Vendas externas separadas**: não são lançamentos da HU-19, que exigem uma obra.
- **D3. Limites**: LC 238/2026, segundo fontes secundárias; uma delas cita condição orçamentária. Por isso são editáveis.
- **D4. Onde mostrar**: cartão na tela Início (`/sistema`); se a HU-23 ainda não existir, o cartão é o primeiro conteúdo dela. Gestão em `/sistema/faturamento`.
- **D5. Dupla contagem**: venda que já tem orçamento não deve ser lançada por fora; a tela avisa.
