# Checklist de qualidade dos requisitos: HU-20 Agendar medições e instalações

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem agenda vazia, cliente sem endereço, orçamento de outro cliente, conflito, cancelado e duplo toque
- [x] CHK003 Entidades e dados necessários estão descritos
- [x] CHK004 A pendência do lembrete está decidida em `analise.md`

## Clareza

- [x] CHK005 Regras de data (anterior a hoje, hoje, amanhã, próximos) estão escritas sem ambiguidade
- [x] CHK006 Diferença entre listagem da Agenda e "próximos" do Início está definida
- [x] CHK007 Mensagens ao usuário estão escritas literalmente

## Consistência

- [x] CHK008 Nomes de tabela, rotas, campos e mensagens iguais em spec, modelo, contrato e tarefas
- [x] CHK009 Integração com Início (HU-23) e orçamento (CA-5) tem componente e tarefa
- [x] CHK010 Agenda exige conexão em todos os documentos, coerente com a HU-22

## Segurança e privacidade

- [x] CHK011 Rotas de Administrador, inclusive as herdadas do controlador genérico
- [x] CHK012 Nome do cliente e endereço fora de log; nenhum dado real nos exemplos

## Mensurabilidade

- [x] CHK013 Critérios de sucesso verificáveis (tempo, ordenação, rolagem, recusas, ausência em log)

## Estilo do projeto

- [x] CHK014 Textos em português do Brasil, sem emoji e sem menção a ferramentas geradoras
