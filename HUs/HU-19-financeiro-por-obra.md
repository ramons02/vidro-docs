# HU-19: Controlar o financeiro por obra

**Como** Administrador,
**quero** registrar receitas e despesas de cada obra e ver o lucro,
**para** saber quanto a Arte Vidros ganha e quanto ainda tem a receber.

**Módulo:** Financeiro
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Financeiro, **quando** o administrador abri-la, **então** vê receitas, despesas, lucro e margem do período.
2. **Dado** o gráfico, **quando** exibido, **então** mostra a receita dos últimos 6 meses.
3. **Dado** uma obra, **quando** o administrador lançar uma receita ou uma despesa com data e valor, **então** o lançamento entra no financeiro e no lucro daquela obra.
4. **Dado** a lista "Lucro por obra", **quando** exibida, **então** mostra receita, custo e lucro de cada obra, com o prejuízo em vermelho.
5. **Dado** a lista "Saldo pendente das obras", **quando** exibida, **então** mostra por obra o que ainda falta receber e a data de vencimento.
6. **Dado** um lançamento, **quando** o administrador o editar ou excluir, **então** os totais são recalculados.

## Regras e observações
- Valores usam tipo decimal exato (constituição).
- Não há emissão de nota fiscal no escopo.
- A confirmar: forma de parcelamento (entrada de 50% e restante na entrega, como no protótipo).

## Fora do escopo
- Conciliação bancária.
- Emissão de nota fiscal.

## Dependências
- HU-15.
