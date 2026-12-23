# HU-20: Agendar medições e instalações

**Como** Administrador,
**quero** marcar as medições e as instalações com data, hora, cliente e endereço,
**para** organizar a semana de trabalho.

**Módulo:** Agenda
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Agenda, **quando** o administrador abri-la, **então** vê os próximos compromissos ordenados por data e hora, com o tipo (Medição ou Instalação), o cliente e o endereço.
2. **Dado** o botão de novo compromisso, **quando** o administrador escolher o tipo, o cliente, a data, a hora e o endereço e salvar, **então** o compromisso entra na agenda.
3. **Dado** um compromisso, **quando** o administrador editar ou cancelar, **então** a agenda é atualizada.
4. **Dado** a tela Início, **quando** exibida, **então** mostra os próximos compromissos (HU-23).
5. **Dado** um compromisso de um orçamento, **quando** o administrador abrir o orçamento, **então** vê a data marcada.

## Regras e observações
- A confirmar: aviso ou lembrete antes do compromisso.

## Fora do escopo
- Sincronizar com o Google Agenda.

## Dependências
- HU-05.
