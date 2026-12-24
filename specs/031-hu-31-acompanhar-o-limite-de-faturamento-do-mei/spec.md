# Especificação: HU-31 Acompanhar o limite de faturamento do MEI

**Branch**: `031-hu-31-acompanhar-o-limite-de-faturamento-do-mei`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-31-acompanhar-o-limite-de-faturamento-do-mei.md](../../HUs/HU-31-acompanhar-o-limite-de-faturamento-do-mei.md)
**Módulo / Fase**: Financeiro / F2

## Cenários de usuário e testes

### Cenário 1: Ver o faturamento na tela Início (Prioridade: P1)

**Por que P1**: é o motivo da HU.

**Teste independente**: com recebimentos no ano, abrir a tela Início.

1. **Dado** a tela Início, **quando** aberta, **então** mostra faturamento do ano, limite, percentual usado e quanto falta (CA-1).
2. **Dado** 80% ou mais, **quando** exibida, **então** mostra "Atenção: o faturamento passou de 80% do limite do MEI." (CA-2).
3. **Dado** 100% ou mais, **quando** exibida, **então** mostra "Limite do MEI ultrapassado. Fale com a contadora." (CA-3).
4. **Dado** receita recebida e vendas externas no ano, **quando** exibida, **então** o total é a soma das duas fontes, e receita prevista ou despesa não entram (CA-4).

### Cenário 2: Configurar o limite (Prioridade: P2)

**Teste independente**: mudar o limite de 2027 e conferir o percentual.

1. **Dado** a configuração, **quando** informar o valor de um ano, **então** percentual e avisos usam esse valor (CA-5).
2. **Dado** um limite com data de vigência, **quando** a data ainda não chegou, **então** vale o limite anterior (CA-8).
3. **Dado** a data de abertura do MEI informada, **quando** o ano consultado for o da abertura, **então** o limite é proporcional aos meses até dezembro, contando o mês da abertura (CA-9).

### Cenário 3: Vendas feitas fora do sistema (Prioridade: P1)

**Por que P1**: sem elas o total fica menor que o real.

**Teste independente**: lançar, editar e excluir uma venda externa e conferir o total.

1. **Dado** uma venda por fora, **quando** informar data, valor e descrição, **então** ela entra no ano da data (CA-6).
2. **Dado** uma venda externa, **quando** editada ou excluída, **então** o total é recalculado (CA-7).

### Casos de borda

- Ano sem limite vigente: vale o do último ano anterior cadastrado e já vigente.
- Abertura em janeiro: limite anual cheio. Abertura em dezembro: 1/12 do limite.
- Virada do ano: conta o ano civil no fuso `America/Sao_Paulo`.
- Faturamento zero: 0,0% e sem aviso.
- Acima do limite: "quanto falta" é R$ 0,00 e o excedente aparece.
- Sem conexão: mostra o último valor guardado, com a data; lançar exige conexão.

## Requisitos

### Requisitos funcionais

- **FR-001**: O faturamento do ano DEVE ser o recebimento: a soma das receitas realizadas e ativas do financeiro (HU-19) com data no ano mais as vendas externas ativas com data no ano. Decisão do Ramon: conta o recebimento, não a conclusão nem a nota.
- **FR-002**: (Substituída pela decisão do recebimento.) Obra concluída sem recebimento não entra no total; receita prevista e despesa também não.
- **FR-003**: Percentual DEVE ser faturamento dividido pelo limite vezes 100, 1 casa `HALF_UP`; restante é limite menos faturamento, mínimo zero; excedente é o que passar.
- **FR-004**: O aviso de atenção vale de 80% até menos de 100%, e o de ultrapassado a partir de 100%, comparando os valores exatos, não o percentual arredondado.
- **FR-005**: Os limites DEVEM ser dados editáveis por ano, com carga inicial de R$ 81.000,00 (2026), R$ 110.000,00 (2027) e R$ 140.000,00 (2028). Valor maior que zero.
- **FR-010**: O limite DEVE aceitar data de vigência opcional, dentro do ano do limite. Antes da vigência vale o limite do ano anterior; sem vigência, vale desde 1 de janeiro. Parametrizado pelo administrador.
- **FR-011**: O administrador DEVE poder informar a data de abertura do MEI. No ano da abertura o limite é o anual vezes os meses até dezembro (mês da abertura inteiro) sobre 12, 2 casas `HALF_UP`; em outros anos, o anual cheio. Parametrizado, não fixo no código.
- **FR-006**: Venda externa tem data (não futura), valor maior que zero com 2 casas e descrição de 1 a 120 caracteres; exclusão lógica com confirmação.
- **FR-007**: A tela DEVE informar "Acompanhamento interno. A apuração oficial é da contadora."
- **FR-008**: Rotas só para Administrador; descrição das vendas nunca em log.
- **FR-009**: Telas em 320, 390 e 820 px, pt-BR, sem emoji.

### Entidades principais

- **Limite anual** (ano, valor) e **Venda externa** (data, valor, descrição).

## Critérios de sucesso

- **SC-001**: Em 100% dos testes de limiar (79,99%, 80%, 99,99%, 100%) o aviso correto aparece.
- **SC-002**: O total é igual à soma das fontes em todos os testes.

## Premissas

- HU-15 e HU-19 (lançamentos realizados) implementadas.

## Fora do escopo

- Declaração anual, impostos, limite proporcional no ano de abertura e projeção.
