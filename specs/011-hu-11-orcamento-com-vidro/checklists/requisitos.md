# Checklist de qualidade dos requisitos: HU-11 Montar orçamento com itens de vidro

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem cliente inativo, material inativo, medidas inválidas, conflito, offline e duplo toque
- [x] CHK003 Entidades e campos do orçamento e do item estão descritos no modelo de dados
- [x] CHK004 Os itens "A confirmar" da HU (instalação, validade) têm decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Mensagens de erro estão escritas literalmente
- [x] CHK006 Fórmulas e arredondamento (4 casas na área, 2 casas HALF_UP no dinheiro) estão explícitos
- [x] CHK007 Valores padrão (15% de instalação, 15 dias de validade) e limites estão numéricos

## Consistência

- [x] CHK008 Nomes de tabelas, campos e rotas são iguais em spec, modelo, contrato e tarefas
- [x] CHK009 O congelamento de preço combina com HU-06 CA-4 e HU-07 CA-4
- [x] CHK010 O uso offline combina com a HU-22 (rascunho local, aviso, sincronização)

## Segurança e privacidade

- [x] CHK011 Rotas exigem Administrador e o servidor ignora valores calculados vindos do cliente
- [x] CHK012 Dados de cliente e valores não vão para log
- [x] CHK013 Nenhum dado real nos exemplos (nomes e valores fictícios)

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (200 ms, vetores idênticos, sem rolagem horizontal, 0 diferenças)
- [x] CHK015 Cada requisito pode ser reprovado por um teste das tarefas ou do quickstart

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji
- [x] CHK017 Dinheiro em `BigDecimal` e nenhum `double` ou `float` previsto
