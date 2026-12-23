# Checklist de qualidade dos requisitos: HU-27 Gerar contratos e recibos

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem orçamento não aprovado, faixas de parâmetros, entrada zero, arredondamento, recibo cancelado, falta de conexão, toque duplo e texto do modelo inválido
- [x] CHK003 Entidades e dados necessários estão descritos (modelo, contrato e recibo)
- [x] CHK004 Valores do protótipo (50%, 15 dias úteis, 12 meses) estão tratados como exemplos editáveis e a revisão jurídica tem decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 A lista de campos do modelo está fechada e a regra de entrada e restante está definida sem ambiguidade
- [x] CHK007 O caminho do WhatsApp com e sem compartilhamento do aparelho está descrito

## Consistência

- [x] CHK008 Nomes de tabelas, campos, rotas e mensagens iguais na spec, no modelo, no contrato e nas tarefas
- [x] CHK009 O uso só online é coerente com a constituição e consta em todos os documentos
- [x] CHK010 Nenhuma chave estrangeira aponta para tabela de HU de número maior

## Segurança e privacidade

- [x] CHK011 Rotas protegidas para o Administrador, inclusive as herdadas
- [x] CHK012 Sem link público de documento, sem telefone gravado e sem dados pessoais em log
- [x] CHK013 Nenhum dado jurídico real ou dado real de cliente nos exemplos

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (toques e tempo, soma exata, ausência de campo sem preencher, contrato antigo inalterado, logo no PDF)
- [x] CHK015 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem assinatura de ferramentas
