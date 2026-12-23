# Pesquisa e decisões: HU-20 Agenda de medições e instalações

## D1. Armazenar data e hora
- **Decisão**: colunas `data` (`DATE`) e `hora` (`TIME`) no horário local da empresa (America/Sao_Paulo), sem fuso.
- **Por quê**: empresa única em um só fuso, compromisso é "dia e hora na parede"; evita erro de conversão ao exibir. A ordenação por `(data, hora, id)` é direta.
- **Alternativa**: `TIMESTAMPTZ` (descartada: complica "hoje" e "amanhã" sem ganho).

## D2. "Hoje" e relógio
- **Decisão**: um `Clock` injetável (`America/Sao_Paulo`) no serviço; os testes usam relógio fixo.
- **Por quê**: regras de data (anterior a hoje, hoje e amanhã, próximos) ficam testáveis sem depender da data real.

## D3. Lembrete (pendência da HU)
- **Decisão**: lembrete visual (rótulos "Hoje" e "Amanhã" na Agenda e no Início); sem notificação push.
- **Por quê**: push em PWA exige service worker de notificações, permissões e servidor de envio, complexidade desproporcional para 2 usuários (constituição I). O Início já os destaca ao entrar.

## D4. Cancelar em vez de excluir
- **Decisão**: cancelar muda `situacao` para `CANCELADO` e grava `cancelado_em`; não há reativação. O campo `ativo` do `BaseModel` segue a convenção do projeto (exclusão lógica) mas o fluxo de tela usa cancelar.
- **Por quê**: a HU fala em editar ou cancelar; manter o registro dá o filtro "Mostrar cancelados" e evita perder o histórico.

## D5. Regras de data
- **Decisão**: data anterior a hoje é recusada na criação e quando a data muda; editar outros campos de compromisso passado é permitido. A hora de hoje já passada é aceita (a pessoa pode estar registrando o que acabou de marcar).
- **Por quê**: impede erro de digitação do ano ou do dia, sem travar correções.

## D6. Conflito de horário
- **Decisão**: aviso, não bloqueio, quando há outro compromisso `AGENDADO` na mesma data e hora.
- **Por quê**: duas visitas no mesmo horário podem ser legítimas (dois donos, duas equipes); a decisão fica com o Administrador.

## D7. Vínculo com o orçamento
- **Decisão**: `orcamento_id` opcional; o orçamento deve ser do mesmo cliente; instalação só em orçamento Aprovado; medição em qualquer orçamento do cliente (inclusive Rascunho).
- **Por quê**: a medição costuma acontecer antes da aprovação; a instalação, depois.

## D8. Endereço
- **Decisão**: o compromisso guarda uma cópia do endereço (`endereco`, obrigatório), preenchida do cadastro do cliente e editável.
- **Por quê**: a obra pode ser em endereço diferente do cadastro; a cópia não muda se o cliente for editado depois.

## D9. Uso offline
- **Decisão**: a agenda exige conexão; a HU-22 não inclui agenda no uso offline.

## D10. Estrutura do código
- **API**: módulo `business/agendamentos`: `AgendamentoController` (estende `GenericController`, com rotas próprias de listagem e cancelamento), `AgendaService` (estende `GenericService`), `AgendamentoValidation`, `AgendamentoMapper`, `AgendamentoRepository` (`JdbcTemplate`), Models, DTOs, Requests, enums `TipoAgendamento` e `SituacaoAgendamento`. `@PreAuthorize("hasRole('ADMIN')")` na classe.
- **App**: `vidro-app/src/app/sistema/agenda/`, `components/agenda/Agenda.tsx`, `AgendamentoForm.tsx`, `ProximosCompromissos.tsx` (usado no Início) e `AgendamentosDoOrcamento.tsx` (usado no orçamento). Porte de `prototipo/components/Screens.tsx` (`Agenda`).
