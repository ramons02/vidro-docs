# HU-07: Configurar linhas de alumínio

**Como** Administrador,
**quero** cadastrar cada linha de perfil de alumínio com o seu preço e os seus descontos,
**para** que o sistema calcule as medidas das peças e o valor da esquadria sem erro.

**Módulo:** Esquadrias
**Fase:** MVP

## Critérios de aceite
1. **Dado** a configuração de linhas, **quando** o administrador abri-la, **então** vê cada linha com nome, preço por metro de perfil, trespasse entre folhas (cm) e desconto na altura da folha (cm).
2. **Dado** uma nova linha, **quando** o administrador informar nome, preço por metro, trespasse e desconto e salvar, **então** a linha fica disponível nos orçamentos e nas tipologias.
3. **Dado** os campos de trespasse e desconto, **quando** o administrador digitar um valor negativo, **então** o sistema não aceita.
4. **Dado** uma linha, **quando** o administrador alterar os descontos, **então** os novos cálculos usam os novos valores, e os orçamentos já enviados ou aprovados não mudam.
5. **Dado** uma linha em uso, **quando** o administrador tentar removê-la, **então** o sistema oferece inativá-la em vez de excluir.

## Regras e observações
- Os valores de exemplo do protótipo são: Suprema 25 (R$ 38,00 por metro, trespasse 3 cm, desconto 4 cm), Gold 30 (R$ 52,00, 3,5 cm, 4,5 cm) e Linha 32 Pesada (R$ 64,00, 4 cm, 5 cm). Os valores reais serão informados pelos donos.
- Os descontos reais variam por linha e por fabricante e devem ser configuráveis, nunca fixos no código (constituição).

## Fora do escopo
- Cadastro de cores com preço diferente por cor.

## Dependências
- Nenhuma.
