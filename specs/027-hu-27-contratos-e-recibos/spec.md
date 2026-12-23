# Especificação: HU-27 Gerar contratos e recibos

**Branch**: `027-hu-27-contratos-e-recibos`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-27-contratos-e-recibos.md](../../HUs/HU-27-contratos-e-recibos.md)
**Módulo / Fase**: Documentos / F2

## Cenários de usuário e testes

### Cenário 1: Gerar o contrato a partir do orçamento aprovado (Prioridade: P1)

O Administrador abre Contratos e recibos, escolhe um orçamento Aprovado e vê o contrato preenchido com contratada, contratante, objeto, valor, prazo e garantia.

**Por que P1**: formalizar o serviço é o objetivo principal da HU.

**Teste independente**: com um orçamento Aprovado, gerar o contrato e conferir cada campo preenchido, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** um orçamento Aprovado, **quando** o administrador abrir Contratos e recibos, **então** vê o contrato preenchido com contratada, contratante, objeto, valor, prazo e garantia (CA-1).
2. **Dado** o formulário de geração, **quando** o administrador alterar a entrada, o prazo ou a garantia antes de gerar, **então** o contrato usa os valores informados e o valor da entrada e do restante são recalculados (FR-003).
3. **Dado** um orçamento que já tem contrato, **quando** o administrador gerar de novo, **então** o contrato anterior é substituído pelo novo (FR-004).

### Cenário 2: Gerar o recibo de um pagamento (Prioridade: P1)

**Por que P1**: comprovar os pagamentos recebidos é a segunda metade da HU.

**Teste independente**: na aba Recibo, gerar o recibo da entrada e ver nome do cliente, valor e referência ao orçamento.

1. **Dado** a tela, **quando** o administrador trocar para a aba Recibo, **então** vê o recibo com o nome do cliente, o valor recebido e a referência ao orçamento (CA-2).
2. **Dado** o primeiro recibo de um orçamento, **quando** a aba abrir, **então** o valor vem sugerido com a entrada (valor total vezes o percentual de entrada) e pode ser alterado (FR-006).
3. **Dado** um valor que faria a soma dos recibos passar do valor do orçamento, **quando** o administrador tentar salvar, **então** vê "A soma dos recibos não pode passar do valor do orçamento." (FR-006).

### Cenário 3: Gerar o PDF do documento (Prioridade: P1)

1. **Dado** o contrato ou o recibo, **quando** o administrador tocar em "Gerar PDF", **então** o sistema gera o arquivo com a logo da Arte Vidros e o baixa (CA-3).

**Por que P1**: é o documento que vai ao cliente.

**Teste independente**: gerar o PDF de um contrato e de um recibo e abrir os dois.

### Cenário 4: Enviar o documento por WhatsApp (Prioridade: P2)

**Por que P2**: o PDF já resolve; o envio poupa passos.

**Teste independente**: tocar em "Enviar por WhatsApp" em um aparelho com WhatsApp e em um desktop.

1. **Dado** o documento, **quando** o administrador tocar em "Enviar por WhatsApp", **então** abre a conversa com o cliente com o documento (CA-4): no celular e no tablet pelo compartilhamento do aparelho, com o PDF anexado; onde isso não existir, o PDF é baixado e a conversa é aberta pelo link do WhatsApp com o telefone do cliente e uma mensagem curta (FR-009).
2. **Dado** um cliente sem telefone cadastrado, **quando** o administrador tocar em enviar, **então** o PDF é baixado e aparece "Cliente sem telefone cadastrado. Anexe o PDF manualmente." (FR-009).

### Cenário 5: Editar o modelo de contrato (Prioridade: P2)

**Por que P2**: o texto precisa poder ser ajustado pelos donos sem depender de alteração no sistema.

**Teste independente**: editar uma cláusula, salvar e gerar um novo contrato com o texto novo, conferindo que um contrato antigo não mudou.

1. **Dado** o modelo de contrato, **quando** o administrador editar as cláusulas e salvar, **então** os próximos contratos usam o texto novo (CA-5).
2. **Dado** contratos já gerados, **quando** o modelo for alterado, **então** eles continuam com o texto de quando foram gerados (FR-010).
3. **Dado** o modelo com um campo desconhecido (por exemplo `{{xyz}}`), **quando** o administrador salvar, **então** vê "Campo desconhecido: {{xyz}}." (FR-011).
4. **Dado** o modelo de exemplo ainda não revisado, **quando** a tela de edição abrir, **então** mostra o aviso "Modelo de exemplo. Revise as cláusulas antes de usar." (FR-012).

### Casos de borda

- Orçamento que não está Aprovado: contrato e recibo não são gerados; a API responde "Contrato e recibo só podem ser gerados para orçamento aprovado." (FR-002).
- Entrada fora de 0 a 100, prazo fora de 1 a 365 dias úteis ou garantia fora de 0 a 120 meses: recusados com mensagem do campo (FR-003).
- Entrada de 0%: o contrato mostra restante igual ao valor total e entrada R$ 0,00.
- Arredondamento: a entrada é arredondada a 2 casas e o restante é o total menos a entrada, para somar sempre o total exato (FR-014).
- Recibo cancelado: sai da soma dos recibos; o número não é reaproveitado (FR-007).
- Cliente sem telefone ou nome muito longo: o PDF quebra a linha sem cortar texto (FR-008).
- Sem conexão: a tela mostra "Sem conexão. Contratos e recibos exigem conexão." e desabilita gerar, PDF e envio (FR-015).
- Toque duplo em "Gerar" ou "Salvar": o pedido é enviado uma única vez.
- Texto do modelo vazio ou com mais de 20.000 caracteres: recusado (FR-011).

## Requisitos

### Requisitos funcionais

- **FR-001**: O sistema DEVE gerar o contrato de um orçamento Aprovado usando o modelo vigente, preenchendo contratada, contratante, objeto, valor, prazo e garantia (CA-1).
- **FR-002**: O contrato e o recibo DEVEM ser gerados somente para orçamento Aprovado.
- **FR-003**: Ao gerar, o administrador DEVE poder ajustar o percentual de entrada (0 a 100), o prazo em dias úteis (1 a 365) e a garantia em meses (0 a 120), que vêm preenchidos com os padrões do modelo. Valores padrão iniciais: 50%, 15 dias úteis e 12 meses, tratados como exemplos editáveis no modelo, não como regra fixa.
- **FR-004**: O contrato DEVE ser gravado com o texto já preenchido (cópia do momento da geração); cada orçamento tem um contrato vigente; gerar de novo substitui o anterior (exclusão lógica do anterior).
- **FR-005**: O recibo DEVE trazer número sequencial, nome do cliente, valor recebido, data do recebimento, referência (texto curto, por exemplo "entrada de 50%") e o número do orçamento (CA-2).
- **FR-006**: O valor do recibo DEVE vir sugerido (primeiro recibo: valor da entrada do contrato, ou 50% do orçamento se ainda não houver contrato; depois: saldo ainda sem recibo), ser maior que zero e a soma dos recibos ativos de um orçamento NÃO PODE passar do valor do orçamento.
- **FR-007**: O recibo DEVE poder ser cancelado e reativado (exclusão lógica); recibo cancelado não entra na soma e seu número não é reaproveitado. Recibos não são editados.
- **FR-008**: O sistema DEVE gerar o PDF do contrato e do recibo com a logo oficial e o nome Arte Vidros, a partir do registro gravado, e entregar o arquivo para download sem guardá-lo no servidor (CA-3).
- **FR-009**: "Enviar por WhatsApp" DEVE abrir a conversa com o cliente com o documento (CA-4): pelo compartilhamento do aparelho com o PDF anexado quando houver suporte; senão baixar o PDF e abrir a conversa pelo link do WhatsApp com o telefone do cliente e mensagem curta. O sistema NÃO DEVE criar link público para o documento.
- **FR-010**: O administrador DEVE poder editar o modelo de contrato, pelo botão "Editar modelo" da aba Contrato (título, texto das cláusulas e valores padrão). Salvar cria uma nova versão vigente; só os próximos contratos usam o texto novo e os contratos já gerados não mudam (CA-5).
- **FR-011**: O texto do modelo DEVE aceitar apenas estes campos entre chaves duplas: `contratada`, `contratante`, `objeto`, `valor`, `entrada`, `restante`, `entrada_percentual`, `prazo_dias_uteis`, `garantia_meses`, `numero_orcamento` e `data`; campo desconhecido é recusado. O texto é obrigatório e tem até 20.000 caracteres.
- **FR-012**: O modelo inicial DEVE conter as quatro cláusulas do protótipo (objeto, valor, prazo, garantia) como exemplo e mostrar o aviso "Modelo de exemplo. Revise as cláusulas antes de usar." até ser salvo pela primeira vez pelo administrador. O sistema NÃO DEVE inventar dados jurídicos (documentos da empresa, foro, multa, penalidades); a revisão jurídica do texto é feita pelos donos no editor, antes do uso, e o sistema não a bloqueia.
- **FR-013**: A contratada DEVE ser "Arte Vidros"; um documento da empresa só aparece se estiver configurado (vazio por padrão). A contratante DEVE ser o nome do cliente do orçamento, com um complemento opcional (documento e endereço) digitado ao gerar e gravado apenas no contrato.
- **FR-014**: Valores DEVEM usar `BigDecimal`: entrada = valor total vezes o percentual, arredondada a 2 casas (meio para cima); restante = valor total menos a entrada. Valores em R$ com vírgula decimal e datas em dd/mm/aaaa.
- **FR-015**: Gerar contrato ou recibo, PDF e envio DEVEM exigir conexão.
- **FR-016**: Todas as rotas DEVEM exigir sessão válida de Administrador, inclusive as herdadas do controlador genérico.
- **FR-017**: O PDF do contrato DEVE terminar com local e data e linhas para assinatura das partes em papel. Assinatura eletrônica do contrato está fora do escopo.
- **FR-018**: O sistema DEVE guardar do cliente apenas o necessário (nome, e o telefone só para montar o link do WhatsApp, sem gravá-lo no documento) e NÃO DEVE registrar em log nome, telefone, complemento da contratante ou texto dos documentos.
- **FR-019**: Telas e documentos DEVEM estar em português do Brasil, sem emoji.

### Entidades principais

- **Modelo de contrato**: título, texto das cláusulas com campos, valores padrão (entrada, prazo, garantia) e versão. Uma versão vigente por vez.
- **Contrato**: documento de um orçamento Aprovado, com o texto já preenchido, valores e parâmetros usados e o modelo de origem.
- **Recibo**: comprovante numerado de um pagamento recebido de um orçamento Aprovado.

## Critérios de sucesso

- **SC-001**: A partir de um orçamento Aprovado, o administrador gera o contrato em até 3 toques e o PDF abre em até 5 segundos em rede 4G comum.
- **SC-002**: Em 100% dos testes, entrada mais restante é igual ao valor total do orçamento.
- **SC-003**: As telas de contratos e recibos não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhum documento gerado contém `{{` ou campo sem preencher (teste automatizado do texto e do PDF).
- **SC-005**: Editar o modelo não altera nenhum contrato já gerado (teste automatizado).
- **SC-006**: 100% dos PDFs gerados trazem a logo e o nome Arte Vidros, sem emoji.

## Premissas

- Os percentuais e prazos do protótipo (50% de entrada, 50% na entrega, 15 dias úteis, 12 meses) são exemplos e valem apenas como padrão inicial editável.
- O orçamento Aprovado (HU-15) expõe número, valor total, itens com descrição (para o objeto) e o cliente (nome e telefone); o gerador de PDF e a logo seguem o que a HU-13 estabelecer (suposições em `analise.md`). A HU-19 define o parcelamento financeiro; aqui o recibo não gera lançamento no financeiro automaticamente, para não duplicar valores (ver `analise.md`).
- O texto do modelo inicial é só exemplo; a revisão jurídica é responsabilidade dos donos.
- O protótipo `vidro-docs/prototipo` traz a tela de referência (`Contratos` em `components/Screens2.tsx`); nomes e valores do protótipo são fictícios.
- Não há backup: PDFs não são guardados e os registros perdidos com o banco não são recuperáveis (decisão dos donos, constituição).

## Fora do escopo

- Assinatura eletrônica do contrato (a HU-14 cobre só a proposta).
- Lançamento automático do recibo no financeiro e conciliação.
- Valor por extenso, cláusulas jurídicas além das do modelo e emissão de nota fiscal.
- Envio por e-mail e link público de download do documento.
