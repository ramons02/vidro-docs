# Checklist de qualidade dos requisitos: HU-04 Gerenciar usuários

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-8) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem e-mail duplicado em corrida, desativar a si mesmo pela API, sessão aberta de desativado, provisória vencida, rede e duplo toque
- [x] CHK003 Entidades e dados necessários estão descritos (usuário, sessão, situação calculada)
- [x] CHK004 A regra de nunca excluir usuários tem decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 A situação (Ativo, Desativado, Aguardando 1º acesso) tem regra de cálculo definida
- [x] CHK007 Os números (10 caracteres, mínimo de 8, máximo de 128, 7 dias) estão explícitos

## Consistência

- [x] CHK008 A validade de 7 dias e a coluna da provisória são as da HU-02
- [x] CHK009 A gestão de usuários exige conexão em todos os documentos, como a constituição prevê
- [x] CHK010 O perfil único Administrador aparece igual na spec, no modelo e no contrato
- [x] CHK011 A revogação de sessões e o filtro JWT são coerentes com a HU-01

## Segurança e privacidade

- [x] CHK012 Hash forte, senha exibida uma vez, ausência de segredos em log e `no-store` estão como requisitos
- [x] CHK013 Ninguém desativa a si mesmo na tela nem na API, inclusive pela rota herdada
- [x] CHK014 Rotas herdadas do controlador genérico (exclusão, alternância) estão cobertas por requisito e teste
- [x] CHK015 Nenhum dado real ou segredo está nos exemplos (nomes, e-mails e senhas são fictícios)

## Mensurabilidade

- [x] CHK016 Critérios de sucesso são verificáveis (tempo, 100% das tentativas, ausência de rolagem, ausência em logs)
- [x] CHK017 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK018 Textos em português do Brasil, sem emoji e conforme o fluxo da constituição
