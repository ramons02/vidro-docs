# Pesquisa e decisões: HU-19 Financeiro por obra

## D1. O que é "obra"
- **Decisão**: obra é o orçamento Aprovado; os lançamentos apontam para `orcamentos.id`. Não existe tabela `obras`.
- **Por quê**: o `ESBOCO.md` cita `obra`, mas nenhuma HU cria obras além da aprovação do orçamento; uma tabela a mais exigiria sincronizar status, valor e cliente (YAGNI). Situação "Concluída" vem da entrega assinada (HU-18, `entregas_obra`).

## D2. Modelo de lançamento
- **Decisão**: uma tabela `lancamentos_financeiros` com `tipo` (`RECEITA`, `DESPESA`) e `situacao` (`PREVISTO`, `REALIZADO`). Previsto só para receita, com `vencimento`; realizado com `data_lancamento`.
- **Por quê**: o saldo pendente e o vencimento (CA-5) e o parcelamento 50/50 pedem receita futura; usar a mesma tabela evita duas fontes. Cálculos de resultado consideram só o realizado.
- **Alternativas**: tabela separada de parcelas (descartada: duplica regras de edição e exclusão); apenas saldo calculado sem vencimento (descartada: não atende CA-5).

## D3. Fórmulas
- **Decisão**: receitas e despesas = soma do realizado por `data_lancamento` no período; lucro = receitas menos despesas; margem = lucro / receitas x 100, `BigDecimal` com `divide(escala 6, HALF_UP)` e arredondamento final a 1 casa `HALF_UP`; receitas zero resulta em margem nula (exibida "-").
- **Saldo da obra**: `max(0, valor_total_da_obra - soma das receitas realizadas)`; próximo vencimento = menor `vencimento` entre as receitas previstas da obra.
- **Referência**: valores do protótipo (receitas 38.450, despesas 21.900, lucro 16.550, margem 43%) viram o caso de teste; 16.550 / 38.450 = 43,04%, exibido 43,0%.
- **Dinheiro**: `NUMERIC(14,2)` no banco, `BigDecimal` com escala 2 na API; valores de entrada com mais de 2 casas são recusados, não arredondados em silêncio.

## D4. Parcelamento (pendência da HU)
- **Decisão**: padrão entrada de 50% e restante na entrega, criado pela ação explícita "Gerar parcelas", com percentual de 1 a 99 e vencimentos informados; as parcelas são receitas previstas editáveis. Entrada = valor x percentual `HALF_UP` a 2 casas; restante = valor menos entrada, para a soma fechar exatamente (exemplo: 1.850,01 x 50% = 925,005, vira 925,01; restante 925,00).
- **Por quê**: mantém o hábito da vidraçaria sem impor modelo fixo; qualquer outra forma é só editar as previstas.

## D5. Período e gráfico
- **Decisão**: período por `de` e `ate` (datas); a tela oferece quatro atalhos. O gráfico usa sempre o mês atual e os 5 anteriores.
- **Por quê**: a HU pede "do período" sem definir; atalhos cobrem o uso real sem calendário completo.

## D6. Datas
- **Decisão**: lançamento realizado não pode ter data futura; "hoje" no fuso America/Sao_Paulo.
- **Por quê**: evita lançar recebimento que ainda não ocorreu e distorcer o lucro; o futuro é registrado como previsto.

## D7. Concluir a obra
- **Decisão**: obra concluída (entrega assinada na HU-18) aceita lançamentos; só muda a situação mostrada.
- **Por quê**: o saldo costuma ser recebido na entrega ou depois (resolve a pendência cruzada da HU-18).

## D8. Uso offline
- **Decisão**: tudo exige conexão; a HU-22 exclui a edição offline do financeiro.

## D9. Estrutura do código
- **API**: módulo `business/financeiro`: `LancamentoFinanceiroController` (estende `GenericController`; POST, PUT, DELETE lógico, listar e buscar herdados), `FinanceiroController` (resumo, obras), `FinanceiroResumoService`, `LancamentoFinanceiroService` (estende `GenericService`), `ResumoFinanceiroCalculator` (cálculo puro), `LancamentoFinanceiroValidation`, repositórios `JdbcTemplate`. `@PreAuthorize("hasRole('ADMIN')")` em ambos os controladores.
- **App**: `vidro-app/src/app/sistema/financeiro/`, componentes `Financeiro.tsx`, `GraficoReceita.tsx`, `LancamentoForm.tsx`, `ParcelasForm.tsx`; porte de `prototipo/components/Screens.tsx` (`Financeiro`).
