# Checklist de qualidade dos requisitos: HU-17 Gerar o plano de corte

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem peça maior que a barra, perda de serra no limite, cores diferentes, quantidade e empates
- [x] CHK003 Parâmetros (barra e perda de serra) têm valores, limites e onde são editados
- [x] CHK004 As duas pendências da HU (perda de serra e momento de gerar o plano) estão resolvidas em `analise.md`

## Clareza

- [x] CHK005 A regra de uso da barra está escrita como fórmula e com exemplo numérico
- [x] CHK006 O algoritmo de encaixe está descrito passo a passo, incluindo desempate
- [x] CHK007 Arredondamento definido (cm com 1 casa, metros com 2, `HALF_UP`)

## Consistência

- [x] CHK008 Nomes de tabelas, rotas, campos e mensagens iguais em spec, modelo, contrato e tarefas
- [x] CHK009 Os valores do caso de referência (5 barras, 19,92 m) batem em spec, contrato, quickstart e tarefas
- [x] CHK010 A lista de corte vem da HU-12 sem recálculo duplicado

## Cálculo crítico (Princípio IV)

- [x] CHK011 Barra e perda de serra parametrizadas, nunca fixas no código
- [x] CHK012 Testes do encaixe vêm antes da implementação nas tarefas
- [x] CHK013 Nenhum `double` ou `float` (SC-005)

## Segurança e privacidade

- [x] CHK014 Rotas de Administrador e nenhum dado de cliente em log
- [x] CHK015 Nenhum dado real nos exemplos

## Mensurabilidade

- [x] CHK016 Critérios de sucesso verificáveis (tempo, casos de teste, uso mais sobra igual à barra, rolagem)

## Estilo do projeto

- [x] CHK017 Textos em português do Brasil, sem emoji e sem menção a ferramentas geradoras
