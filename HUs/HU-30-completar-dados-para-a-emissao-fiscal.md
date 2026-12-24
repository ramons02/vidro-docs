# HU-30: Completar os dados necessários para a emissão fiscal

**Como** Administrador,
**quero** informar os dados fiscais do cliente, da vidraçaria e do orçamento,
**para** que o resumo de execução de obra saia completo para a contadora.

**Módulo:** Cadastro
**Fase:** F2

## Critérios de aceite

### Cliente
1. **Dado** o cadastro de um cliente, **quando** o administrador o abrir, **então** pode informar CPF ou CNPJ, logradouro, número, bairro, cidade, UF e CEP.
2. **Dado** um CPF ou CNPJ com tamanho ou dígito verificador errado, **quando** o administrador salvar, **então** o sistema não aceita e indica o campo.
3. **Dado** um cliente já cadastrado sem esses dados, **quando** o administrador o editar ou usar em um orçamento, **então** continua funcionando sem obrigar o preenchimento.

### Vidraçaria
4. **Dado** a tela de dados da vidraçaria, **quando** o administrador informar nome, CNPJ, endereço completo, telefone e e-mail e salvar, **então** esses dados passam a ser usados nos documentos.
5. **Dado** os dados já salvos, **quando** o administrador os alterar, **então** os próximos documentos usam os novos valores.

### Orçamento
6. **Dado** um orçamento em Rascunho, **quando** o administrador informar um desconto em reais, **então** o total é recalculado e a proposta mostra o desconto.
7. **Dado** um desconto negativo ou maior que o total, **quando** o administrador salvar, **então** o sistema não aceita.
8. **Dado** um orçamento em Rascunho, **quando** o administrador escolher a forma de pagamento (Pix, dinheiro, cartão de débito, cartão de crédito, boleto ou transferência), **então** ela fica registrada e aparece na proposta.
9. **Dado** um orçamento Aprovado, **quando** o administrador informar a data de conclusão da obra, **então** ela fica registrada sem alterar os valores aprovados.
10. **Dado** um orçamento que não está Aprovado, **quando** o administrador o abrir, **então** o campo de data de conclusão não aparece.

## Regras e observações
- Valores usam tipo decimal exato (constituição).
- O CNPJ pode conter letras (formato alfanumérico da Receita Federal); a validação não pode aceitar apenas números.
- CPF, CNPJ e endereço são dados pessoais: coletar só o necessário e não registrar em log (LGPD, constituição).
- Os campos novos do cliente e do orçamento também funcionam offline (HU-22).
- Desconto e forma de pagamento estavam fora do escopo da HU-11 e passam a ser tratados aqui.
- Depois do envio, o orçamento fica congelado (HU-11 e HU-13): desconto e forma de pagamento não mudam.

## Fora do escopo
- Busca de endereço pelo CEP e de empresa pelo CNPJ.
- Parcelamento e controle de recebimento (HU-19).

## Dependências
- HU-05, HU-11, HU-13 e HU-15.
