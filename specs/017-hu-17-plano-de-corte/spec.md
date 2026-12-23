# Especificação: HU-17 Gerar o plano de corte

**Branch**: `017-hu-17-plano-de-corte`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-17-plano-de-corte.md](../../HUs/HU-17-plano-de-corte.md)
**Módulo / Fase**: Produção / MVP

## Cenários de usuário e testes

### Cenário 1: Ver o plano de corte encaixado em barras de 6 m (Prioridade: P1)

O Administrador abre um orçamento Aprovado com esquadria, entra na aba "Plano de corte" e vê, por perfil, as peças com medida e ângulo distribuídas nas barras.

**Por que P1**: é a regra crítica de produção: um erro de medida ou de encaixe vira perfil cortado errado ou barra comprada a mais.

**Teste independente**: com o orçamento de referência (janela de 4 folhas, vão 200 x 120 cm, linha Suprema 25), abrir a aba e conferir folgas, total de perfil, barras, uso e sobra de cada barra.

**Cenários de aceite**:

1. **Dado** um orçamento Aprovado com esquadria, **quando** o administrador abrir a aba "Plano de corte", **então** vê as folgas da linha usada (trespasse e desconto) e o total de perfil em metros (CA-1).
2. **Dado** o plano, **quando** exibido, **então** as peças aparecem agrupadas por perfil (marco, travessa e montante da linha) (CA-2).
3. **Dado** cada perfil, **quando** exibido, **então** as peças são encaixadas em barras de 6 m, das maiores para as menores, e cada barra mostra o uso e a sobra em cm (CA-3).
4. **Dado** cada peça, **quando** exibida, **então** mostra nome, medida e ângulo (45° e 45° no marco com meia esquadria, 90° e 90° nas folhas) (CA-4).

### Cenário 2: Enviar o plano de corte para a serralheria (Prioridade: P1)

**Por que P1**: o plano só tem valor se chegar a quem corta.

**Teste independente**: tocar em "Enviar plano de corte", receber o PDF e ver o envio registrado.

1. **Dado** a aba, **quando** o administrador tocar em "Enviar plano de corte", **então** o plano é gerado em PDF e entregue (download ou compartilhamento) para a serralheria, e o envio fica registrado com data e hora (CA-5).
2. **Dado** o aparelho sem conexão, **quando** tocar em "Enviar plano de corte", **então** vê "Sem conexão. Conecte-se para enviar." (FR-012).

### Cenário 3: Ajustar a perda de serra e o tamanho da barra (Prioridade: P2)

**Por que P2**: os valores iniciais atendem; o ajuste só é necessário se a serralheria mudar de lâmina ou de barra.

**Teste independente**: alterar a perda de serra de 0,3 para 0,5 cm e ver o plano recalculado.

1. **Dado** o cartão "Parâmetros de corte" na aba, **quando** o administrador informar a perda de serra (0 a 1 cm) e o comprimento da barra (maior que zero) e salvar, **então** os planos passam a usar os novos valores (FR-007).

### Cenário 4: Orçamento sem plano possível (Prioridade: P2)

1. **Dado** um orçamento que não está Aprovado, **quando** o administrador tentar abrir o plano, **então** a aba não é oferecida e a API recusa o pedido (FR-001).
2. **Dado** um orçamento Aprovado só com vidros avulsos, **quando** abrir a aba, **então** vê "Este orçamento não tem esquadria de alumínio." (FR-001).

### Casos de borda

- Peça maior que a barra (por exemplo, vão de 7 m): fica fora das barras, o plano mostra "Peça de 700,0 cm maior que a barra de 600,0 cm" e o envio fica bloqueado (FR-008).
- Duas peças que somadas dão exatamente a barra (300 e 300) mas não cabem por causa da perda de serra: vão para barras separadas (FR-004).
- Peças de itens diferentes com o mesmo perfil e a mesma cor: compartilham barras; cores diferentes nunca compartilham (FR-014).
- Item com quantidade maior que 1: as quantidades da lista de corte da HU-12 já são totais (por unidade vezes a quantidade do item) e NÃO são multiplicadas de novo (FR-014).
- Empate de medidas na ordenação: desempate estável pela ordem do item e da peça, para o plano ser sempre o mesmo (FR-010).
- Linha com perda de serra zero: o uso é a soma simples das medidas.
- Duplo toque em "Enviar plano de corte": um único envio registrado.
- Várias linhas de alumínio no mesmo orçamento: cada linha mostra as suas folgas e os seus perfis.

## Requisitos

### Requisitos funcionais

- **FR-001**: A aba "Plano de corte" DEVE existir somente para orçamento com status Aprovado e ao menos um item de esquadria. Para outro status a API DEVE responder 422 "O plano de corte só é gerado para orçamento Aprovado."; sem esquadria, 422 "Este orçamento não tem esquadria de alumínio." Decisão: o plano não é gerado em Rascunho (CA-1).
- **FR-002**: O plano DEVE mostrar, por linha de alumínio usada, o trespasse e o desconto de altura (os valores guardados no item de esquadria, HU-12), e o total de perfil em metros (soma de quantidade vezes medida de todas as peças, sem perda de serra, 2 casas decimais) (CA-1).
- **FR-003**: As peças DEVEM ser agrupadas por perfil (Marco, Travessa e Montante da linha) e por cor, lidas da lista de corte gravada pela HU-12 em cada item de esquadria (peça, perfil, quantidade total, medida e ângulo), com a cor do item (CA-2).
- **FR-004**: Em cada grupo, as peças DEVEM ser encaixadas em barras pelo método first-fit decrescente: ordenar da maior para a menor medida e colocar cada peça na primeira barra em que cabe, abrindo nova barra se não couber. Uma barra com peças usa a soma das medidas mais a perda de serra multiplicada pelo número de peças menos um; a peça só cabe se esse uso não passar do comprimento da barra. Cada barra mostra o uso e a sobra em cm, e o grupo mostra o número de barras (CA-3).
- **FR-005**: Cada peça DEVE mostrar nome, medida (cm) e ângulo, com os ângulos fornecidos pela lista de corte da HU-12: 45° / 45° no marco com meia esquadria e 90° / 90° nas folhas (CA-4).
- **FR-006**: Todo cálculo DEVE usar `BigDecimal`; medidas em cm com 1 casa decimal e metros com 2 casas, `HALF_UP`. Nunca `double` ou `float` (SC-005).
- **FR-007**: O comprimento da barra (padrão 600 cm) e a perda de serra (padrão 0,3 cm) DEVEM ser parâmetros gravados no banco, editáveis na aba, e nunca fixos no código. Perda de serra de 0 a 1 cm com uma casa decimal; barra maior que zero e até 1.200 cm.
- **FR-008**: Peça maior que a barra DEVE ser listada à parte com aviso e DEVE bloquear o envio.
- **FR-009**: "Enviar plano de corte" DEVE gerar o PDF do plano, com logo e dados da Arte Vidros, número do orçamento, cliente, folgas, barras, peças e ângulos, entregá-lo por download ou compartilhamento e registrar o envio com data e hora (CA-5).
- **FR-010**: O plano DEVE ser determinístico: o mesmo orçamento e os mesmos parâmetros geram sempre as mesmas barras, com desempate pela ordem do item e da peça.
- **FR-011**: O plano DEVE ser recalculado a cada abertura a partir dos itens atuais do orçamento e dos parâmetros vigentes; não é guardado.
- **FR-012**: Geração do PDF, envio e salvamento dos parâmetros exigem conexão; sem conexão a tela DEVE avisar e manter o que foi digitado (HU-22).
- **FR-013**: Toda rota DEVE exigir sessão de Administrador; textos, PDF e tela em português do Brasil, medidas em cm com vírgula decimal, sem emoji.
- **FR-014**: Peças de itens diferentes com o mesmo perfil e a mesma cor DEVEM compartilhar barras; a quantidade de cada linha de corte já é total e NÃO DEVE ser multiplicada outra vez.
- **FR-015**: A aba DEVE mostrar o histórico de envios do plano (data, hora).

### Entidades principais

- **Parâmetros de produção**: registro único com comprimento da barra e perda de serra.
- **Envio do plano de corte**: orçamento, usuário, data e hora.
- **Barra e peça (calculadas)**: resultado do encaixe, não guardado.

## Critérios de sucesso

- **SC-001**: A aba abre em até 2 segundos para um orçamento de até 20 itens de esquadria em rede 4G comum.
- **SC-002**: 100% dos casos do conjunto de testes do encaixe (referência de 4 folhas com 5 barras, divisão em barras separadas por perda de serra, peça maior que a barra, empates) conferem com o resultado esperado.
- **SC-003**: A aba não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Em toda barra, uso mais sobra é igual ao comprimento da barra, e o PDF mostra as mesmas barras e peças da tela.
- **SC-005**: Nenhum cálculo usa `double` ou `float` (verificado por teste de arquitetura).

## Premissas

- A lista de corte por item (peça, perfil, quantidade total, medida e ângulo) já está gravada pela HU-12 em `orcamento_item_cortes`; esta HU não recalcula folha nem marco, apenas encaixa as peças em barras.
- Orçamento Aprovado é final e congelado (HU-11 e HU-15); o plano é montado a cada abertura a partir dessa lista e dos parâmetros vigentes de barra e perda de serra.
- O PDF segue a HU-13 (Apache PDFBox 3); a serralheria recebe o arquivo pelo aparelho (download ou compartilhamento), sem cadastro de destinatário e sem guardar o arquivo.
- A perda de serra de 0,3 cm (3 mm) é o valor inicial recomendado; a serralheria real pode pedir outro, ajustável sem mudar código.
- Não há backup: envios existem só no banco (decisão dos donos).

## Fora do escopo

- Otimização para aproveitar sobras entre obras diferentes.
- Plano de corte de chapas de vidro.
- Estoque de barras e sobras reutilizáveis (HU-25).
- Cadastro de serralheria como destinatário.
