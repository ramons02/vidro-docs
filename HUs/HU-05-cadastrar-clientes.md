# HU-05: Cadastrar clientes

**Como** Administrador,
**quero** cadastrar e consultar os meus clientes,
**para** montar orçamentos e acompanhar as obras de cada um.

**Módulo:** Cadastro
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Clientes, **quando** o administrador abri-la, **então** vê a lista de clientes com nome, telefone e cidade, e um campo de busca.
2. **Dado** o campo de busca, **quando** o administrador digitar parte do nome ou do telefone, **então** a lista mostra só os clientes que combinam.
3. **Dado** o botão "+ Novo cliente", **quando** o administrador preencher o nome (obrigatório), telefone, e-mail, endereço e cidade e salvar, **então** o cliente aparece na lista e fica disponível nos orçamentos.
4. **Dado** um cliente, **quando** o administrador tocar no ícone do WhatsApp, **então** abre uma conversa com o telefone dele.
5. **Dado** um cliente, **quando** o administrador abri-lo, **então** vê o histórico de orçamentos e obras desse cliente.
6. **Dado** um cliente com orçamentos, **quando** o administrador tentar removê-lo, **então** o sistema não permite e oferece desativar.

## Regras e observações
- Coletar só os dados necessários e não registrá-los em log (LGPD, constituição).
- Consulta e cadastro funcionam offline (HU-22).

## Fora do escopo
- Importação de clientes de planilha.

## Dependências
- HU-22 para o uso offline.
