# HU-06: Cadastrar materiais e preços

**Como** Administrador,
**quero** manter a lista de vidros, ferragens, perfis e acessórios com seus preços,
**para** calcular os orçamentos com os valores atuais.

**Módulo:** Cadastro
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Materiais, **quando** o administrador abri-la, **então** vê a lista com nome, unidade e preço, e um campo de busca.
2. **Dado** o botão de novo material, **quando** o administrador informar nome, categoria (vidro, ferragem, perfil ou acessório), unidade (m², un, kit ou barra) e preço, **então** o material é salvo.
3. **Dado** um material, **quando** o administrador alterar o preço, **então** os novos orçamentos passam a usar o novo valor.
4. **Dado** um orçamento já enviado ou aprovado, **quando** o preço de um material mudar, **então** o valor desse orçamento não muda.
5. **Dado** um material em uso em orçamentos, **quando** o administrador tentar removê-lo, **então** o sistema oferece inativá-lo em vez de excluir.
6. **Dado** o preço, **quando** o administrador digitar, **então** o sistema aceita vírgula decimal e guarda o valor sem arredondamento errado.

## Regras e observações
- Valores monetários usam tipo decimal exato (constituição).
- A confirmar: a regra de congelar o preço nos orçamentos já enviados.
- Os tipos de vidro iniciais do protótipo são exemplos: Temperado incolor 8 mm e 10 mm, Temperado fumê 8 mm, Laminado 8 mm, Espelho 4 mm e Comum incolor 4 mm.

## Fora do escopo
- Atualização de preços em lote por percentual.

## Dependências
- Nenhuma.
