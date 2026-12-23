# Especificação: HU-11 Montar orçamento com itens de vidro

**Branch**: `011-hu-11-orcamento-com-vidro`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-11-orcamento-com-vidro.md](../../HUs/HU-11-orcamento-com-vidro.md)
**Módulo / Fase**: Orçamentos / MVP

## Cenários de usuário e testes

### Cenário 1: Criar o orçamento como Rascunho (Prioridade: P1)

O Administrador toca em "Novo orçamento", escolhe o cliente, informa a descrição da obra e o orçamento nasce como Rascunho, já com um primeiro item de vidro.

**Por que P1**: sem orçamento não existe proposta, aprovação nem obra.

**Teste independente**: criar um orçamento com cliente e descrição e ver o status Rascunho e um item.

**Cenários de aceite**:

1. **Dado** "Novo orçamento", **quando** o administrador escolher o cliente e informar a descrição da obra, **então** o orçamento começa como Rascunho (CA-1).
2. **Dado** o formulário sem cliente ou sem descrição, **quando** o administrador tentar salvar, **então** vê "Escolha o cliente." ou "Informe a descrição da obra." (CA-1).

### Cenário 2: Montar os itens de vidro (Prioridade: P1)

**Por que P1**: os itens são o conteúdo e o valor do orçamento.

**Teste independente**: informar tipo de vidro, largura, altura e quantidade e conferir desenho, medidas e valor.

1. **Dado** um item de vidro, **quando** o administrador escolher o tipo de vidro e informar largura, altura (cm) e quantidade, **então** o sistema mostra o desenho proporcional da peça, as medidas e o valor do item (CA-2).
2. **Dado** o orçamento, **quando** o administrador tocar em "+ Adicionar item", **então** surge um novo item; ao tocar em "Remover" num item, o item sai; o último item não pode ser removido (CA-3).

### Cenário 3: Resumo com área, itens, instalação e total (Prioridade: P1)

**Por que P1**: é o valor que o cliente vê.

**Teste independente**: alterar largura, quantidade, tipo de vidro e percentual de instalação e ver o resumo mudar na hora.

1. **Dado** os itens, **quando** qualquer valor mudar, **então** o resumo mostra a área total, o valor dos itens, a instalação e o total, atualizados na hora (CA-4).

### Cenário 4: Rascunho salvo e uso offline (Prioridade: P1)

**Por que P1**: a medição acontece na casa do cliente, onde o sinal pode falhar (constituição, Princípio II).

**Teste independente**: com a rede desligada, criar e editar um orçamento, religar a rede e ver o orçamento no servidor com número.

1. **Dado** o rascunho, **quando** o administrador sair da tela, **então** o orçamento fica salvo (CA-5).
2. **Dado** o aparelho sem conexão, **quando** o administrador montar o orçamento, **então** o rascunho é guardado no aparelho e sincroniza depois (HU-22) (CA-6).

### Cenário 5: Número, validade e instalação percentual (Prioridade: P2)

**Por que P2**: completam o orçamento, mas o fluxo básico funciona com os padrões.

**Teste independente**: criar dois orçamentos e ver #0001 e #0002; mudar a instalação de 15% para 10% num deles.

1. **Dado** um orçamento novo sincronizado, **quando** o servidor o gravar, **então** recebe o próximo número sequencial no formato #0001 (FR-009).
2. **Dado** o rascunho, **quando** o administrador alterar o percentual de instalação ou a validade, **então** o resumo e a proposta usam os novos valores (FR-007 e FR-008).

### Casos de borda

- Cliente inativo ou removido: não aparece na escolha de novos orçamentos; um rascunho já ligado a ele mostra o nome com aviso "Cliente inativo" e pode ser salvo, mas não enviado até trocar o cliente.
- Tipo de vidro inativado depois de o item existir: o rascunho mostra o aviso "Material inativo. Escolha outro tipo de vidro." e a gravação é recusada até a troca.
- Largura, altura ou quantidade zeradas, negativas ou vazias: o campo mostra o erro, o valor do item não é calculado e o resumo ignora o item incompleto.
- Medidas com vírgula ("120,5"): aceitas como decimal; mais de uma casa decimal é arredondada para uma casa (HALF_UP) ao digitar.
- Duas pessoas ou dois aparelhos editando o mesmo rascunho: vale a última alteração, avisando o usuário (FR-015).
- Preço do material mudou depois da criação do rascunho: o rascunho passa a usar o novo preço ao salvar; depois de enviado, nunca mais muda (FR-011).
- Sem conexão e orçamento novo: o rascunho mostra "Sem número" e a marca "Aguardando sincronização" até o servidor numerar.
- Duplo toque em salvar ou perda de conexão no meio da sincronização: a gravação é idempotente pelo identificador local, sem duplicar o orçamento.
- Orçamento Enviado, Aprovado ou Recusado: abre somente para leitura; a edição é recusada pela API.

## Requisitos

### Requisitos funcionais

- **FR-001**: O sistema DEVE criar o orçamento com cliente e descrição da obra obrigatórios, no status Rascunho e com um item de vidro inicial (CA-1).
- **FR-002**: Cada item de vidro DEVE ter tipo de vidro, largura (cm), altura (cm) e quantidade, e DEVE mostrar o desenho proporcional da peça, as medidas e o valor do item (CA-2).
- **FR-003**: O sistema DEVE permitir adicionar e remover itens; o último item restante NÃO PODE ser removido (botão "Remover" oculto ou desabilitado e a API recusa orçamento sem item) (CA-3).
- **FR-004**: O resumo DEVE mostrar área total (m²), valor dos itens, instalação e total, recalculados a cada alteração, no aparelho, sem esperar o servidor (CA-4).
- **FR-005**: O rascunho DEVE ser salvo ao sair da tela e também automaticamente a cada pausa de edição, sem botão obrigatório de salvar (CA-5).
- **FR-006**: Sem conexão, o rascunho DEVE ser guardado no aparelho com identificador local e enviado à API automaticamente quando a conexão voltar, sem duplicar nem perder dados; a marca "Aguardando sincronização" aparece até a confirmação (CA-6).
- **FR-007**: A instalação DEVE ser calculada como percentual do valor dos itens. O padrão é 15% (parâmetro de configuração da API) e o administrador PODE alterá-lo em cada orçamento, de 0 a 100, com até duas casas decimais.
- **FR-008**: O orçamento DEVE ter validade em dias, com padrão de 15 (parâmetro de configuração) e alteração por orçamento de 1 a 90 dias; a data de validade é contada a partir do envio (HU-13).
- **FR-009**: O servidor DEVE numerar os orçamentos em sequência, no formato #0001, #0002, e nunca reutilizar um número; o número só existe depois de sincronizado.
- **FR-010**: O cálculo DEVE usar `BigDecimal` na API e decimal exato no app, com estas regras: área do item = largura x altura x quantidade / 10.000, arredondada a 4 casas (HALF_UP); valor do item = área x preço por m² arredondado a 2 casas (HALF_UP); instalação = soma dos itens x percentual / 100, arredondada a 2 casas (HALF_UP); total = itens + instalação. A área total é a soma das áreas dos itens, exibida com 2 casas (HALF_UP). Nenhum cálculo monetário usa `double` ou `float`.
- **FR-011**: Cada item DEVE guardar o nome do material e o preço por m² usados no cálculo (snapshot). No rascunho, ao salvar, o servidor recalcula com os preços vigentes; ao ser enviado (HU-13), o orçamento é congelado e seus valores NUNCA são recalculados por mudança de preço (HU-06 CA-4). Orçamento fora de Rascunho NÃO PODE ser editado.
- **FR-012**: Medidas DEVEM ser maiores que zero e no máximo 1.000,0 cm, com 1 casa decimal; quantidade é inteira de 1 a 999. Mensagens: "Informe a largura.", "Informe a altura.", "Informe a quantidade.".
- **FR-013**: A escolha de cliente DEVE listar só clientes ativos (HU-05); a de tipo de vidro, só materiais ativos da categoria vidro com unidade m² (HU-06).
- **FR-014**: Todas as rotas DEVEM exigir sessão de Administrador, usar `ApiResponse` e não registrar em log dados pessoais do cliente, descrição da obra ou valores.
- **FR-015**: Edição concorrente DEVE ser detectada por número de versão; em conflito, a API responde 409 e o app aplica "vale a última alteração" após avisar o usuário.
- **FR-016**: O servidor DEVE recalcular tudo ao gravar e é a fonte de verdade; se o resultado diferir do mostrado offline (preço atualizado), o app mostra os valores do servidor após sincronizar.

### Entidades principais

- **Orçamento**: número, cliente, descrição, status (Rascunho, Enviado, Aprovado, Recusado), percentual de instalação, validade em dias, totais (área, itens, instalação, total), versão, identificador local, instante de congelamento.
- **Item do orçamento**: posição, tipo (vidro ou esquadria), material usado, nome e preço por m² congelados, largura, altura, quantidade, área e valores. Itens de esquadria ganham dados próprios na HU-12.

## Critérios de sucesso

- **SC-001**: O resumo atualiza em até 200 ms depois de cada alteração de campo, inclusive offline.
- **SC-002**: 100% dos vetores de teste de cálculo (arquivo único compartilhado) produzem resultado idêntico na API e no app.
- **SC-003**: A tela do orçamento não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Um orçamento montado offline sincroniza sem perder nenhum item e sem duplicar o orçamento, mesmo se a sincronização for interrompida e repetida.
- **SC-005**: Depois do envio, nenhuma alteração de preço de material muda o valor do orçamento (0 diferenças nos testes).

## Premissas

- Decisões de negócio tomadas com a recomendação adotada (ver `analise.md`, Decisões tomadas): instalação de 15% alterável por orçamento, validade de 15 dias alterável por orçamento e numeração por sequência do servidor.
- Clientes (HU-05) e materiais com preço (HU-06) já existem; a calculadora (HU-10) entrega "Usar no orçamento" abrindo um novo orçamento com o item preenchido.
- Fila de sincronização, aviso "Sem conexão" e marca "Aguardando sincronização" são entregues na HU-22; aqui definimos o que é guardado e o contrato idempotente.
- Esquadria de alumínio é a HU-12; proposta e envio são a HU-13; a lista de orçamentos é a HU-15.
- Não há backup: rascunhos só existem no aparelho e no banco (decisão dos donos, constituição).

## Fora do escopo

- Desconto e condições de pagamento no orçamento.
- Duplicar orçamento e excluir rascunho.
- Itens de ferragem e acessório (só vidro e, na HU-12, esquadria).
