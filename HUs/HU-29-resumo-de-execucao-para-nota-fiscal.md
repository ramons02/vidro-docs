# HU-29: Gerar o resumo de execução de obra para a emissão fiscal

**Como** Administrador,
**quero** gerar o PDF "Resumo de Execução de Obra / Base para Emissão Fiscal",
**para** enviar à contadora da vidraçaria, que é MEI, os dados necessários para a emissão da nota.

**Módulo:** Financeiro
**Fase:** F2

## Critérios de aceite

### Controle da nota no orçamento
1. **Dado** um orçamento novo sem cliente, **quando** criado, **então** o campo "Solicitar nota fiscal" (solicitar_nf) vem desmarcado.
2. **Dado** um cliente com CNPJ (14 caracteres), **quando** o administrador o escolher no orçamento, **então** o campo é marcado automaticamente, não pode ser desmarcado e a tela mostra o alerta discreto "Para clientes PJ (CNPJ), a emissão de nota fiscal é obrigatória para MEI."
3. **Dado** um cliente com CPF ou sem documento, **quando** o administrador o escolher no orçamento, **então** o campo é marcado automaticamente.
4. **Dado** um cliente com CPF ou sem documento, **quando** o administrador desmarcar o campo, **então** a tela avisa "Confirme com a contadora se esta venda pode ficar sem nota individual." e aceita a escolha.

### Geração do documento
5. **Dado** um orçamento Aprovado, **quando** o administrador informar a data de conclusão e tocar em "Gerar resumo para emissão fiscal", **então** o sistema gera um PDF em A4, limpo e pronto para impressão.
6. **Dado** um dado obrigatório ausente (CPF ou CNPJ, endereço do cliente, dados da vidraçaria ou data de conclusão), **quando** o administrador tocar no botão, **então** o sistema informa o que falta e não gera o arquivo.

### Conteúdo do PDF
7. **Cabeçalho:** nome, CNPJ, endereço e contato da vidraçaria, número da OS (o número do orçamento), data de conclusão e situação da nota (Solicitada ou Não solicitada).
8. **Bloco 1, Dados do Tomador:** nome ou razão social, CPF ou CNPJ, logradouro, número, bairro, cidade, UF, CEP e telefone.
9. **Bloco 2, Materiais / Produtos (base para NF-e):** tabela com item, descrição, quantidade, valor unitário e subtotal, seguida do Subtotal de Materiais.
10. **Bloco 3, Mão de Obra / Serviços (base para NFS-e Nacional):** descrição do serviço prestado, código de referência fiscal 07.06.02 (Serviços de vidraçaria) e Subtotal de Serviços.
11. **Resumo Financeiro:** Total Materiais, Total Serviços, Desconto, Valor Total Geral e Forma de Pagamento.
12. **Rodapé, em fonte menor:** "Documento auxiliar de controle interno e orçamento/execução de obra. Não possui valor fiscal e não substitui a NF-e ou NFS-e."

## Regras e observações
- O Valor Total Geral é Total Materiais mais Total Serviços menos Desconto, em decimal exato (constituição).
- O CNPJ pode conter letras (formato alfanumérico da Receita Federal); a validação não pode aceitar apenas números.
- CPF, CNPJ e endereço são dados pessoais: coletar só o necessário e não registrar em log (LGPD, constituição).

## Regra fiscal
- A vidraçaria decidiu marcar a nota para todos os clientes desde já, antes de 01/01/2027.
- A Resolução CGSN 190/2026, segundo a notícia da Receita Federal de 12/08/2026, prevê documento fiscal nas vendas e prestações de serviço do MEI a partir de 01/01/2027: https://www8.receita.fazenda.gov.br/SimplesNacional/Noticias/NoticiaCompleta.aspx?id=e595d010-1e04-4c3b-95d9-185fc58594b5
- O Decreto 13.140/2026 permite que a declaração anual (DASN-SIMEI) seja usada como documento fiscal nas operações com consumidor final, conforme deliberação do Comitê Gestor: https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13140.htm
- A dispensa não vale para clientes pessoa jurídica.
- O texto das resoluções não foi lido; confirmar com a contadora antes de implementar.

## A confirmar com a contadora
- Se o código 07.06.02 vale quando o material é fornecido pela vidraçaria: a descrição oficial do item 7.06 fala em material fornecido pelo tomador.
- O que entra como serviço: sugestão de usar o valor da instalação do orçamento, e como materiais os itens.
- Como o desconto é dividido entre materiais e serviços para a emissão das notas.
- Se existe caso em que a venda a cliente PJ fica sem nota (o sistema não permite desmarcar).
- Se a vidraçaria emitirá nota em cada venda a pessoa física ou usará a declaração anual (DASN-SIMEI) no lugar dela, e se isso já foi regulamentado.
- Qual documento será usado para os materiais (NF-e ou Nota Fiscal Fácil).

## Fora do escopo
- Emissão de nota fiscal e integração com serviço emissor ou com o governo.
- Envio automático do PDF à contadora.

## Dependências
- HU-05, HU-11, HU-12, HU-15 e HU-30 (dados fiscais que o sistema ainda não tem).
