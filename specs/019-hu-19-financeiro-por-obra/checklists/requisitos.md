# Checklist de qualidade dos requisitos: HU-19 Controlar o financeiro por obra

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem receita acima da obra, obra concluída, duplo toque, valor inválido e período sem receita
- [x] CHK003 Entidades descritas (lançamento, obra como orçamento Aprovado, resumo calculado)
- [x] CHK004 A pendência do parcelamento está decidida em `analise.md`

## Clareza

- [x] CHK005 Fórmulas de receitas, despesas, lucro, margem e saldo estão escritas com arredondamento
- [x] CHK006 Diferença entre previsto e realizado está definida
- [x] CHK007 Mensagens ao usuário estão escritas literalmente

## Consistência

- [x] CHK008 Nomes de tabela, rotas, campos e valores iguais em spec, modelo, contrato e tarefas
- [x] CHK009 Valores do protótipo (38.450, 21.900, 16.550, 43,0%) iguais em spec, contrato e quickstart
- [x] CHK010 A situação "Concluída" bate com a HU-18 e o indicador "a receber" com a HU-23

## Cálculo crítico (Princípio IV)

- [x] CHK011 `BigDecimal` com escala 2 e `HALF_UP` definidos; entrada com mais de 2 casas é recusada
- [x] CHK012 Testes do cálculo vêm antes da implementação nas tarefas
- [x] CHK013 Soma do lucro por obra fecha com o lucro total (SC-004)

## Segurança e privacidade

- [x] CHK014 Rotas de Administrador, inclusive as herdadas do controlador genérico
- [x] CHK015 Nenhum dado real nos exemplos

## Mensurabilidade

- [x] CHK016 Critérios de sucesso verificáveis (tempo, centavo, rolagem, soma por obra, ausência de ponto flutuante)

## Estilo do projeto

- [x] CHK017 Textos em português do Brasil, sem emoji e sem menção a ferramentas geradoras
