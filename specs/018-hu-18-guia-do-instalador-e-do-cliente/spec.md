# Especificação: HU-18 Usar o guia do instalador e do cliente

**Branch**: `018-hu-18-guia-do-instalador-e-do-cliente`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-18-guia-do-instalador-e-do-cliente.md](../../HUs/HU-18-guia-do-instalador-e-do-cliente.md)
**Módulo / Fase**: Produção / MVP

## Cenários de usuário e testes

### Cenário 1: Acompanhar a montagem pela lista do instalador (Prioridade: P1)

O Administrador abre o orçamento Aprovado, entra na aba "Guia instalador/cliente" e marca as etapas de separação, corte e montagem à medida que acontecem.

**Por que P1**: a lista evita esquecer etapas e é o registro do andamento da obra.

**Teste independente**: abrir a aba, marcar três etapas do instalador e conferir o risco no texto e o contador "3 de 7 concluídos"; recarregar a página e ver o progresso mantido.

**Cenários de aceite**:

1. **Dado** um orçamento Aprovado, **quando** o administrador abrir a aba "Guia instalador/cliente", **então** vê duas listas: a do instalador (separação, corte e montagem) e a do cliente (conferência da entrega) (CA-1).
2. **Dado** uma lista, **quando** o administrador marcar uma etapa, **então** ela fica riscada e o contador mostra quantas etapas já foram concluídas (CA-2).
3. **Dado** a lista do instalador, **quando** exibida, **então** traz as etapas: separar as barras por perfil, cortar o marco em 45° e 45°, cortar as folhas em 90°, montar o marco, montar as folhas, instalar o vidro e fixar e vedar (CA-3).
4. **Dado** uma etapa concluída, **quando** o administrador a desmarcar (antes da entrega), **então** ela volta a ficar pendente e o contador diminui.

### Cenário 2: Conferir a entrega com o cliente (Prioridade: P1)

**Por que P1**: garante que o cliente recebeu a obra conferida.

**Teste independente**: marcar as cinco conferências do cliente e ver o contador "5 de 5 concluídos".

1. **Dado** a lista do cliente, **quando** exibida, **então** traz as conferências: medidas e acabamento, abertura e travas, vidros sem trincas, local limpo e orientações de uso e garantia recebidas (CA-4).

### Cenário 3: Colher a assinatura final de entrega (Prioridade: P1)

**Por que P1**: é o registro formal de que a obra foi entregue e aceita.

**Teste independente**: com todas as etapas concluídas, desenhar a assinatura, tocar em "Assinar" e ver "Entregue em dd/mm/aaaa HH:mm".

1. **Dado** o fim da entrega, **quando** o cliente desenhar a assinatura final e tocar em "Assinar", **então** a entrega fica registrada com data e hora (CA-5).
2. **Dado** etapas ainda pendentes em qualquer das listas, **quando** o administrador olhar a assinatura, **então** o botão "Assinar" está desabilitado com o aviso "Conclua todas as etapas antes de assinar." (FR-006).
3. **Dado** a área de assinatura vazia, **quando** o administrador olhar o botão, **então** ele continua desabilitado até que algo seja desenhado; "Limpar" apaga o desenho (FR-006).
4. **Dado** uma entrega assinada, **quando** o administrador reabrir a aba, **então** as listas ficam somente para leitura e aparece "Entregue em" com data e hora (FR-007).

### Cenário 4: Orçamento só com vidro (Prioridade: P2)

**Por que P2**: parte das obras tem apenas vidro, sem corte de alumínio.

1. **Dado** um orçamento Aprovado sem esquadria, **quando** o administrador abrir a aba, **então** a lista do instalador traz só as etapas de vidro (FR-004), e a do cliente, as mesmas cinco conferências.

### Casos de borda

- Orçamento que não está Aprovado: a aba não é oferecida e a API recusa o pedido (FR-001).
- Duas pessoas abrindo a aba ao mesmo tempo pela primeira vez: as etapas são criadas uma única vez, sem duplicar (FR-002).
- Duplo toque em uma etapa: o estado final é o do último toque, sem erro (FR-003).
- Sem conexão ao marcar uma etapa: a marca volta ao estado anterior com o aviso "Sem conexão. Conecte-se para marcar etapas." (FR-009).
- Duplo toque em "Assinar": uma única entrega é registrada; a segunda chamada responde 409 (FR-007).
- Assinatura rejeitada: imagem que não é PNG ou maior que 200 KB responde 400 "Assinatura inválida." (FR-006).
- Entrega assinada por engano: não há desfazer; o registro é definitivo (FR-007).
- Orçamento alterado depois de a guia ser criada: as etapas já criadas permanecem como estavam (a escolha entre guia de esquadria e de vidro vale na criação).

## Requisitos

### Requisitos funcionais

- **FR-001**: A aba "Guia instalador/cliente" DEVE existir somente para orçamento com status Aprovado; para outros status a API DEVE responder 422 "A guia só existe para orçamento Aprovado." (CA-1).
- **FR-002**: Na primeira abertura, o sistema DEVE criar as etapas das duas listas a partir de um modelo padrão e salvá-las no orçamento; nas aberturas seguintes DEVE mostrar as etapas salvas, sem duplicar (CA-1).
- **FR-003**: Marcar uma etapa DEVE salvá-la na hora, mostrá-la riscada e atualizar o contador "X de Y concluídos" da lista; desmarcar DEVE desfazer (CA-2).
- **FR-004**: A lista do instalador de orçamento com esquadria DEVE ter as sete etapas: "Separar as barras por perfil (marco, travessa, montante) conforme o plano de corte", "Cortar o marco em meia esquadria (45° e 45°)", "Cortar travessas e montantes das folhas em corte reto (90°)", "Montar o marco com cantoneiras e vedar os cantos", "Montar as folhas, rodízios, fecho e escovas de vedação", "Instalar o vidro com gaxeta e conferir esquadro e prumo" e "Fixar no vão, vedar com silicone neutro e testar o deslizamento". Orçamento só com vidro DEVE ter quatro etapas: "Separar os vidros e as ferragens conforme o projeto", "Conferir as medidas dos vãos na obra", "Instalar o vidro e as ferragens" e "Fixar, vedar com silicone neutro e testar" (CA-3).
- **FR-005**: A lista do cliente DEVE ter as cinco conferências: "Medidas e acabamento conferem com a proposta", "Abertura, fechamento e travas funcionando", "Vidros sem trincas ou riscos", "Local limpo e entulho retirado" e "Orientações de uso e garantia recebidas" (CA-4).
- **FR-006**: A área de assinatura final (componente da HU-14) DEVE ter "Limpar" e "Assinar"; "Assinar" fica desabilitado enquanto nada foi desenhado ou enquanto houver etapa pendente em qualquer lista; ao assinar, a API DEVE gravar a imagem, a data, a hora e o usuário e a tela DEVE mostrar "Entregue em" com o momento (CA-5).
- **FR-007**: A entrega DEVE ser única e definitiva: depois da assinatura, as listas ficam somente para leitura, uma nova assinatura é recusada (409 "A entrega já foi assinada.") e não há como desfazer; por isso a tela DEVE pedir confirmação antes de registrar a assinatura.
- **FR-008**: A assinatura de entrega DEVE encerrar a obra para o financeiro: a obra passa a "Concluída" (HU-19) e deixa de contar como "em andamento"; lançamentos e recebimentos continuam permitidos até o saldo ser quitado.
- **FR-009**: Marcar etapa e assinar exigem conexão; sem conexão a tela DEVE avisar e manter o estado anterior (HU-22 não inclui produção no uso offline).
- **FR-010**: Toda rota DEVE exigir sessão de Administrador; a imagem da assinatura NUNCA vai para log; dados do cliente não vão para log (LGPD).
- **FR-011**: Textos e datas DEVEM estar em português do Brasil (dd/mm/aaaa HH:mm), sem emoji.
- **FR-012**: O progresso DEVE ficar salvo no orçamento: ao reabrir em outro aparelho ou depois de dias, as marcas continuam.

### Entidades principais

- **Etapa da guia**: item de uma das duas listas de um orçamento (descrição, ordem, concluída, momento da conclusão).
- **Entrega da obra**: assinatura final (imagem), data e hora e usuário que registrou; no máximo uma por orçamento.

## Critérios de sucesso

- **SC-001**: Marcar uma etapa aparece riscada e com o contador atualizado em até 1 segundo em rede 4G comum.
- **SC-002**: 100% das marcas feitas persistem depois de recarregar a página.
- **SC-003**: A aba não tem rolagem horizontal em 320, 390 e 820 px nem em desktop, e as caixas de marcar têm alvo de toque confortável.
- **SC-004**: 100% das tentativas de assinar com etapa pendente ou com entrega já registrada são recusadas pela API.
- **SC-005**: A imagem da assinatura não aparece em nenhum registro (log) nos testes de assinatura com sucesso e com falha.

## Premissas

- O componente de desenho de assinatura é o `AssinaturaCampo` da HU-14 (`vidro-app/src/components/proposta/AssinaturaCampo.tsx`: área de desenho, "Limpar", "Assinar" desabilitado sem desenho, alvos de 44 px); esta HU o reutiliza com outro rótulo e sem o texto de aceite da proposta, parametrizando-o se ainda não for.
- Os textos das etapas são os da HU e do protótipo e ficam fixos no sistema; edição dos modelos de lista fica para depois (YAGNI).
- A assinatura de entrega é simples (imagem, data, hora e usuário), sem certificado digital. Diferente da assinatura da proposta (HU-14, que registra IP, aparelho e código de verificação por ser documento de aprovação), a entrega não exige esse rigor: é um registro de conferência interna (YAGNI).
- O orçamento Aprovado é final e congelado (HU-11 e HU-15).
- Não há backup: o registro da entrega existe só no banco (decisão dos donos).

## Fora do escopo

- Fotos da obra anexadas ao guia.
- Edição dos modelos de etapas.
- Envio da guia ou do comprovante de entrega ao cliente (PDF ou WhatsApp).
- Uso offline da guia na obra.
