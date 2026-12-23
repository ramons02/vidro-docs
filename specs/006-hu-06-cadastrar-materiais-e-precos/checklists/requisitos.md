# Checklist de qualidade dos requisitos: HU-06 Cadastrar materiais e preços

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem preço com milhar, ponto decimal, mais de 2 casas, zero, nome repetido, categoria e unidade incompatíveis, sem conexão e duplo toque
- [x] CHK003 Entidades e dados necessários estão descritos (material e contrato de uso)
- [x] CHK004 A regra de congelar o preço tem decisão registrada em `analise.md` e requisito explícito (FR-006)

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 Limites de preço (R$ 0,01 a R$ 999.999,99), 2 casas e tamanhos estão explícitos
- [x] CHK007 A diferença entre inativar e remover está definida

## Consistência

- [x] CHK008 Códigos de categoria e unidade, `preco` como texto decimal e a regra "vidro só em m²" são os usados pelas HU-11, HU-22 e HU-25
- [x] CHK009 A migração não tem chave estrangeira para tabela de HU de número maior (fornecedor, orçamentos e estoque as acrescentam)
- [x] CHK010 Valor monetário usa tipo decimal exato em banco, API e JSON, sem `double` (constituição, Princípio IV)
- [x] CHK011 Rotas, DTOs e nomes de contratos iguais em spec, modelo, contrato e tarefas

## Segurança e privacidade

- [x] CHK012 Rotas herdadas do controlador genérico estão cobertas por requisito e teste
- [x] CHK013 Nomes e preços fora de log; cache do service worker desligado para a API
- [x] CHK014 Nenhum dado real ou preço real está nos exemplos (valores fictícios; script só de desenvolvimento)

## Mensurabilidade

- [x] CHK015 Critérios de sucesso são verificáveis (1000 valores de preço, 0 diferenças em orçamentos congelados, ausência de rolagem, tempos)
- [x] CHK016 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK017 Textos em português do Brasil, sem emoji e conforme o fluxo da constituição
