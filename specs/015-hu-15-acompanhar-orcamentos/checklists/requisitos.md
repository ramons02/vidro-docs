# Checklist de qualidade dos requisitos: HU-15 Acompanhar os orçamentos

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem lista vazia, busca em vários formatos, acentos, paginação, duplo toque, offline e confirmação
- [x] CHK003 Colunas novas e a consulta da lista estão no modelo de dados
- [x] CHK004 O item "A confirmar" (reabrir Aprovado) tem decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Mensagens de erro e de estado vazio estão literais
- [x] CHK006 A máquina de estados está em tabela, com quem executa cada transição
- [x] CHK007 Cores e textos de status estão definidos (texto sempre presente)

## Consistência

- [x] CHK008 Nomes de tabelas, campos, rotas e mensagens iguais em spec, modelo, contrato e tarefas
- [x] CHK009 A regra "assinado não pode ser recusado" coincide com a HU-14
- [x] CHK010 O Rascunho abre o editor da HU-11 e o Enviado abre a proposta da HU-13, como no contrato

## Segurança e privacidade

- [x] CHK011 Rotas exigem Administrador; rotas herdadas que contornam a máquina de estados são bloqueadas
- [x] CHK012 Busca com parâmetros ligados e escape de curingas
- [x] CHK013 Nomes de clientes e valores fora de log; exemplos fictícios

## Mensurabilidade

- [x] CHK014 Critérios de sucesso verificáveis (2 s, 300 ms, sem rolagem horizontal, 0 transições inválidas, 100% das decisões registradas)
- [x] CHK015 Cada requisito tem teste nas tarefas ou passo no quickstart

## Estilo do projeto

- [x] CHK016 Texto em português do Brasil, sem emoji
- [x] CHK017 A decisão exige conexão, de forma coerente com a constituição
