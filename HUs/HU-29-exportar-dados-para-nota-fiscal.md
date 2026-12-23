# HU-29: Exportar os dados do serviço para a nota fiscal

**Como** Administrador,
**quero** tocar em um botão e exportar os dados do serviço,
**para** emitir a nota fiscal por fora, ou mandar ao contador, somente quando o cliente pedir.

**Módulo:** Financeiro
**Fase:** F2

## Critérios de aceite
1. **Dado** um orçamento Aprovado, **quando** o administrador abri-lo, **então** vê o botão "Exportar dados para nota fiscal".
2. **Dado** um orçamento em outra situação, **quando** o administrador abri-lo, **então** o botão não aparece.
3. **Dado** o botão, **quando** tocado, **então** o sistema gera um PDF com o nome, o CPF ou CNPJ e o endereço do cliente, o número do orçamento, a descrição, a quantidade e o valor de cada item e o total.
4. **Dado** um cliente sem CPF ou CNPJ ou sem endereço, **quando** o administrador tocar no botão, **então** o sistema informa o que falta e não gera o arquivo.
5. **Dado** o arquivo gerado, **quando** aberto, **então** traz o aviso "Este documento não é uma nota fiscal".
6. **Dado** um serviço em que o cliente não pede nota, **quando** o administrador não tocar no botão, **então** nada muda no orçamento nem no financeiro.

## Regras e observações
- Valores usam tipo decimal exato (constituição).
- A exportação é opcional e pode ser repetida.

## Fora do escopo
- Emissão de nota fiscal e integração com serviço emissor ou com o governo.

## Dependências
- HU-05 e HU-15.
