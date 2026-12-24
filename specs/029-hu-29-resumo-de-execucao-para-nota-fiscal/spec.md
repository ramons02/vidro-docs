# Especificação: HU-29 Gerar o resumo de execução de obra para a emissão fiscal

**Branch**: `029-hu-29-resumo-de-execucao-para-nota-fiscal`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-29-resumo-de-execucao-para-nota-fiscal.md](../../HUs/HU-29-resumo-de-execucao-para-nota-fiscal.md)
**Módulo / Fase**: Financeiro / F2

## Cenários de usuário e testes

### Cenário 1: Marcar a solicitação de nota (Prioridade: P1)

**Por que P1**: é o controle de quais vendas precisam de nota.

**Teste independente**: escolher um cliente com CNPJ e depois um com CPF no orçamento e ver o campo.

1. **Dado** um orçamento novo sem cliente, **quando** criado, **então** "Solicitar nota fiscal" vem desmarcado (CA-1).
2. **Dado** um cliente com CNPJ, **quando** escolhido, **então** o campo é marcado, não pode ser desmarcado e aparece "Para clientes PJ (CNPJ), a emissão de nota fiscal é obrigatória para MEI." (CA-2).
3. **Dado** um cliente com CPF ou sem documento, **quando** escolhido, **então** o campo é marcado (CA-3).
4. **Dado** esse cliente, **quando** o administrador desmarcar, **então** vê "Confirme com a contadora se esta venda pode ficar sem nota individual." e a escolha é aceita (CA-4).

### Cenário 2: Gerar o PDF (Prioridade: P1)

**Teste independente**: num Aprovado com data de conclusão e cadastros completos, gerar e imprimir em A4.

1. **Dado** um Aprovado com data de conclusão, **quando** tocar em "Gerar resumo para emissão fiscal", **então** recebe o PDF em A4 (CA-5).
2. **Dado** um dado obrigatório ausente, **quando** tocar no botão, **então** vê a lista do que falta e nenhum arquivo (CA-6).

### Cenário 3: Conteúdo do documento (Prioridade: P1)

**Teste independente**: conferir bloco a bloco contra o orçamento.

1. **Dado** o PDF, **então** o cabeçalho traz vidraçaria (nome, CNPJ, endereço, contato), número da OS, data de conclusão e situação da nota (CA-7).
2. **Dado** o PDF, **então** o Bloco 1 traz nome ou razão social, CPF ou CNPJ, endereço completo e telefone (CA-8).
3. **Dado** o PDF, **então** o Bloco 2 traz item, descrição, quantidade, valor unitário, subtotal e Subtotal de Materiais (CA-9).
4. **Dado** o PDF, **então** o Bloco 3 traz a descrição do serviço, o código 07.06.02 e o Subtotal de Serviços (CA-10).
5. **Dado** o PDF, **então** o Resumo Financeiro traz Total Materiais, Total Serviços, Desconto, Valor Total Geral e Forma de Pagamento (CA-11).
6. **Dado** o PDF, **então** o rodapé, em fonte menor, traz o aviso de que o documento não tem valor fiscal (CA-12).

### Casos de borda

- Instalação zero: o Bloco 3 aparece com "Sem serviço cobrado neste orçamento." e R$ 0,00.
- Telefone ou forma de pagamento ausentes: "Não informado" e "Não informada"; não impedem o PDF.
- Divisão do item pela quantidade com dízima: valor unitário arredondado; o subtotal é o valor gravado do item.
- Muitos itens: a tabela continua na página seguinte com o cabeçalho repetido; o rodapé aparece em todas.
- Nota não solicitada: o PDF é gerado com "Não solicitada".
- Cliente trocado de CPF para CNPJ em rascunho: o campo é marcado.
- Documento do cliente corrigido para CNPJ depois da aprovação: o PDF sai como "Solicitada".
- Sem conexão: a marcação segue o rascunho offline; o PDF exige conexão.

## Requisitos

### Requisitos funcionais

- **FR-001**: O orçamento DEVE ter `solicitar_nf`, falso por padrão.
- **FR-002**: Ao definir ou trocar o cliente sem escolha explícita, o sistema DEVE marcar o campo, para qualquer cliente. Para CNPJ o campo DEVE ficar sempre marcado, inclusive se a API receber falso.
- **FR-003**: A tela DEVE mostrar o alerta de PJ para CNPJ e o aviso da contadora ao desmarcar nos demais.
- **FR-004**: O campo DEVE poder ser alterado em qualquer situação menos Recusado, sem mudar valores.
- **FR-005**: O PDF DEVE ser gerado só para orçamento Aprovado, sob demanda, sem ser gravado no servidor.
- **FR-006**: Antes de gerar, o sistema DEVE exigir: documento, logradouro, número, bairro, cidade, UF e CEP do cliente; dados da vidraçaria; data de conclusão. A resposta lista tudo o que falta.
- **FR-007**: O PDF DEVE ser A4, legível em preto e branco, com cabeçalho, Bloco 1 "Dados do Tomador (Cliente)", Bloco 2 "Materiais / Produtos (base para NF-e)", Bloco 3 "Mão de Obra / Serviços (base para NFS-e Nacional)", "Resumo Financeiro" e rodapé, como nos critérios CA-7 a CA-12.
- **FR-008**: Materiais DEVEM ser os itens do orçamento (Subtotal de Materiais = `valor_itens`); serviços DEVEM ser a instalação (`valor_instalacao`); Valor Total Geral DEVE ser `valor_total`, igual a materiais mais serviços menos desconto, com decimal exato.
- **FR-009**: Valor unitário DEVE ser o valor do item dividido pela quantidade, 2 casas `HALF_UP`.
- **FR-010**: O código e a descrição de referência DEVEM vir de configuração, com padrão "07.06.02" e "Serviços de vidraçaria".
- **FR-011**: O rodapé DEVE ser exatamente "Documento auxiliar de controle interno e orçamento/execução de obra. Não possui valor fiscal e não substitui a NF-e ou NFS-e."
- **FR-012**: As rotas DEVEM exigir Administrador; a resposta do PDF DEVE usar `Cache-Control: no-store` e não há link público.
- **FR-013**: Documento, endereço e conteúdo do PDF NUNCA DEVEM aparecer em log.
- **FR-014**: No aparelho, o administrador DEVE poder compartilhar ou baixar o PDF para enviar à contadora.

## Critérios de sucesso

- **SC-001**: Em 100% dos testes, o Valor Total Geral é igual ao total do orçamento.
- **SC-002**: O texto extraído do PDF traz todos os rótulos dos critérios CA-7 a CA-12.
- **SC-003**: Um PDF com 40 itens imprime em A4 sem conteúdo cortado.
- **SC-004**: Nenhum dado do cliente aparece nos registros.

## Premissas

- HU-13 (gerador de PDF), HU-15 (aprovação) e HU-30 (dados fiscais) implementadas.

## Fora do escopo

- Emitir nota, integrar com governo ou emissor e enviar o PDF automaticamente.
