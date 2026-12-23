# Especificação: HU-15 Acompanhar os orçamentos

**Branch**: `015-hu-15-acompanhar-orcamentos`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-15-acompanhar-orcamentos.md](../../HUs/HU-15-acompanhar-orcamentos.md)
**Módulo / Fase**: Orçamentos / MVP

## Cenários de usuário e testes

### Cenário 1: Ver a lista de orçamentos (Prioridade: P1)

O Administrador abre a tela Orçamentos e vê todos os orçamentos, com número, cliente, descrição, valor e status.

**Por que P1**: é o painel para saber o que está aberto, aprovado ou perdido.

**Teste independente**: com orçamentos em quatro status, abrir a tela e conferir cada linha.

**Cenários de aceite**:

1. **Dado** a tela Orçamentos, **quando** o administrador abri-la, **então** vê a lista com número, cliente, descrição, valor e status (Rascunho, Enviado, Aprovado ou Recusado) (CA-1).

### Cenário 2: Filtrar e buscar (Prioridade: P1)

**Por que P1**: com dezenas de orçamentos, achar um específico precisa ser rápido.

**Teste independente**: escolher o filtro Enviado e depois buscar "maria" e "148".

1. **Dado** a lista, **quando** o administrador escolher um filtro de status, **então** só aparecem os orçamentos daquele status (CA-2).
2. **Dado** o campo de busca, **quando** o administrador digitar um cliente ou número, **então** a lista mostra só os que combinam (CA-3).

### Cenário 3: Abrir um orçamento (Prioridade: P1)

**Por que P1**: a lista só serve se levar ao trabalho seguinte.

**Teste independente**: tocar em um Rascunho e em um Enviado.

1. **Dado** um orçamento em Rascunho ou Enviado, **quando** o administrador tocar nele, **então** abre para edição ou envio (CA-4).

### Cenário 4: Aprovar ou recusar (Prioridade: P1)

**Por que P1**: registrar o resultado é o objetivo do acompanhamento.

**Teste independente**: marcar um Enviado como Aprovado e outro como Recusado e ver a data registrada.

1. **Dado** um orçamento Enviado, **quando** o administrador marcar como Aprovado ou Recusado, **então** o status muda e fica registrado com a data (CA-5).

### Cenário 5: Relatório do orçamento aprovado (Prioridade: P2)

**Por que P2**: leva à produção, mas depende das HUs 16, 17 e 18 para o conteúdo das abas.

**Teste independente**: tocar em um orçamento Aprovado e ver as quatro abas.

1. **Dado** um orçamento Aprovado, **quando** o administrador tocar nele, **então** abre o relatório com Proposta, Projeto para têmpera, Plano de corte e Guia instalador/cliente (CA-6).

### Casos de borda

- Nenhum orçamento cadastrado: "Nenhum orçamento ainda. Toque em Novo orçamento para começar."
- Filtro ou busca sem resultado: "Nenhum orçamento encontrado."
- Busca por número em vários formatos: "148", "0148" e "#0148" encontram o orçamento #0148.
- Busca por cliente sem diferenciar maiúsculas, minúsculas e acentos: "maria" e "María" encontram "Maria Fernandes".
- Muitos orçamentos: a lista carrega 20 por vez com "Carregar mais".
- Duplo toque em Aprovar ou Recusar: o segundo pedido não duplica o registro; repetir a mesma decisão devolve sucesso sem alterar a data.
- Tentar recusar um orçamento Aprovado, ou aprovar um Recusado: recusado pelo servidor com "Só orçamento Enviado pode ser aprovado ou recusado."
- Tentar recusar um orçamento assinado (HU-14): "Orçamento assinado não pode ser recusado."
- Sem conexão: a lista, o filtro e a busca funcionam com os dados já guardados; Aprovar e Recusar avisam "Aprovar ou recusar exige conexão."
- Rascunho criado offline ainda não sincronizado: aparece no topo com "Sem número" e a marca "Aguardando sincronização".
- Orçamento Recusado: toca e vê a proposta somente para leitura, sem envio nem assinatura.
- Toque acidental em Aprovar ou Recusar: pede confirmação antes de gravar, pois a decisão é definitiva.
- Cliente do orçamento foi inativado depois: o nome continua aparecendo na lista.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Orçamentos DEVE listar os orçamentos, do número mais alto para o mais baixo, mostrando número, cliente, descrição, valor total e status (CA-1).
- **FR-002**: A tela DEVE ter os filtros Todos, Rascunho, Enviado, Aprovado e Recusado; a API aceita o parâmetro `status` (CA-2).
- **FR-003**: A busca DEVE encontrar por parte do nome do cliente (sem diferenciar maiúsculas, minúsculas e acentos) ou pelo número (com ou sem `#` e zeros à esquerda) (CA-3).
- **FR-004**: Ao tocar em um orçamento, a tela DEVE abrir: Rascunho no editor (HU-11); Enviado na proposta, com reenvio, assinatura, Aprovar e Recusar (HU-13, HU-14); Aprovado no relatório; Recusado na proposta somente para leitura (CA-4, CA-6).
- **FR-005**: Aprovar e Recusar DEVEM valer só para orçamento Enviado, pedir confirmação, e registrar a data e hora e o usuário que decidiu (CA-5).
- **FR-006**: Aprovado e Recusado são status finais: o orçamento NÃO DEVE ser reaberto para edição; para refazer, o administrador cria um novo orçamento.
- **FR-007**: O orçamento Aprovado DEVE abrir o relatório com as abas Proposta, Projeto para têmpera, Plano de corte e Guia instalador/cliente; as abas das HUs 16, 17 e 18 mostram "Disponível em breve." até serem entregues (CA-6).
- **FR-008**: A lista, o filtro e a busca DEVEM funcionar offline com os dados guardados; Aprovar e Recusar exigem conexão e avisam "Aprovar ou recusar exige conexão.".
- **FR-009**: A API DEVE recusar Recusado em orçamento assinado (HU-14) com 409 "Orçamento assinado não pode ser recusado.".
- **FR-010**: O controlador de orçamentos NÃO DEVE expor as rotas herdadas do controlador genérico que inativam, excluem ou listam sem filtro; só as rotas deste contrato e as das HUs 11, 13 e 14 existem.
- **FR-011**: Todas as rotas DEVEM exigir Administrador, usar `ApiResponse` e não registrar nomes de clientes nem valores em log.
- **FR-012**: Estados vazios DEVEM mostrar as mensagens do caso de borda correspondente.
- **FR-013**: O status DEVE aparecer por texto e por cor (Rascunho azul, Enviado âmbar, Aprovado verde, Recusado vermelho), nunca só por cor.
- **FR-014**: A API DEVE paginar (`pagina` a partir de 0, `tamanho` padrão 20 e máximo 100) e devolver o total; a busca no app DEVE aguardar 300 ms depois da última tecla antes de consultar a API.
- **FR-015**: Aprovar ou Recusar DEVE ser idempotente: repetir a mesma decisão devolve sucesso sem mudar a data nem o usuário.
- **FR-016**: Rascunhos locais ainda não sincronizados DEVEM aparecer no topo da lista com "Sem número" e "Aguardando sincronização" (HU-22), respeitando o filtro e a busca.

### Entidades principais

- **Orçamento**: ganha data e hora da decisão e o usuário que decidiu (colunas novas); o status segue a máquina de estados abaixo.
- **Resumo do orçamento**: visão de lista (número, cliente, descrição, valor, status, assinado).

Máquina de estados: Rascunho para Enviado (HU-13, envio); Enviado para Aprovado ou Recusado (esta HU). Nenhuma outra transição existe.

## Critérios de sucesso

- **SC-001**: A tela Orçamentos exibe a primeira página com até 100 orçamentos cadastrados em até 2 segundos em rede 4G comum.
- **SC-002**: Filtro e busca atualizam a lista em até 300 ms offline, depois da última tecla.
- **SC-003**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: 0 transições de status inválidas aceitas nos testes da matriz de estados.
- **SC-005**: 100% das decisões (Aprovado ou Recusado) têm data e hora e usuário registrados.
- **SC-006**: As buscas "148", "#0148", "maria" e "María" encontram o orçamento esperado nos testes da API e do app.

## Premissas

- Decisões tomadas com a recomendação adotada (ver `analise.md`): Aprovado e Recusado não reabrem; decisão pede confirmação; busca só por cliente e número.
- O orçamento, o envio e a assinatura vêm das HUs 11, 13 e 14; o conteúdo das abas Têmpera, Plano de corte e Guia vem das HUs 16, 17 e 18.
- A fila de sincronização e a marca "Aguardando sincronização" são da HU-22; aqui só definimos como a lista as usa.
- Não há backup (constituição): dados só no aparelho e no banco.

## Fora do escopo

- Alerta de orçamento Enviado sem resposta há alguns dias.
- Reabrir orçamento Aprovado ou Recusado.
- Motivo da recusa, valor perdido e relatórios de conversão.
- Duplicar orçamento.
