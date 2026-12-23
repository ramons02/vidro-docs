# Checklist de qualidade dos requisitos: HU-01 Entrar no sistema

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-8) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem rede, bloqueio, sessão expirada, duplo toque e usuário desativado depois do login
- [x] CHK003 Entidades e dados necessários estão descritos (usuário e sessão)
- [x] CHK004 Valores de bloqueio e duração de sessão têm decisão recomendada registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 Termos como "sessão restrita" e "senha provisória" têm definição no texto
- [x] CHK007 Os números (5 tentativas, 15 min, 12 h, 30 dias) estão explícitos e registrados como decisões

## Consistência

- [x] CHK008 A mensagem de desativado não conflita com a regra de não revelar contas (D6)
- [x] CHK009 Entrar exige conexão em todos os documentos e o uso offline pós-login é coerente com a constituição
- [x] CHK010 Perfil único Administrador aparece igual na spec, no modelo e no contrato

## Segurança e privacidade

- [x] CHK011 Hash forte, ausência de segredos em log e cookie protegido estão como requisitos
- [x] CHK012 Rotas herdadas do controlador genérico estão cobertas por requisito e teste
- [x] CHK013 Nenhum dado real ou segredo está nos exemplos (e-mails e senhas são fictícios)

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, ausência de rolagem, ausência em logs)
- [x] CHK015 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem menção a ferramentas de IA
