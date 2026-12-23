# Checklist de qualidade dos requisitos: HU-07 Configurar linhas de alumínio

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem nome repetido, vírgula decimal, casas a mais, campo vazio, preço zero, lista vazia, duplo toque, edição simultânea e falta de conexão
- [x] CHK003 A entidade e seus limites numéricos estão descritos
- [x] CHK004 Toda decisão pendente da HU tem resposta registrada em `analise.md` (limites, unicidade do nome e exclusão foram decididos)

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 "Inativar" e "Remover" estão definidos (remover abre a inativação)
- [x] CHK007 Os limites (80 caracteres, 99.999,99, 99,9 cm, 2 e 1 casa decimal) estão explícitos

## Consistência

- [x] CHK008 Nomes de tabela, campos e rotas iguais em spec, modelo, contrato e tarefas
- [x] CHK009 A regra de não alterar orçamentos enviados não conflita com o cálculo de rascunhos (D5)
- [x] CHK010 A migração não tem chave estrangeira para tabela de HU de número maior

## Segurança e privacidade

- [x] CHK011 Rotas protegidas por perfil Administrador, inclusive as herdadas
- [x] CHK012 Nenhum dado pessoal e nenhum valor real nos exemplos (valores do protótipo são fictícios)

## Mensurabilidade

- [x] CHK013 Critérios de sucesso são verificáveis por teste ou por conferência visual
- [x] CHK014 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK015 Textos em português do Brasil, sem emoji
