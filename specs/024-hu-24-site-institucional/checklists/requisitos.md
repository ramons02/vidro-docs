# Checklist de qualidade dos requisitos: HU-24 Apresentar a Arte Vidros no site

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem contato inválido, contato ausente, sem JavaScript, 404, cabeçalho em 320 px e textos longos
- [x] CHK003 Conteúdo e contatos estão descritos, com formato e exemplo fictício
- [x] CHK004 As decisões sobre contatos e textos estão registradas em `analise.md`

## Clareza

- [x] CHK005 Slogan, rótulos de menu, botões e mensagens estão escritos literalmente
- [x] CHK006 A regra de exibição condicional de contato e de "Pedir orçamento" é explícita
- [x] CHK007 Larguras de verificação (320, 390, 820, desktop) e limites de desempenho estão explícitos

## Consistência

- [x] CHK008 Rotas, âncoras e nomes de variáveis iguais em spec, modelo, contrato e tarefas
- [x] CHK009 `/sistema` como login e "Voltar ao site" para `/` coerentes com a HU-01
- [x] CHK010 Nenhuma menção a multiempresa ou produto para terceiros; teste de termos proibidos previsto

## Segurança e privacidade

- [x] CHK011 Sem cookies, rastreadores ou coleta de dados pessoais
- [x] CHK012 Contatos reais fora do git; exemplos fictícios e valores inválidos fora do log
- [x] CHK013 Links externos com `noopener noreferrer` e cabeçalhos de segurança

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (LCP, largura, axe, termos, cookies)
- [x] CHK015 Cada requisito pode ser reprovado por teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem menção a ferramentas de IA
