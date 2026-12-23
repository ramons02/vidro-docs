# Checklist de qualidade dos requisitos: HU-10 Usar a calculadora na visita técnica

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-4) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem campo vazio, zero, negativo, limites, casas decimais, sem vidro, sem lista local, preço desatualizado e resultado grande
- [x] CHK003 Entradas, saídas e dados lidos estão descritos
- [x] CHK004 Não há decisão pendente; arredondamento, limites e entrada do orçamento foram decididos em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 A fórmula e o arredondamento (área a 4 casas, valor a 2, HALF_UP) estão explícitos, com exemplo numérico
- [x] CHK007 Os limites (0,1 a 1.000,0 cm, 1 casa; quantidade de 1 a 999) estão explícitos

## Consistência

- [x] CHK008 Regra de arredondamento igual à da HU-11 (área a 4 casas, valor a 2, HALF_UP, mesmas mensagens e limites)
- [x] CHK009 Vetores do contrato conferidos por recálculo independente (todos os casos)
- [x] CHK010 Esta HU não cria tabela nem migração; não há chave estrangeira

## Segurança e privacidade

- [x] CHK011 Tela atrás da guarda de rota; sem rota de API nova; nada digitado é enviado ao servidor
- [x] CHK012 Nenhum dado pessoal e nenhum preço real nos exemplos

## Mensurabilidade

- [x] CHK013 Critérios de sucesso são verificáveis (200 ms, vetores iguais, modo avião, largura da tela, igualdade com o orçamento)
- [x] CHK014 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK015 Textos em português do Brasil, sem emoji
