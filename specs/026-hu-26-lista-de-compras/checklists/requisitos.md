# Checklist de qualidade dos requisitos: HU-26 Gerar a lista de compras por fornecedor

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem orçamento não aprovado, só vidro, estoque maior que o necessário, falta de conexão e falha ao gerar o arquivo
- [x] CHK003 Entidades e dados necessários estão descritos (necessidade, linha e grupo) e a ausência de tabela própria está justificada
- [x] CHK004 A decisão de abater o estoque está registrada em `analise.md` e na spec como requisito

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 Arredondamentos estão explícitos (vidro para cima em 2 casas; subtotal meio para cima em 2 casas; barras inteiras)
- [x] CHK007 A origem de cada tipo de quantidade (barras, m², itens) está definida

## Consistência

- [x] CHK008 Nomes de rotas, campos e mensagens iguais na spec, no contrato e nas tarefas
- [x] CHK009 O uso só online é coerente com a constituição e consta em todos os documentos
- [x] CHK010 A leitura de `estoque_itens` usa os nomes definidos na HU-25

## Segurança e privacidade

- [x] CHK011 Rotas protegidas para o Administrador
- [x] CHK012 Arquivo e resposta sem dados pessoais do cliente; nada gravado em disco
- [x] CHK013 Exemplos com dados fictícios

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, soma exata, leitura do .xlsx, ausência de dado pessoal, sem rolagem)
- [x] CHK015 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem assinatura de ferramentas
