# Checklist de qualidade dos requisitos: HU-08 Consultar a biblioteca de tipologias

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem offline, primeira abertura sem cópia, falha de carga, filtro vazio, tipologia excluída, linha inativada e toque duplo
- [x] CHK003 A entidade e os campos de alumínio estão descritos
- [x] CHK004 Toda decisão pendente da HU tem resposta em `analise.md` (a meta de 50 esquadrias foi decidida como crescimento de conteúdo)

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 A diferença entre alumínio de biblioteca (valores da linha) e alumínio próprio (valores gravados) está definida
- [x] CHK007 A lista das 12 tipologias de amostra e seus campos está explícita no modelo de dados

## Consistência

- [x] CHK008 Nomes de tabela, campos, categorias e rotas iguais em spec, modelo, contrato e tarefas
- [x] CHK009 A migração `V8_1` só tem FK para tabela de HU de número menor (HU-07)
- [x] CHK010 O endereço de "Usar" está igual na spec, no contrato e nas tarefas

## Segurança e privacidade

- [x] CHK011 Rotas protegidas por perfil Administrador e sem escrita nesta HU
- [x] CHK012 Nenhum dado pessoal nos dados de amostra

## Mensurabilidade

- [x] CHK013 Critérios de sucesso são verificáveis (tempo, ausência de rolagem, 12 desenhos, um toque)
- [x] CHK014 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK015 Textos em português do Brasil, sem emoji
