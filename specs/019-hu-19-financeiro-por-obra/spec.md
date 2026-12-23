# Especificação: HU-19 Controlar o financeiro por obra

**Branch**: `019-hu-19-financeiro-por-obra`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-19-financeiro-por-obra.md](../../HUs/HU-19-financeiro-por-obra.md)
**Módulo / Fase**: Financeiro / MVP

## Cenários de usuário e testes

### Cenário 1: Ver receitas, despesas, lucro e margem do período (Prioridade: P1)

O Administrador abre a tela Financeiro e vê quanto entrou, quanto saiu e quanto sobrou no período escolhido (padrão: mês atual).

**Por que P1**: saber o lucro é o objetivo do módulo.

**Teste independente**: com lançamentos fictícios no período (receitas 38.450,00 e despesas 21.900,00), abrir a tela e conferir receitas, despesas, lucro 16.550,00 e margem 43,0%.

**Cenários de aceite**:

1. **Dado** a tela Financeiro, **quando** o administrador abri-la, **então** vê receitas, despesas, lucro e margem do período (CA-1).
2. **Dado** o seletor de período (Este mês, Mês anterior, Últimos 90 dias, Ano atual), **quando** o administrador trocar o período, **então** os quatro valores e as listas "Lucro por obra" são recalculados (FR-001).
3. **Dado** um período sem receitas, **quando** exibido, **então** a margem aparece como "-" em vez de um percentual (FR-002).

### Cenário 2: Ver a receita dos últimos 6 meses (Prioridade: P2)

**Por que P2**: dá visão de tendência, mas não é necessária para lançar.

**Teste independente**: com receitas em meses diferentes, conferir as seis barras.

1. **Dado** o gráfico, **quando** exibido, **então** mostra a receita realizada do mês atual e dos 5 meses anteriores, com o valor de cada mês, incluindo meses sem receita (CA-2).

### Cenário 3: Lançar receita ou despesa de uma obra (Prioridade: P1)

**Por que P1**: sem lançamentos não há financeiro.

**Teste independente**: lançar uma receita de R$ 925,00 e uma despesa de R$ 310,50 na obra #0144 e ver os totais e o lucro da obra mudarem.

1. **Dado** uma obra, **quando** o administrador lançar uma receita ou uma despesa com data e valor, **então** o lançamento entra no financeiro e no lucro daquela obra (CA-3).
2. **Dado** o formulário, **quando** o valor for zero, negativo ou tiver mais de duas casas decimais, ou a obra não for informada, **então** o sistema não salva e mostra a mensagem do campo (FR-004).
3. **Dado** uma receita ou despesa realizada, **quando** a data for futura, **então** o sistema não salva e orienta a usar parcela prevista (FR-004).

### Cenário 4: Ver o lucro por obra (Prioridade: P1)

1. **Dado** a lista "Lucro por obra", **quando** exibida, **então** mostra receita, custo e lucro de cada obra do período, com o prejuízo em vermelho (CA-4).

### Cenário 5: Ver o saldo pendente e as parcelas (Prioridade: P1)

**Por que P1**: saber quanto falta receber e quando evita deixar dinheiro parado.

**Teste independente**: gerar as parcelas padrão de uma obra de R$ 3.150,00, receber a entrada e ver o saldo de R$ 1.575,00 com o vencimento da segunda parcela.

1. **Dado** a lista "Saldo pendente das obras", **quando** exibida, **então** mostra por obra o que ainda falta receber e a data de vencimento (CA-5).
2. **Dado** uma obra sem parcelas, **quando** o administrador tocar em "Gerar parcelas", **então** o sistema cria a entrada de 50% e o restante, com os vencimentos informados, ambos como receita prevista (FR-008).
3. **Dado** uma parcela prevista, **quando** o administrador tocar em "Receber" e informar a data, **então** ela vira receita realizada e o saldo diminui (FR-008).
4. **Dado** uma parcela com vencimento passado, **quando** exibida, **então** aparece como vencida, em destaque (FR-007).

### Cenário 6: Editar ou excluir um lançamento (Prioridade: P1)

1. **Dado** um lançamento, **quando** o administrador o editar ou excluir (com confirmação), **então** os totais, o lucro por obra e o saldo pendente são recalculados (CA-6).

### Casos de borda

- Obra concluída pela entrega (HU-18): continua aceitando lançamentos e recebimentos até o saldo zerar (FR-010).
- Receitas realizadas acima do valor da obra: o saldo pendente mostra zero e a obra sai da lista; o sistema avisa "Receitas acima do valor da obra." no lançamento, sem bloquear.
- Lançamento em orçamento que não está Aprovado: recusado, a obra é o orçamento Aprovado (FR-004).
- Gerar parcelas em obra que já tem receita lançada: recusado com "Esta obra já tem receitas lançadas." (FR-008).
- Valor com vírgula e separador de milhar ("1.850,50"): o app converte antes de enviar; a API só aceita ponto decimal.
- Excluir lançamento já excluído: resposta idempotente, sem erro.
- Sem conexão: o formulário avisa e mantém o digitado (FR-011).
- Duplo toque em "Salvar": um único lançamento (botão desabilitado durante o envio).
- Margem com lucro negativo: aparece negativa (por exemplo, -12,5%).

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Financeiro DEVE mostrar receitas, despesas, lucro e margem do período, que por padrão é o mês atual e pode ser trocado entre Este mês, Mês anterior, Últimos 90 dias e Ano atual (CA-1).
- **FR-002**: Receitas = soma das receitas realizadas com data no período; despesas = soma das despesas com data no período; lucro = receitas menos despesas; margem = lucro dividido pelas receitas vezes 100, com 1 casa decimal `HALF_UP`, ou "-" quando as receitas são zero. Valores monetários em `BigDecimal` com 2 casas `HALF_UP`; receitas previstas não entram (SC-002).
- **FR-003**: O gráfico DEVE mostrar a receita realizada do mês atual e dos 5 meses anteriores, com rótulo do mês e valor, e zero nos meses sem receita, independentemente do período escolhido (CA-2).
- **FR-004**: O administrador DEVE poder lançar receita ou despesa informando obra (orçamento Aprovado), data, valor e descrição opcional de até 120 caracteres. Valor maior que zero, até 2 casas decimais e no máximo 99.999.999,99; data de lançamento realizado não pode ser futura; despesa é sempre realizada; todo lançamento pertence a uma obra (despesas gerais da empresa ficam fora do escopo) (CA-3).
- **FR-005**: Cada lançamento DEVE refletir na hora no financeiro e no lucro da obra (CA-3).
- **FR-006**: A lista "Lucro por obra" DEVE mostrar, para as obras com movimento no período, número, cliente, receita, custo (soma das despesas) e lucro, com o prejuízo em vermelho e sinal negativo, ordenada do maior lucro para o menor (CA-4).
- **FR-007**: A lista "Saldo pendente das obras" DEVE mostrar, para toda obra com saldo maior que zero, o valor da obra, o recebido, o saldo (valor da obra menos receitas realizadas, mínimo zero) e o próximo vencimento (menor vencimento entre as receitas previstas); sem previsão, "Sem vencimento definido"; vencimento anterior a hoje aparece como vencido; ordenada pelo vencimento mais próximo (CA-5).
- **FR-008**: O parcelamento padrão DEVE ser entrada de 50% e restante na entrega: a ação "Gerar parcelas" cria duas receitas previstas (entrada = valor da obra x percentual, arredondada `HALF_UP` a 2 casas; restante = valor da obra menos a entrada), com os vencimentos informados e percentual inteiro de 1 a 99 (padrão 50). O administrador pode editar valores e datas e criar outras receitas previstas. "Receber" transforma a prevista em realizada com a data informada (CA-5).
- **FR-009**: Editar e excluir lançamento DEVEM recalcular os totais; a exclusão é lógica (`ativo = false`) e pede confirmação (CA-6).
- **FR-010**: Cada obra DEVE mostrar a situação "Em andamento" ou "Concluída" (concluída quando a entrega foi assinada, HU-18); a obra concluída continua aceitando lançamentos.
- **FR-011**: Todas as operações exigem conexão; sem conexão a tela DEVE avisar e manter o digitado (edição offline do financeiro está fora do escopo da HU-22).
- **FR-012**: Toda rota DEVE exigir sessão de Administrador; nome e dados do cliente NUNCA em log.
- **FR-013**: Valores em R$ com vírgula decimal e separador de milhar, datas dd/mm/aaaa, textos em português do Brasil, sem emoji; nunca `double` ou `float` em valor monetário (SC-005).

### Entidades principais

- **Lançamento financeiro**: receita ou despesa de uma obra (tipo, situação prevista ou realizada, data, vencimento, valor, descrição).
- **Obra**: orçamento Aprovado (HU-15), com valor total, cliente e situação; não há tabela própria.
- **Resumo do período**: valores calculados, não guardados.

## Critérios de sucesso

- **SC-001**: A tela abre em até 2 segundos com 2.000 lançamentos em rede 4G comum.
- **SC-002**: 100% dos casos do conjunto de testes de cálculo (receitas, despesas, lucro, margem, saldo, parcelas com arredondamento, prejuízo) conferem ao centavo.
- **SC-003**: A tela e os formulários não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Para o mesmo período, a soma do lucro de todas as obras é igual ao lucro total e a soma da receita por obra é igual às receitas totais.
- **SC-005**: Nenhum valor monetário usa `double` ou `float` (verificado por teste de arquitetura).

## Premissas

- A obra é o orçamento Aprovado (HU-15, final e congelado); `orcamentos` traz o número (inteiro, exibido como #0144), o valor total e o status (HU-11), e a data da decisão (HU-15).
- Receitas e despesas "previstas" existem só como parcelas de receita a receber; despesas são sempre realizadas.
- A data de um lançamento realizado é a do pagamento ou recebimento, e é ela que define o mês do gráfico e do período.
- Fuso horário da empresa: America/Sao_Paulo para "hoje".
- Não há nota fiscal nem conciliação bancária; sem backup (decisão dos donos).

## Fora do escopo

- Conciliação bancária.
- Emissão de nota fiscal.
- Despesas gerais não ligadas a obra (aluguel, salários).
- Categorias de despesa, anexos de comprovante e juros ou multa por atraso.
- Edição do financeiro sem conexão.
