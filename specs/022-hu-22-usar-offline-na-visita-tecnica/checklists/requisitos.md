# Checklist de qualidade dos requisitos: HU-22 Usar o app offline na visita técnica

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem espaço, rede instável, conflito, preço alterado, abas múltiplas, relógio e sessão expirada
- [x] CHK003 Entidades do aparelho e do servidor estão descritas
- [x] CHK004 A resolução de conflito tem decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 O escopo offline (calculadora, clientes, rascunhos) e o que exige conexão estão listados
- [x] CHK007 Intervalos (30 s, 5 min, 15 s, 50 operações) e regras de empate estão explícitos

## Consistência

- [x] CHK008 Nomes de tabelas, rotas, resultados e armazéns iguais em spec, modelo, contrato e tarefas
- [x] CHK009 O login exige conexão de forma coerente com a HU-01 e a constituição
- [x] CHK010 Nenhuma migração referencia tabela de HU de número maior

## Segurança e privacidade

- [x] CHK011 Cache e base local sem senha, token, usuários ou financeiro
- [x] CHK012 Dados pessoais de clientes limitados ao necessário e fora dos logs
- [x] CHK013 Exemplos usam dados fictícios

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, duplicidade, perda, cache)
- [x] CHK015 Cada requisito pode ser reprovado por teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem menção a ferramentas de IA
