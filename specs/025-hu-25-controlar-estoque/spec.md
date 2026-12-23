# Especificação: HU-25 Controlar o estoque

**Branch**: `025-hu-25-controlar-estoque`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-25-controlar-estoque.md](../../HUs/HU-25-controlar-estoque.md)
**Módulo / Fase**: Produção / F2

## Cenários de usuário e testes

### Cenário 1: Ver o estoque e os itens abaixo do mínimo (Prioridade: P1)

O Administrador abre a tela Estoque e vê cada item com nome, unidade, quantidade atual e mínimo, com destaque para o que está baixo.

**Por que P1**: saber o que está acabando é o motivo de existir o controle de estoque.

**Teste independente**: com itens cadastrados, alguns abaixo do mínimo, abrir a tela e conferir a lista, as marcas "Baixo" e o aviso no topo, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a tela Estoque, **quando** o administrador abri-la, **então** vê cada item com nome, unidade, quantidade atual e o mínimo (CA-1).
2. **Dado** um item com quantidade igual ou abaixo do mínimo, **quando** a tela abrir, **então** o item aparece com a marca "Baixo" e um aviso no topo informa quantos itens estão abaixo do mínimo (CA-3).
3. **Dado** nenhum item abaixo do mínimo, **quando** a tela abrir, **então** o aviso do topo não aparece.

### Cenário 2: Registrar entrada e saída de material (Prioridade: P1)

**Por que P1**: sem movimentar não há controle; é o uso diário da tela.

**Teste independente**: registrar uma entrada de 10 barras e uma saída de 4 em um perfil e ver a quantidade e o histórico atualizados.

1. **Dado** um item, **quando** o administrador registrar uma entrada ou uma saída com quantidade e data, **então** a quantidade atual é atualizada e o movimento fica guardado com data (CA-2).
2. **Dado** um item com 3 un em estoque, **quando** o administrador tentar registrar uma saída de 5 un, **então** o sistema recusa com "Saída maior que o estoque. Disponível: 3 un." e a quantidade não muda (CA-4).
3. **Dado** um item em m², **quando** o administrador digitar a quantidade com vírgula decimal (por exemplo "2,5"), **então** o valor é aceito sem erro de arredondamento.

### Cenário 3: Cadastrar o item de estoque e definir o mínimo (Prioridade: P2)

**Por que P2**: é preciso um item para movimentar, mas o cadastro é feito poucas vezes (requisito derivado, sem CA próprio na HU).

**Teste independente**: escolher um material já cadastrado (HU-06), informar o mínimo e ver o item na lista com quantidade 0.

1. **Dado** um material ativo do cadastro de materiais, **quando** o administrador o adicionar ao estoque com um mínimo, **então** o item aparece na lista com quantidade 0 (FR-008).
2. **Dado** um material que já está no estoque, **quando** o administrador tentar adicioná-lo de novo, **então** vê "Este material já está no estoque." (FR-008).
3. **Dado** um item, **quando** o administrador alterar o mínimo ou inativar o item, **então** a lista, as marcas e o aviso refletem a mudança, e os movimentos antigos continuam guardados (FR-009).

### Cenário 4: Consultar o histórico de movimentos de um item (Prioridade: P3)

**Por que P3**: ajuda a conferir divergências, mas não bloqueia o controle do saldo (requisito derivado).

1. **Dado** um item com movimentos, **quando** o administrador abrir o histórico, **então** vê entradas e saídas, da mais recente para a mais antiga, com data, quantidade e saldo após o movimento (FR-010).

### Casos de borda

- Duas saídas ao mesmo tempo no mesmo item: nunca deixam o saldo negativo; a segunda que não couber é recusada (FR-006).
- Quantidade zero, negativa ou vazia: recusada com "Informe uma quantidade maior que zero." (FR-005).
- Unidade `un`, `kit` ou `barra` com quantidade fracionada (por exemplo 1,5): recusada com "Esta unidade aceita apenas quantidades inteiras." (FR-005).
- Data do movimento no futuro: recusada com "A data não pode ser futura." (FR-004).
- Item com mínimo 0: nunca é marcado como "Baixo" (sem alerta configurado) (FR-007).
- Material inativado depois de entrar no estoque: o item continua na lista com o saldo, mas não aceita novas entradas até o material ser reativado (FR-008).
- Sem conexão: a tela avisa "Sem conexão. O estoque exige conexão." e não registra movimento (FR-012).
- Toque duplo em "Registrar": o pedido é enviado uma única vez (botão desabilitado durante o envio).
- Erro de lançamento: movimentos não são editados nem apagados; a correção é um movimento contrário com observação (FR-010).

## Requisitos

### Requisitos funcionais

- **FR-001**: O sistema DEVE listar os itens de estoque ativos com nome e unidade (do material), fornecedor (quando vinculado), quantidade atual e mínimo (CA-1).
- **FR-002**: A lista DEVE ter busca por nome e filtro "Somente itens baixos".
- **FR-003**: O sistema DEVE registrar entrada ou saída em um item, atualizando a quantidade atual e guardando o movimento com tipo, quantidade, data, saldo após o movimento, usuário que registrou e observação opcional de até 200 caracteres (CA-2).
- **FR-004**: A data do movimento DEVE vir preenchida com hoje, ser editável e NÃO PODE ser futura. Decisão: a data é a do fato (compra ou uso), não a do registro.
- **FR-005**: A quantidade DEVE ser maior que zero, com vírgula decimal na entrada. Em `m²` aceita até 3 casas decimais; em `un`, `kit` e `barra` aceita só números inteiros. O mínimo segue a mesma regra.
- **FR-006**: Uma saída que deixaria a quantidade negativa DEVE ser recusada com a mensagem "Saída maior que o estoque. Disponível: N <unidade>.", sem alterar o saldo, inclusive sob concorrência (CA-4).
- **FR-007**: Um item DEVE ser marcado "Baixo" quando o mínimo é maior que zero e a quantidade é menor ou igual ao mínimo; o topo da tela DEVE mostrar "Atenção: N itens abaixo do estoque mínimo" (singular "1 item abaixo do estoque mínimo") enquanto N for maior que zero (CA-3).
- **FR-008**: O administrador DEVE poder adicionar ao estoque um material ativo, uma única vez por material, com mínimo e quantidade inicial 0 (a primeira quantidade entra por um movimento de entrada). Material inativo não aceita novas entradas.
- **FR-009**: O administrador DEVE poder alterar o mínimo e inativar ou reativar o item; inativar esconde o item da lista e do aviso, sem apagar movimentos (exclusão lógica).
- **FR-010**: Movimentos DEVEM ser imutáveis (sem editar nem apagar); o histórico do item DEVE listá-los do mais recente para o mais antigo.
- **FR-011**: A saída DEVE ser lançada manualmente. Decisão: não há baixa automática a partir do plano de corte aprovado (HU-17); a integração fica fora desta entrega.
- **FR-012**: O estoque DEVE exigir conexão. Decisão: não entra na fila offline, para evitar conflito de saldo na sincronização.
- **FR-013**: Quantidades DEVEM usar `BigDecimal` na API e `NUMERIC` no banco, e o banco DEVE impedir quantidade negativa.
- **FR-014**: Todas as rotas da API DEVEM exigir sessão válida de Administrador, inclusive as herdadas do controlador genérico.
- **FR-015**: Mensagens e telas DEVEM estar em português do Brasil, sem emoji e sem registrar dados em log além do necessário.

### Entidades principais

- **Item de estoque**: um material (HU-06) controlado em estoque, com quantidade atual e quantidade mínima. Um por material.
- **Movimento de estoque**: entrada ou saída de um item, com quantidade, data, saldo após o movimento, observação opcional e o usuário que registrou.

## Critérios de sucesso

- **SC-001**: O administrador registra uma entrada ou saída em até 30 segundos a partir da tela Estoque, no celular.
- **SC-002**: 100% das saídas que deixariam o saldo negativo são recusadas, inclusive duas saídas simultâneas sobre o mesmo item (teste de concorrência).
- **SC-003**: A tela Estoque e seus formulários não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Para qualquer item, a quantidade atual é igual à soma das entradas menos a soma das saídas ativas (teste de consistência).
- **SC-005**: A lista com até 500 itens abre em até 2 segundos em rede 4G comum.

## Premissas

- O cadastro de materiais (HU-06) e o vínculo de fornecedor ao material (HU-21) existem; esta spec supõe a tabela `materiais` com `id`, `nome`, `unidade` (`m²`, `un`, `kit`, `barra`), `ativo` e a coluna `fornecedor_id` para a tabela `fornecedores` (suposição registrada em `analise.md`).
- A decisão de saída manual e de uso só online segue a recomendação adotada em `analise.md`.
- O protótipo `vidro-docs/prototipo` traz a tela de referência (`Estoque` em `components/Screens2.tsx`); os itens e números do protótipo são exemplos.
- Não há backup: o histórico de movimentos perdido com o banco não é recuperável (decisão dos donos, constituição).

## Fora do escopo

- Inventário com contagem e ajuste.
- Código de barras.
- Baixa automática pelo plano de corte e reserva de material por obra.
- Cadastro de materiais e fornecedores (HU-06 e HU-21).
