# HU-31: Acompanhar o limite de faturamento do MEI

**Como** Administrador,
**quero** ver quanto a vidraçaria já faturou no ano e quanto falta para o limite do MEI,
**para** não ultrapassar o limite sem perceber.

**Módulo:** Financeiro
**Fase:** F2

## Critérios de aceite
1. **Dado** a tela Início, **quando** o administrador abri-la, **então** vê o faturamento do ano, o limite do ano, o percentual usado e quanto falta.
2. **Dado** o faturamento a partir de 80% do limite, **quando** a tela for exibida, **então** mostra um aviso de atenção.
3. **Dado** o faturamento a partir de 100% do limite, **quando** a tela for exibida, **então** mostra um aviso de limite ultrapassado.
4. **Dado** a configuração do limite, **quando** o administrador informar o valor de um ano, **então** o percentual e os avisos passam a usar esse valor.
5. **Dado** uma venda feita fora do sistema, **quando** o administrador informar a data, o valor e uma descrição, **então** ela entra no faturamento do ano.
6. **Dado** uma venda informada por fora, **quando** o administrador a editar ou excluir, **então** o total é recalculado.
7. **Dado** obras aprovadas sem data de conclusão, **quando** a tela for exibida, **então** informa quantas são e o valor, fora do total.

## Regras e observações
- Limites anuais de referência: R$ 81.000,00 em 2026, R$ 110.000,00 em 2027 e R$ 140.000,00 a partir de 2028 (LC 238/2026). São valores configuráveis, nunca fixos no código.
- Valores usam tipo decimal exato (constituição).
- O valor é um acompanhamento interno e não substitui a apuração da contadora.

## A confirmar com a contadora
- Se o faturamento conta pela data da conclusão da obra (adotado), do recebimento ou da emissão da nota.
- Qual é o limite proporcional no ano de abertura do MEI.

## Fora do escopo
- Declaração anual e cálculo de impostos.

## Dependências
- HU-15, HU-23 e HU-30.
