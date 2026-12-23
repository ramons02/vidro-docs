# Especificação: HU-20 Agendar medições e instalações

**Branch**: `020-hu-20-agenda-medicoes-e-instalacoes`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-20-agenda-medicoes-e-instalacoes.md](../../HUs/HU-20-agenda-medicoes-e-instalacoes.md)
**Módulo / Fase**: Agenda / MVP

## Cenários de usuário e testes

### Cenário 1: Ver os próximos compromissos (Prioridade: P1)

O Administrador abre a tela Agenda e vê, em ordem de data e hora, as medições e instalações marcadas.

**Por que P1**: organizar a semana de trabalho é o objetivo da HU.

**Teste independente**: com três compromissos fictícios (hoje 14:00 medição, amanhã 08:30 instalação, sexta 10:00 medição), abrir a Agenda e conferir ordem, tipo, cliente e endereço.

**Cenários de aceite**:

1. **Dado** a tela Agenda, **quando** o administrador abri-la, **então** vê os próximos compromissos ordenados por data e hora, com o tipo (Medição ou Instalação), o cliente e o endereço (CA-1).
2. **Dado** compromissos de hoje e de amanhã, **quando** exibidos, **então** aparecem com o destaque "Hoje" e "Amanhã" no lugar da data (FR-007).
3. **Dado** o filtro "Mostrar cancelados", **quando** ligado, **então** os compromissos cancelados aparecem riscados e identificados (FR-001).

### Cenário 2: Marcar um novo compromisso (Prioridade: P1)

**Por que P1**: sem marcar não há agenda.

**Teste independente**: tocar em "+ Novo compromisso", escolher Medição, o cliente, data, hora e salvar; ver o item na lista.

1. **Dado** o botão de novo compromisso, **quando** o administrador escolher o tipo, o cliente, a data, a hora e o endereço e salvar, **então** o compromisso entra na agenda (CA-2).
2. **Dado** o formulário, **quando** o cliente for escolhido, **então** o endereço é preenchido com o do cadastro (HU-05) e pode ser alterado (FR-002).
3. **Dado** campos obrigatórios em branco ou data anterior a hoje, **quando** o administrador tocar em salvar, **então** o sistema não salva e mostra a mensagem do campo (FR-003).
4. **Dado** outro compromisso já marcado no mesmo dia e hora, **quando** o administrador salvar, **então** o compromisso é salvo e aparece o aviso "Já existe compromisso neste horário." (FR-006).
5. **Dado** a escolha opcional de um orçamento do cliente, **quando** salvar, **então** o compromisso fica ligado ao orçamento (FR-002).

### Cenário 3: Editar ou cancelar um compromisso (Prioridade: P1)

**Por que P1**: os horários mudam com frequência.

**Teste independente**: mudar a hora de um compromisso e cancelar outro.

1. **Dado** um compromisso, **quando** o administrador editar ou cancelar, **então** a agenda é atualizada (CA-3).
2. **Dado** o cancelamento, **quando** o administrador confirmar, **então** o compromisso sai da lista de próximos e fica registrado como cancelado, sem poder ser editado (FR-005).

### Cenário 4: Ver compromissos no Início e no orçamento (Prioridade: P2)

**Por que P2**: integra a agenda às outras telas.

1. **Dado** a tela Início, **quando** exibida, **então** mostra os próximos compromissos (HU-23) obtidos da agenda (CA-4).
2. **Dado** um compromisso de um orçamento, **quando** o administrador abrir o orçamento, **então** vê a data marcada (CA-5).

### Casos de borda

- Sem compromissos: a tela mostra "Nenhum compromisso marcado." e o botão de novo compromisso.
- Cliente sem endereço cadastrado: o campo de endereço fica em branco e é obrigatório.
- Orçamento de outro cliente: recusado com "O orçamento não é deste cliente." (FR-003).
- Instalação ligada a orçamento que não está Aprovado: recusada com "Instalação só pode ser ligada a orçamento Aprovado." (FR-003).
- Compromisso de hoje com hora já passada: continua na agenda do dia, mas não aparece em "próximos" do Início (FR-008).
- Cliente ou orçamento desativado depois: o compromisso permanece visível (FR-013).
- Duplo toque em "Salvar": um único compromisso criado (botão desabilitado durante o envio).
- Sem conexão: aviso e digitado mantido (FR-010).
- Editar compromisso cancelado: recusado com "Compromisso cancelado não pode ser editado." (FR-005).
- Edição sem mudar a data de um compromisso que já passou: permitida, pois a regra de data anterior a hoje só vale quando a data muda (FR-003).

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Agenda DEVE listar os compromissos agendados de hoje em diante, ordenados por data e hora (e, em empate, pela ordem de criação), mostrando tipo, cliente, endereço, data e hora; um filtro "Mostrar cancelados" inclui os cancelados, identificados e riscados (CA-1).
- **FR-002**: O novo compromisso DEVE exigir tipo (Medição ou Instalação), cliente, data, hora (HH:mm) e endereço (até 200 caracteres), e aceitar observação (até 200 caracteres) e orçamento do cliente. Ao escolher o cliente, o endereço é preenchido com o do cadastro (endereço e cidade) e pode ser alterado (CA-2).
- **FR-003**: A API DEVE recusar: cliente inexistente ou inativo; data anterior a hoje ao criar ou ao mudar a data; hora inválida; orçamento de outro cliente; instalação ligada a orçamento que não está Aprovado (medição pode ligar a qualquer orçamento do cliente).
- **FR-004**: O administrador DEVE poder editar tipo, cliente, data, hora, endereço, observação e orçamento de um compromisso agendado; a lista reflete a alteração (CA-3).
- **FR-005**: O administrador DEVE poder cancelar um compromisso agendado, com confirmação. O cancelamento muda a situação para cancelado (o registro não é apagado), tira o compromisso de "próximos" e impede nova edição (CA-3).
- **FR-006**: Ao salvar um compromisso no mesmo dia e hora de outro agendado, o sistema DEVE salvar e avisar "Já existe compromisso neste horário.", sem bloquear.
- **FR-007**: O lembrete DEVE ser visual: compromissos de hoje e de amanhã ganham os rótulos "Hoje" e "Amanhã" na Agenda e no Início. Não há notificação por push, SMS ou e-mail.
- **FR-008**: A API DEVE oferecer os próximos compromissos (a partir de agora, no fuso America/Sao_Paulo, com limite) para a tela Início (CA-4).
- **FR-009**: A API DEVE oferecer os compromissos de um orçamento, e a tela do orçamento DEVE mostrar tipo, data e hora de cada um (CA-5).
- **FR-010**: Todas as operações exigem conexão; sem conexão a tela DEVE avisar "Sem conexão. Conecte-se para usar a agenda." e manter o digitado.
- **FR-011**: Toda rota DEVE exigir sessão de Administrador; nome do cliente e endereço NUNCA em log (LGPD, constituição V).
- **FR-012**: Datas em dd/mm/aaaa e horas em HH:mm, textos em português do Brasil, sem emoji; "hoje" no fuso America/Sao_Paulo.
- **FR-013**: Cliente ou orçamento desativado depois da marcação NÃO DEVE apagar nem ocultar o compromisso.

### Entidades principais

- **Compromisso (agendamento)**: tipo, cliente, orçamento opcional, data, hora, endereço, observação, situação (agendado ou cancelado).
- **Cliente (HU-05)** e **Orçamento (HU-11)**: referenciados, não alterados.

## Critérios de sucesso

- **SC-001**: A Agenda abre em até 2 segundos com 500 compromissos em rede 4G comum.
- **SC-002**: 100% das listas nos testes saem ordenadas por data e hora, inclusive com datas iguais e virada de mês e de ano.
- **SC-003**: A Agenda e o formulário não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: 100% das tentativas de salvar sem campo obrigatório, com data anterior a hoje ou com orçamento inválido são recusadas pela API.
- **SC-005**: Nenhum nome de cliente ou endereço aparece nos registros (logs) nos testes com sucesso e com falha.

## Premissas

- O cadastro de clientes (HU-05) traz endereço e cidade; o orçamento (HU-11) traz número, cliente e status.
- A agenda é de uma única equipe (sem responsável por compromisso) e sem duração: o compromisso é marcado por data e hora de início.
- Compromissos não têm "realizado": o que já passou deixa de aparecer em próximos.
- Não há backup: a agenda existe só no banco (decisão dos donos).

## Fora do escopo

- Sincronizar com o Google Agenda.
- Notificação ou lembrete por push, SMS, e-mail ou WhatsApp.
- Várias equipes, responsável e duração do compromisso.
- Uso offline da agenda.
- Compromissos recorrentes.
