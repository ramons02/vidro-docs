# Especificação: HU-16 Gerar o projeto para têmpera

**Branch**: `016-hu-16-projeto-para-tempera`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-16-projeto-para-tempera.md](../../HUs/HU-16-projeto-para-tempera.md)
**Módulo / Fase**: Produção / MVP

## Cenários de usuário e testes

### Cenário 1: Ver a lista de vidros para a beneficiadora (Prioridade: P1)

O Administrador abre um orçamento Aprovado, entra na aba "Projeto p/ têmpera" e vê todos os vidros temperados com a medida exata de cada peça.

**Por que P1**: um erro de medida no vidro temperado não tem conserto, porque a peça não pode ser cortada depois da têmpera; é a regra crítica desta HU.

**Teste independente**: com um orçamento Aprovado contendo uma esquadria de 4 folhas e um vidro avulso, abrir a aba e conferir peça, quantidade, medida (largura por altura), espessura, tipo, lapidação, furos, área total e fornecedor.

**Cenários de aceite**:

1. **Dado** um orçamento Aprovado, **quando** o administrador abrir a aba "Projeto p/ têmpera", **então** vê a lista de vidros com peça, quantidade, medida (largura por altura) e espessura (CA-1).
2. **Dado** a lista, **quando** exibida, **então** mostra o tipo de vidro, a lapidação, os furos, a área total em m² e o fornecedor (CA-2).
3. **Dado** um orçamento que ainda não está Aprovado, **quando** o administrador tentar abrir a aba, **então** a aba não é oferecida e a API recusa o pedido (FR-001).
4. **Dado** um orçamento Aprovado cujos dados usados pelo projeto mudaram (fornecedor do material, folgas de vidro atualizadas pela ação própria), **quando** o administrador abrir ou recarregar a aba, **então** a lista reflete os dados atuais (CA-4). Os itens do orçamento Aprovado não mudam (HU-11 e HU-15); a lista é sempre montada de novo a cada abertura.

### Cenário 2: Informar lapidação e furos de cada vidro (Prioridade: P1)

**Por que P1**: sem lapidação e furos o projeto técnico enviado à beneficiadora fica incompleto.

**Teste independente**: na aba, alterar a lapidação de um item para "Polida" e informar 2 furos de 12 mm; recarregar e ver os valores mantidos.

1. **Dado** a lista, **quando** o administrador escolher a lapidação (Reta, Polida ou Bisote) e a quantidade e o diâmetro dos furos de um item e salvar, **então** o projeto mostra esses dados e os mantém ao recarregar (CA-2).
2. **Dado** um item novo, **quando** a lista abrir, **então** a lapidação inicial é "Reta" e os furos são "Sem furos".

### Cenário 3: Enviar o projeto à beneficiadora (Prioridade: P1)

**Por que P1**: é o objetivo da HU: pedir o vidro temperado sem erro.

**Teste independente**: tocar em "Enviar para a têmpera", gerar o PDF e compartilhar por WhatsApp; conferir o registro do envio na aba.

1. **Dado** a aba com a lista completa, **quando** o administrador tocar em "Enviar para a têmpera" e escolher PDF ou WhatsApp, **então** o projeto técnico do fornecedor escolhido é gerado em PDF e entregue pelo canal escolhido, e o envio fica registrado com data e hora (CA-3).
2. **Dado** o aparelho sem conexão, **quando** o administrador tocar em "Enviar para a têmpera", **então** vê "Sem conexão. Conecte-se para enviar." e nada do que foi preenchido se perde (FR-011).

### Cenário 4: Configurar as folgas de vidro da linha (Prioridade: P1)

**Por que P1**: a medida do vidro depende dessas folgas; sem elas o cálculo não pode ser feito.

**Teste independente**: na configuração de linhas (HU-07), informar as folgas de vidro de uma linha e ver a lista da esquadria usar os novos valores.

1. **Dado** a configuração de uma linha de alumínio, **quando** o administrador informar o desconto de vidro na largura e na altura da folha (cm, não negativos, uma casa decimal) e salvar, **então** o projeto para têmpera passa a usar esses valores (FR-004).
2. **Dado** uma esquadria cuja linha não tem folgas de vidro informadas, **quando** a aba abrir, **então** o item aparece com o aviso "Informe as folgas de vidro da linha X" e o envio fica bloqueado (FR-004).

### Casos de borda

- Orçamento Aprovado sem nenhum vidro temperado: a aba mostra "Este orçamento não tem vidro temperado." e o envio fica desabilitado.
- Item de vidro não temperado (comum, espelho): não entra na lista; a aba informa quantos itens ficaram de fora.
- Material de vidro sem fornecedor: o item aparece no grupo "Sem fornecedor"; o PDF pode ser gerado, o envio por WhatsApp não (sem destinatário).
- Vários fornecedores no mesmo orçamento: a lista é agrupada por fornecedor e cada envio leva só o grupo escolhido.
- Medida de vidro zero ou negativa (folga maior que a folha): o item é apontado com erro "Folga maior que a folha" e não entra no PDF.
- Quantidade do item maior que 1: a quantidade de peças é folhas da tipologia vezes a quantidade do item.
- Folgas da linha alteradas na configuração depois da primeira abertura: a lista continua com as folgas guardadas; o botão "Atualizar folgas da linha" aplica as novas, enquanto não houver envio registrado (FR-015).
- Duplo toque em "Enviar para a têmpera": um único envio registrado (botão desabilitado durante o processamento).
- Aparelho no meio do envio por WhatsApp sem conexão: o registro de envio só é gravado após a API confirmar.

## Requisitos

### Requisitos funcionais

- **FR-001**: A aba "Projeto p/ têmpera" DEVE existir somente para orçamento com status Aprovado; para outros status a API DEVE responder 422 "O projeto para têmpera só é gerado para orçamento Aprovado." (CA-1).
- **FR-002**: A lista DEVE trazer, por peça: nome, quantidade, medida (largura por altura, em cm) e espessura (mm). Em item de vidro avulso a medida é a do item; em esquadria é a medida do vidro por folha (CA-1).
- **FR-003**: A medida do vidro da esquadria DEVE ser calculada por folha como: largura do vidro = largura da folha menos o desconto de vidro na largura; altura do vidro = altura da folha menos o desconto de vidro na altura. A folha vem do `CalculoEsquadria` da HU-12 (largura do vão dividida pelo número de folhas mais o trespasse; altura do vão menos o desconto de altura), alimentado pelos parâmetros guardados no item (número de folhas, trespasse e desconto), nunca pelos da linha atual. Quantidade de peças = folhas da tipologia vezes a quantidade do item (CA-1).
- **FR-004**: Cada linha de alumínio DEVE ter dois parâmetros novos, "desconto de vidro na largura" e "desconto de vidro na altura" (cm, maiores ou iguais a zero, uma casa decimal), editados na configuração de linhas (HU-07). Nunca ficam fixos no código. Linha sem os dois valores DEVE bloquear o cálculo dos vidros da esquadria, com o aviso "Informe as folgas de vidro da linha X." e bloqueio do envio. Os valores do protótipo (6 cm e 7 cm) são apenas exemplo de carga de teste.
- **FR-005**: Todo cálculo DEVE usar `BigDecimal`. Medidas em cm com uma casa decimal (1 mm), arredondamento `HALF_UP`, aplicado uma única vez no fim de cada medida. Área de cada peça = largura x altura x quantidade / 10.000 (m²); a área total é a soma das áreas exatas, arredondada a 2 casas `HALF_UP` só na exibição e no total (SC-002).
- **FR-006**: O administrador DEVE poder informar, por item da lista, a lapidação (Reta, Polida ou Bisote; padrão Reta), a quantidade de furos (padrão 0) e o diâmetro dos furos em mm (obrigatório quando há furos), mais uma observação opcional de até 200 caracteres. Os dados ficam salvos por item do orçamento (CA-2).
- **FR-007**: Só entram na lista os vidros cujo material está marcado como temperado. O cadastro de materiais (HU-06) ganha, para a categoria Vidro, a espessura em mm (2 a 30) e o indicador "Temperado". Os vidros não temperados DEVEM ser contados e informados em um aviso na aba (CA-1).
- **FR-008**: A lista DEVE ser agrupada pelo fornecedor do material (HU-21), com a área total por fornecedor e a área total geral. Item sem fornecedor DEVE aparecer no grupo "Sem fornecedor" (CA-2).
- **FR-009**: "Enviar para a têmpera" DEVE gerar o PDF do projeto técnico do fornecedor escolhido, com logo e dados da Arte Vidros, número do orçamento, cliente, lista de peças, lapidação, furos, área e observações, e entregá-lo por download/compartilhamento do arquivo ou por WhatsApp com mensagem pronta para o número do fornecedor. O envio DEVE ser registrado com data, hora, canal e fornecedor (CA-3).
- **FR-010**: A lista DEVE ser recalculada a cada abertura a partir dos itens do orçamento e dos dados atuais de material e fornecedor, sem cópia da lista; a lapidação, os furos e as folgas guardadas permanecem ligados ao item (CA-4).
- **FR-011**: A geração do PDF, o envio e o registro exigem conexão; sem conexão a tela DEVE avisar e manter os dados digitados (HU-22).
- **FR-012**: Toda rota DEVE exigir sessão de Administrador. O nome e o telefone do cliente só aparecem no PDF e NUNCA em log (LGPD, constituição V).
- **FR-013**: Textos, PDF e tela DEVEM estar em português do Brasil: medidas em cm com vírgula decimal, áreas em m², datas dd/mm/aaaa, sem emoji.
- **FR-014**: A aba DEVE mostrar o histórico dos envios (data, hora, canal e fornecedor) do orçamento.
- **FR-015**: Para não alterar projeto já aberto quando a linha mudar (HU-07, critério 4), as folgas de vidro DEVEM ser guardadas por item de esquadria na primeira abertura em que a linha as tiver; as aberturas seguintes usam os valores guardados. A ação "Atualizar folgas da linha" copia os valores atuais da linha e só é permitida enquanto não houver envio registrado (409 "Há envio registrado; as folgas não podem mais ser atualizadas.").

### Entidades principais

- **Item do projeto para têmpera**: lapidação, furos, diâmetro, observação e folgas de vidro guardadas de um item do orçamento (um registro por item de vidro temperado).
- **Envio para a têmpera**: registro de cada envio (orçamento, fornecedor, canal, data e hora, usuário).
- **Linha de alumínio (HU-07)**: ganha os descontos de vidro na largura e na altura.
- **Peça de vidro (calculada)**: resultado do cálculo, não guardado no banco.

## Critérios de sucesso

- **SC-001**: A aba abre em até 2 segundos com um orçamento de até 20 itens em rede 4G comum.
- **SC-002**: 100% dos casos do conjunto de testes de cálculo (esquadrias de 1, 2, 3 e 4 folhas, divisões não exatas, folgas zero, vidro avulso) conferem ao milímetro com o resultado esperado.
- **SC-003**: A aba e o formulário de lapidação não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: A área total do PDF é igual à da tela e todas as peças da tela aparecem no PDF.
- **SC-005**: Nenhum cálculo de medida ou área usa `double` ou `float` (verificado por teste de arquitetura).
- **SC-006**: Em 100% dos testes, alterar as folgas de uma linha depois da primeira abertura não muda nenhum projeto já aberto até a ação "Atualizar folgas da linha".

## Premissas

- O orçamento Aprovado é final e seus itens estão congelados (HU-11 e HU-15, FR-006); por isso o CA-4 se cumpre pela montagem da lista a cada abertura, que reflete material, fornecedor e folgas.
- A HU-12 expõe o `CalculoEsquadria` (classe pura) e guarda no item o número de folhas, o trespasse e o desconto de altura; esta HU reutiliza esse cálculo e não o duplica.
- O cadastro de materiais (HU-06) não tem espessura nem indicador de temperado; esta HU os acrescenta. O vínculo do material com o fornecedor vem da HU-21 (`materiais.fornecedor_id`).
- O PDF segue a HU-13 (Apache PDFBox 3) e o WhatsApp usa link `wa.me`, que não anexa arquivo; por isso a entrega é por download ou compartilhamento do arquivo, e a API não guarda o PDF.
- Os valores reais de folga de vidro por linha serão informados pelos donos na configuração de linhas; até lá a esquadria fica bloqueada para envio, o que é intencional.
- Não há backup: o histórico de envios existe só no banco (decisão dos donos, constituição).

## Fora do escopo

- Pedido de compra ao fornecedor com controle de recebimento.
- Têmpera de vidros fora de orçamento aprovado.
- Desenho técnico com cotas e furos posicionados (só quantidade e diâmetro).
- Controle de prazo e retorno da beneficiadora.
