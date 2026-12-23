# Especificação: HU-23 Ver a tela Início

**Branch**: `023-hu-23-tela-inicial`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-23-tela-inicial.md](../../HUs/HU-23-tela-inicial.md)
**Módulo / Fase**: Início / MVP

## Cenários de usuário e testes

### Cenário 1: Ver o resumo do negócio (Prioridade: P1)

O Administrador entra e vê, sem procurar, quanto foi aprovado no mês, quantos orçamentos estão abertos, quanto há a receber e quantas obras estão em andamento.

**Por que P1**: é a primeira tela depois do login e responde "como está o negócio" de relance.

**Teste independente**: com orçamentos, financeiro e agenda de teste, entrar e conferir saudação e quatro indicadores no celular e no tablet.

**Cenários de aceite**:

1. **Dado** o usuário logado, **quando** a tela Início abrir, **então** mostra a saudação "Olá, <primeiro nome>" e quatro indicadores: "Aprovado no mês", "Orçamentos abertos", "A receber" e "Obras em andamento" (CA-1).
2. **Dado** que ainda não há dados, **quando** a tela abrir, **então** os indicadores de valor mostram "R$ 0,00" e os de contagem mostram "0" (CA-1).

### Cenário 2: Ir direto ao que precisa fazer (Prioridade: P1)

**Por que P1**: o administrador usa o celular em pé, na obra; atalhos poupam toques.

**Teste independente**: tocar em cada atalho e no botão "+" em várias telas.

1. **Dado** a tela, **quando** exibida, **então** traz os atalhos Orçamento, Calculadora, Cliente e Agenda, cada um levando à tela correspondente (CA-2).
2. **Dado** o botão "+", **quando** tocado em qualquer tela do sistema, **então** abre um novo orçamento (CA-6).

### Cenário 3: Acompanhar os últimos orçamentos (Prioridade: P1)

**Por que P1**: leva ao orçamento que está em andamento sem passar pela lista.

**Teste independente**: ter cinco orçamentos e conferir os quatro mais recentes e o toque.

1. **Dado** a tela, **quando** exibida, **então** mostra os últimos orçamentos com número, cliente, descrição, status e valor (CA-3).
2. **Dado** a lista, **quando** o administrador tocar em um orçamento, **então** ele abre (CA-3).

### Cenário 4: Ver as próximas medições e instalações (Prioridade: P2)

**Por que P2**: ajuda a planejar o dia, mas o resto do Início já tem valor sem isso.

**Teste independente**: com compromissos hoje, amanhã e na semana, conferir ordem e rótulos.

1. **Dado** a tela, **quando** exibida, **então** mostra as próximas medições e instalações em ordem de data e hora, com tipo e cliente (CA-4).
2. **Dado** que não há compromisso futuro, **quando** a tela abrir, **então** mostra "Nenhum compromisso marcado." (CA-4).

### Cenário 5: Usar em celular e tablet (Prioridade: P1)

**Por que P1**: princípio do projeto (celular e tablet primeiro).

**Teste independente**: abrir em 320, 390 e 820 px e em desktop.

1. **Dado** o celular, **quando** a tela abrir, **então** os cartões ficam em uma coluna e a navegação fica embaixo (CA-5).
2. **Dado** o tablet, **quando** a tela abrir, **então** os cartões ficam em duas colunas, com menu lateral (CA-5).

### Cenário 6: Abrir sem conexão (Prioridade: P2)

**Por que P2**: o app abre offline (HU-22); a tela inicial não pode quebrar sem rede.

**Teste independente**: abrir o Início, ficar offline, recarregar o app.

1. **Dado** o app sem conexão, **quando** o Início abrir, **então** mostra o último resumo guardado com "Atualizado em dd/mm/aaaa às hh:mm" e o aviso "Sem conexão" (FR-012).

### Casos de borda

- Mudança de mês: "Aprovado no mês" considera o mês corrente no fuso America/Sao_Paulo; um orçamento aprovado às 23h30 do último dia do mês conta nesse mês.
- Nome do usuário com mais de uma palavra: a saudação usa só o primeiro nome; nome vazio mostra "Olá".
- Nome de cliente ou descrição muito longos: truncar com reticências em uma linha, sem quebrar o layout.
- Valor alto (por exemplo R$ 1.250.000,00): o indicador reduz a fonte para caber sem cortar nem rolar.
- Falha ao carregar o resumo: mostra "Não foi possível carregar o resumo. Tente novamente." com botão "Tentar de novo", mantendo atalhos e "+" funcionando.
- Carregando: esqueletos nos cartões, sem pular o layout.
- Orçamento recusado entre os últimos: aparece com status "Recusado" e abre normalmente.
- Compromisso cancelado ou já passado: não aparece em "Próximas medições e instalações".
- Rascunho criado offline e ainda não sincronizado: aparece no topo dos últimos orçamentos com a marca "Aguardando sincronização" (HU-22).
- Atalho Agenda sem conexão: avisa "Esta ação precisa de conexão." (a agenda não é recurso offline).
- Toque em orçamento que só existe no servidor, sem conexão: avisa "Esta ação precisa de conexão.".
- Usuário em sessão restrita (troca de senha obrigatória): não vê o Início; vai à troca de senha (HU-02).
- Obra e orçamento do mesmo cliente: contados uma vez em cada indicador.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Início DEVE mostrar a saudação "Olá, <primeiro nome>" com o nome do usuário logado e o texto "Resumo da Arte Vidros hoje" (CA-1).
- **FR-002**: A tela DEVE mostrar quatro indicadores com os rótulos "Aprovado no mês", "Orçamentos abertos", "A receber" e "Obras em andamento" (CA-1).
- **FR-003**: Os indicadores DEVEM ser calculados no servidor, assim: Aprovado no mês = soma do valor total dos orçamentos Aprovados cuja data de aprovação está no mês corrente; Orçamentos abertos = quantidade de orçamentos em Rascunho ou Enviado; A receber = soma do saldo pendente das obras (financeiro, HU-19); Obras em andamento = quantidade de orçamentos Aprovados que ainda não têm assinatura de entrega registrada (HU-18; a obra concluída é a que tem entrega assinada, como a HU-18 e a HU-19 já definem) (CA-1).
- **FR-004**: Valores monetários DEVEM trafegar como decimal exato (`BigDecimal`/texto decimal) e ser exibidos em R$ com vírgula decimal e separador de milhar; o app NÃO DEVE recalcular indicadores.
- **FR-005**: A tela DEVE trazer os atalhos Orçamento (novo orçamento), Calculadora, Cliente (lista de clientes) e Agenda (CA-2).
- **FR-006**: A tela DEVE listar os 4 orçamentos mais recentemente alterados, cada um com número, cliente, descrição, status e valor; tocar abre o orçamento (CA-3).
- **FR-007**: A tela DEVE listar até 3 próximas medições e instalações a partir de agora, em ordem de data e hora, com tipo, cliente e data e hora (rótulos "Hoje", "Amanhã" ou dia da semana e data); cancelados e passados ficam de fora (CA-4).
- **FR-008**: Em largura menor que 768 px os cartões DEVEM ficar em uma coluna com navegação inferior; a partir de 768 px, em duas colunas com menu lateral; sem rolagem horizontal em 320, 390 e 820 px e em desktop (CA-5).
- **FR-009**: O botão "+" DEVE aparecer em todas as telas do sistema, exceto na própria tela de novo orçamento, e abrir um novo orçamento (CA-6).
- **FR-010**: Cada cartão DEVE ter estado vazio com texto próprio ("Nenhum orçamento ainda.", "Nenhum compromisso marcado.") e indicadores zerados.
- **FR-011**: A tela DEVE mostrar esqueleto durante o carregamento e, em falha, "Não foi possível carregar o resumo. Tente novamente." com botão "Tentar de novo".
- **FR-012**: Sem conexão, o Início DEVE mostrar o último resumo guardado no aparelho (armazém `resumoInicio`, HU-22) com a data de atualização, e atalhos e rascunhos locais DEVEM continuar funcionando; ações que exigem conexão avisam "Esta ação precisa de conexão.".
- **FR-013**: A rota `GET /api/inicio` DEVE exigir sessão de Administrador (controlador com `@PreAuthorize("hasRole('ADMIN')")`); sessão restrita de troca de senha recebe 403.
- **FR-014**: Nenhum nome de cliente, valor ou descrição DEVE ser gravado em log; o resumo local DEVE guardar apenas os campos exibidos (sem telefone nem endereço) e ser apagado ao sair (LGPD, constituição V).
- **FR-015**: O app DEVE reconsultar o resumo ao abrir a tela e ao voltar o foco para o app, e atualizar o resumo guardado.
- **FR-016**: Toda a interface DEVE estar em português do Brasil, com datas dd/mm/aaaa, sem emoji, com a identidade índigo e ciano de vidro e alvos de toque de ao menos 44 px.
- **FR-017**: O ordenamento dos últimos orçamentos DEVE ser por última alteração (mais recente primeiro) e, no empate, por número maior.
- **FR-018**: Rascunhos locais ainda não sincronizados DEVEM aparecer no topo dos últimos orçamentos com a marca "Aguardando sincronização" (HU-22).

### Entidades principais

- **Resumo do Início**: dados somente de leitura, sem tabela própria: nome do usuário, quatro indicadores, quatro últimos orçamentos, três próximos compromissos e hora de geração.
- **Fontes**: orçamentos (HU-11 e HU-15), entregas de obra (HU-18), financeiro (HU-19) e agenda (HU-20).
- **Resumo local**: cópia do último resumo no aparelho, com data de atualização.

## Critérios de sucesso

- **SC-001**: O Início carrega e mostra o resumo em até 2 segundos em rede 4G comum.
- **SC-002**: Os quatro indicadores coincidem com a soma e a contagem das fontes em 100% dos conjuntos de teste, inclusive na virada do mês.
- **SC-003**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Sem conexão, o Início abre com o último resumo em até 3 segundos.
- **SC-005**: O botão "+" está presente em 100% das telas do sistema (exceto novo orçamento) em teste automatizado.
- **SC-006**: Todos os alvos de toque da tela têm ao menos 44 px.
- **SC-007**: Nenhum nome de cliente ou valor aparece nos registros (logs) em testes da rota do resumo.

## Premissas

- Decisões desta HU (ver `analise.md`, Decisões tomadas): definição de cada indicador, 4 últimos orçamentos por última alteração, 3 compromissos, "+" oculto na tela de novo orçamento, resumo guardado para uso offline, sem tabela nem migração própria.
- A HU-15 registra a data de aprovação do orçamento (coluna `decidido_em` da HU-15, com status APROVADO); a HU-18 já registra a entrega assinada em `entregas_obra`, usada aqui para separar obra em andamento de concluída; a HU-19 oferece o saldo pendente a receber; a HU-20 oferece os próximos compromissos. Esta HU consome essas fontes por consultas de leitura (`ResumoOrcamentosQuery`) e serviços (`FinanceiroResumoService`, `AgendaService`); nomes das HUs 15, 19 e 20 são suposição registrada em `analise.md`.
- A navegação (barra inferior e menu lateral) e o `AppShell` vêm do app base (HU-01); aqui se completa o botão "+" e o conteúdo da tela.
- O protótipo `vidro-docs/prototipo/components/Screens.tsx` (`Home`) é a referência visual; os números do protótipo são fictícios.
- Não há backup: o resumo é sempre recalculado das fontes (constituição).

## Fora do escopo

- Gráficos de comparação entre meses.
- Indicadores configuráveis ou filtros de período.
- Notificações e alertas na tela.
