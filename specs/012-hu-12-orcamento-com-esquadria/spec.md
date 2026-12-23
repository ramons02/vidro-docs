# Especificação: HU-12 Montar orçamento com esquadria de alumínio

**Branch**: `012-hu-12-orcamento-com-esquadria`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-12-orcamento-com-esquadria.md](../../HUs/HU-12-orcamento-com-esquadria.md)
**Módulo / Fase**: Esquadrias / MVP

## Cenários de usuário e testes

### Cenário 1: Escolher a esquadria de alumínio no item (Prioridade: P1)

No orçamento (HU-11), o Administrador troca o tipo do item para "Esquadria de alumínio" e preenche tipologia, linha do perfil, cor, tipo de vidro, largura, altura e quantidade.

**Por que P1**: sem escolher a esquadria não há lista de corte nem valor de perfil.

**Teste independente**: abrir um orçamento, mudar o item para esquadria e ver os campos novos.

**Cenários de aceite**:

1. **Dado** um item, **quando** o administrador escolher "Esquadria de alumínio", **então** aparecem os campos de tipologia, linha do perfil, cor e tipo de vidro, além de largura, altura e quantidade (CA-1).

### Cenário 2: Lista de corte com ângulos (Prioridade: P1)

**Por que P1**: a lista de corte é o que vira peça cortada; erro aqui é prejuízo direto (constituição, Princípio IV).

**Teste independente**: Janela 4 folhas, linha Suprema 25, vão 200 por 120 cm: conferir cada linha da lista contra o vetor de teste.

1. **Dado** a esquadria, **quando** o administrador informar o vão, **então** o sistema mostra a lista de corte com peça, quantidade, medida e ângulo (CA-2).
2. **Dado** a lista de corte, **quando** calculada, **então** o marco sai em meia esquadria (45° e 45°) e as folhas em corte reto (90° e 90°), conforme a tipologia (CA-3).

### Cenário 3: Metros de perfil e valor do item (Prioridade: P1)

**Por que P1**: o valor da esquadria é o que entra na proposta.

**Teste independente**: com o vetor do Cenário 2, conferir 19,92 m de perfil e o valor do item.

1. **Dado** a esquadria, **quando** calculada, **então** o sistema mostra o total de metros de perfil, a linha e a cor (CA-4).
2. **Dado** o item de esquadria, **quando** calculado, **então** o valor é o do vidro mais o do perfil (metros de perfil vezes o preço por metro da linha) (CA-5).

### Cenário 4: Trocar a linha de uma tipologia (Prioridade: P2)

**Por que P2**: o cálculo básico funciona sem isso, mas a troca de linha é comum na negociação.

**Teste independente**: com a esquadria calculada, trocar Suprema 25 por Gold 30 e ver medidas e valor mudarem.

1. **Dado** uma tipologia usada, **quando** o administrador mudar a linha, **então** trespasse e desconto passam a ser os da nova linha, e a lista de corte e o valor são recalculados (CA-6).

### Cenário 5: Uso offline (Prioridade: P2)

**Por que P2**: constituição exige a visita técnica sem conexão, mas a esquadria depende dos dados já guardados no aparelho.

**Teste independente**: depois de abrir o app online uma vez, desligar a rede e montar uma esquadria.

1. **Dado** o aparelho sem conexão, **quando** o administrador montar um item de esquadria, **então** a lista de corte e o valor são calculados no aparelho com os parâmetros guardados e o rascunho sincroniza depois (FR-014).

### Casos de borda

- Altura menor ou igual ao desconto da linha (por exemplo 4 cm com desconto 4 cm): a medida do montante seria zero ou negativa; mostrar "A altura deve ser maior que o desconto da linha (4 cm)." e não calcular o item.
- Largura dividida pelo número de folhas com dízima (100 cm em 3 folhas): a medida da travessa é arredondada a 1 casa, HALF_UP (33,333 mais trespasse vira 36,3).
- Tipologia de 1 folha (maxim-ar): a travessa mede a largura mais o trespasse; 2 travessas e 2 montantes.
- Tipologia sem meia esquadria: o marco sai em 90° e 90°.
- Linha ou tipologia inativada depois: o rascunho mostra "Linha inativa. Escolha outra linha." e recusa a gravação até a troca; orçamento já enviado não muda (snapshot).
- Tipologia que não é de alumínio: não aparece na escolha da esquadria.
- Quantidade maior que 1: a lista mostra a quantidade total de peças (por unidade vezes a quantidade do item).
- Trocar o item de esquadria para vidro: os campos de esquadria são descartados e a lista de corte some.
- Preço da linha ou descontos alterados depois do envio: o orçamento enviado ou aprovado não muda.

## Requisitos

### Requisitos funcionais

- **FR-001**: O item de orçamento DEVE aceitar o tipo "Esquadria de alumínio" e exibir tipologia (somente categoria Alumínio e ativa), linha do perfil (ativa), cor, tipo de vidro, largura, altura e quantidade (CA-1).
- **FR-002**: Com o vão informado, o sistema DEVE montar a lista de corte com peça, perfil, quantidade, medida (cm) e ângulo, atualizada na hora (CA-2).
- **FR-003**: O marco DEVE ter 2 peças com a medida da largura e 2 com a da altura, em 45° e 45° quando a tipologia marca "meia esquadria" e em 90° e 90° quando não marca; as folhas DEVEM sair em 90° e 90° (CA-3).
- **FR-004**: Para uma tipologia de n folhas, o sistema DEVE gerar 2n travessas de medida largura dividida por n mais o trespasse, e 2n montantes de medida altura menos o desconto na altura da folha. Quantidades da lista multiplicadas pela quantidade do item.
- **FR-005**: O sistema DEVE mostrar o total de metros de perfil (soma de quantidade vezes medida das peças, em metros), a linha e a cor (CA-4).
- **FR-006**: O valor do item de esquadria DEVE ser o valor do vidro mais o valor do perfil, onde vidro = área do vão x preço por m² (regra da HU-11) e perfil = metros de perfil x preço por metro da linha (CA-5).
- **FR-007**: Ao trocar a linha, trespasse, desconto e preço por metro DEVEM passar a ser os da nova linha e a lista de corte e o valor DEVEM ser recalculados (CA-6). Regra de precedência: os valores de trespasse e desconto gravados na tipologia (tipologia própria, HU-09) valem só quando a linha escolhida é a linha da própria tipologia; na biblioteca de alumínio esses valores são nulos e valem os da linha escolhida; com outra linha, valem sempre os da linha.
- **FR-008**: Trespasse, desconto, preço por metro, número de folhas e meia esquadria DEVEM vir sempre do cadastro (linha e tipologia), parametrizados, nunca fixos no código.
- **FR-009**: O cálculo DEVE usar `BigDecimal` na API e decimal exato no app. Medida de peça: (largura / n, escala 6, HALF_UP) mais trespasse, arredondada a 1 casa HALF_UP; altura menos desconto, 1 casa HALF_UP. Metros de perfil exatos com 3 casas e exibidos com 2 (HALF_UP). Valor do perfil: metros x preço por metro, 2 casas HALF_UP. Valor do item: valor do vidro mais valor do perfil.
- **FR-010**: O item DEVE guardar, como snapshot, nome e preço por metro da linha, trespasse, desconto, número de folhas, indicador de meia esquadria, cor, nome da tipologia e a lista de corte calculada; orçamento enviado ou aprovado NÃO PODE ser recalculado por mudança de linha ou de tipologia.
- **FR-011**: O sistema DEVE recusar vão em que a altura da folha (altura menos desconto) ou a travessa seja menor ou igual a zero, com a mensagem "A altura deve ser maior que o desconto da linha (N cm).".
- **FR-012**: A cor DEVE ser escolhida de uma lista de cores cadastrada no sistema (inicial: Branco, Preto, Bronze e Natural anodizado), sem preço por cor.
- **FR-013**: A API DEVE rejeitar linha ou tipologia inativa ou inexistente, e tipologia de outra categoria, com 422.
- **FR-014**: O cálculo da esquadria DEVE funcionar offline no app com linhas, tipologias, cores e vidros guardados no aparelho; o servidor recalcula ao sincronizar e prevalece.
- **FR-015**: Todas as rotas DEVEM exigir Administrador, usar `ApiResponse` e não registrar medidas, valores nem dados do cliente em log.
- **FR-016**: Os cálculos de esquadria DEVEM ter testes automatizados escritos antes da implementação, com um arquivo único de vetores usado na API e no app, e a mudança de fórmula ou de parâmetro DEVE atualizar os testes na mesma entrega.

### Entidades principais

- **Item de esquadria**: complementa o item do orçamento (HU-11) com tipologia, linha, cor, número de folhas, meia esquadria, parâmetros congelados, metros de perfil e valor do perfil.
- **Corte**: linha da lista de corte (peça, perfil, quantidade total, medida em cm, ângulo 45 ou 90) guardada por item.
- **Cor de alumínio**: nome da cor disponível para esquadrias.

## Critérios de sucesso

- **SC-001**: 100% dos vetores de cálculo de esquadria (lista de corte, metros, valor) passam na API e no app com resultado idêntico.
- **SC-002**: A lista de corte e o valor atualizam em até 200 ms depois de cada alteração, inclusive offline.
- **SC-003**: A tela do item de esquadria não tem rolagem horizontal em 320, 390 e 820 px, e a tabela de corte é legível em 320 px.
- **SC-004**: Depois do envio, nenhuma mudança de linha, desconto ou preço altera um orçamento (0 diferenças nos testes).
- **SC-005**: Nenhum valor de trespasse, desconto ou preço por metro está escrito fixo no código de produção (varredura por teste).

## Premissas

- Linhas de alumínio (HU-07) e tipologias (HU-08 e HU-09) existem com os campos assumidos (ver `analise.md`); os valores de exemplo (Suprema 25, Gold 30, Linha 32 Pesada) são fictícios do protótipo, e os reais serão informados pelos donos.
- O vidro da esquadria é cobrado pela área do vão (largura x altura x quantidade), como no protótipo; o plano de vidro por folha é assunto do projeto para têmpera (HU-16).
- A HU-17 (plano de corte) consome a lista de corte gravada aqui e faz o encaixe em barras de 6 m.
- Cor não altera preço (fora do escopo da HU-07).
- Não há backup: dados só no aparelho e no banco (decisão dos donos, constituição).

## Fora do escopo

- Esquadrias com formatos especiais (arco, veneziana com bandô).
- Preço diferente por cor.
- Encaixe em barras de 6 m (HU-17).
- Ferragens e acessórios da esquadria.
