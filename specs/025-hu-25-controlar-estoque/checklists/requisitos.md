# Checklist de qualidade dos requisitos: HU-25 Controlar o estoque

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-4) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem concorrência, quantidade inválida, unidade inteira, data futura, mínimo zero, material inativo e falta de conexão
- [x] CHK003 Entidades e dados necessários estão descritos (item de estoque e movimento)
- [x] CHK004 A decisão de saída manual ou automática está registrada em `analise.md` e na spec como requisito

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente (aviso do topo, saída maior que o saldo, duplicidade)
- [x] CHK006 A regra de "Baixo" está definida sem ambiguidade (mínimo maior que zero e quantidade menor ou igual ao mínimo)
- [x] CHK007 Casas decimais por unidade estão explícitas (`m²` até 3; demais inteiras)

## Consistência

- [x] CHK008 Nomes de tabelas, campos e rotas iguais na spec, no modelo, no contrato e nas tarefas
- [x] CHK009 O estoque exige conexão em todos os documentos, sem conflito com a constituição (offline só para a visita técnica)
- [x] CHK010 O material, o fornecedor e a unidade vêm das HU-06 e HU-21, sem duplicar cadastro

## Segurança e privacidade

- [x] CHK011 Rotas protegidas para o Administrador, inclusive as herdadas do controlador genérico
- [x] CHK012 Nenhum dado pessoal, segredo ou dado real nos exemplos
- [x] CHK013 Saldo negativo impedido na regra de negócio e no banco

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, concorrência, ausência de rolagem, consistência do saldo)
- [x] CHK015 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem assinatura de ferramentas
