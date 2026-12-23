# Pesquisa e decisões: HU-23 Ver a tela Início

## D1. Uma única chamada de resumo
- **Decisão**: `GET /api/inicio` devolve tudo (usuário, indicadores, últimos orçamentos e próximos compromissos) em uma resposta.
- **Por quê**: uma ida ao servidor por abertura melhora o tempo em rede móvel (SC-001) e facilita guardar o resumo para uso offline.
- **Alternativas**: uma rota por cartão (descartada: mais chamadas, mais estados de erro).

## D2. Onde calcular
- **Decisão**: o servidor calcula os indicadores com `BigDecimal` e `JdbcTemplate`; o app só formata. O módulo `business/inicio` não tem tabelas e consome serviços de leitura das outras HUs: `ResumoOrcamentosQuery` (consultas sobre `orcamentos` e `entregas_obra`, no próprio módulo `inicio` por ser leitura agregada), `FinanceiroResumoService` (HU-19) e `AgendaService` (HU-20).
- **Por quê**: evita acoplar o SQL do Início às tabelas das HUs 19 e 20, que podem mudar de forma; só a consulta de `orcamentos` (HU-11 e HU-15) fica aqui.
- **Suposição**: `FinanceiroResumoService.totalAReceber()` (HU-19) e `AgendaService.proximos(int limite)` (HU-20). Se as HUs 19 e 20 expuserem outros nomes, só o `InicioService` muda.

## D3. Definição dos indicadores
- **Aprovado no mês**: soma de `valor_total` dos orçamentos com `status = 'APROVADO'` e data de aprovação no mês corrente, no fuso `America/Sao_Paulo` (limite de mês pelo fuso, não por UTC).
- **Orçamentos abertos**: contagem de `RASCUNHO` e `ENVIADO` (Aprovado e Recusado estão encerrados).
- **A receber**: soma dos saldos pendentes por obra (HU-19, "Saldo pendente das obras").
- **Obras em andamento**: orçamentos `APROVADO` sem registro em `entregas_obra` (HU-18). A HU-18 (FR-008) define que a assinatura de entrega encerra a obra e que a HU-23 usa `entregas_obra` para esse indicador.
- **Por quê**: texto da HU ("calculados a partir dos orçamentos aprovados e do financeiro"); decisão mais simples e previsível.

## D4. Últimos orçamentos e compromissos
- **Decisão**: 4 orçamentos mais recentemente alterados (`atualizado_em` desc, `numero` desc) e 3 próximos compromissos futuros não cancelados.
- **Por quê**: o protótipo mostra 4 e 3; "últimos" por alteração traz à frente o que está em movimento.

## D5. Botão "+"
- **Decisão**: botão flutuante no `AppShell`, presente em todas as telas do sistema, exceto na tela de novo orçamento; acima da barra inferior no celular e no canto inferior direito no tablet.
- **Por quê**: CA-6 pede "qualquer tela"; na própria tela de novo orçamento a ação é redundante.

## D6. Responsividade
- **Decisão**: ponto de quebra em 768 px (celular abaixo, tablet acima). No celular, uma coluna de cartões, com os indicadores em grade 2 por 2 dentro do cartão de indicadores; no tablet, duas colunas (indicadores e atalhos à esquerda; últimos orçamentos e compromissos à direita) e menu lateral.
- **Por quê**: segue o protótipo e a constituição (320, 390, 820 px).

## D7. Uso offline
- **Decisão**: o app guarda o último `InicioDTO` no armazém `resumoInicio` (HU-22) e o exibe offline com a data de atualização. Rascunhos locais pendentes são somados no topo dos últimos orçamentos. Atalhos de recursos offline (Orçamento, Calculadora, Cliente) funcionam; Agenda e abrir orçamento só do servidor avisam que precisam de conexão.
- **Por quê**: HU-22 exige que o app abra offline; mostrar o último resumo evita tela vazia, e a data evita passar dado velho por atual.

## D8. Segurança e privacidade
- **Decisão**: rota protegida por `@PreAuthorize("hasRole('ADMIN')")`; resposta só com o necessário; resumo local sem telefone e endereço; apagado ao sair; sem log de nomes e valores.

## D9. Estrutura do código
- **API**: `business/inicio` (InicioController, InicioService, ResumoOrcamentosQuery, InicioDTO e DTOs internos); sem Model nem migração.
- **App**: `vidro-app/src/app/sistema/page.tsx` (Início), `components/inicio/` (Indicadores, Atalhos, UltimosOrcamentos, ProximosCompromissos, BotaoNovoOrcamento), `lib/inicio/` (cliente da API, formatação, resumo local).
