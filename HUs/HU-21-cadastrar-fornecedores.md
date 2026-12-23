# HU-21: Cadastrar fornecedores

**Como** Administrador,
**quero** cadastrar os fornecedores de vidro, alumínio e ferragens,
**para** saber de quem comprar cada material e para quem enviar os projetos.

**Módulo:** Cadastro
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Materiais, **quando** o administrador abrir a seção Fornecedores, **então** vê a lista com nome, o que fornece e o prazo médio.
2. **Dado** o botão de novo fornecedor, **quando** o administrador informar nome, contato (telefone e WhatsApp), o que fornece e o prazo médio e salvar, **então** o fornecedor entra na lista.
3. **Dado** um material, **quando** o administrador editar o cadastro, **então** pode vincular o fornecedor.
4. **Dado** um fornecedor em uso, **quando** o administrador tentar removê-lo, **então** o sistema oferece inativá-lo.

## Regras e observações
- O fornecedor é usado no projeto para têmpera (HU-16) e na lista de compras (HU-26).

## Fora do escopo
- Avaliação e histórico de compras por fornecedor.

## Dependências
- HU-06.
