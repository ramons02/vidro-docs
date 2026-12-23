# Checklist de qualidade dos requisitos: HU-23 Ver a tela Início

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem virada de mês, nomes longos, valores altos, falha, vazio, offline e sessão restrita
- [x] CHK003 As fontes de dados e os objetos de transferência estão descritos
- [x] CHK004 A definição de cada indicador está registrada em `analise.md`

## Clareza

- [x] CHK005 Rótulos e mensagens exibidos estão escritos literalmente
- [x] CHK006 Cada indicador tem fórmula explícita (FR-003)
- [x] CHK007 Limites (4 orçamentos, 3 compromissos, 768 px, 44 px) estão explícitos

## Consistência

- [x] CHK008 Nomes de rotas, campos e DTOs iguais em spec, modelo, contrato e tarefas
- [x] CHK009 Nenhuma migração nem FK criada; sem referência a tabela de HU de número maior
- [x] CHK010 Comportamento offline coerente com a HU-22 (armazém `resumoInicio`, marca de pendência)

## Segurança e privacidade

- [x] CHK011 Rota protegida por perfil Administrador e sem acesso em sessão restrita
- [x] CHK012 Nenhum dado de cliente em log; resumo local mínimo e apagado ao sair
- [x] CHK013 Exemplos usam dados fictícios

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, soma, rolagem, presença do botão, log)
- [x] CHK015 Cada requisito pode ser reprovado por teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem menção a ferramentas de IA
