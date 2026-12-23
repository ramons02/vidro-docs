# Checklist de qualidade dos requisitos: HU-03 Recuperar a senha

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem e-mail inexistente ou desativado, limite de pedidos, link substituído, SMTP fora do ar, rede e duplo toque
- [x] CHK003 Entidades e dados necessários estão descritos (pedido de recuperação, usuário e sessão)
- [x] CHK004 Envio por e-mail, validade do link e limite de pedidos têm decisão recomendada registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente, inclusive a do link inválido
- [x] CHK006 Termos como "link de uso único" e "pedido de recuperação" têm definição no texto
- [x] CHK007 Os números (30 minutos, 3 pedidos por hora, 256 bits, 8 a 128 caracteres) estão explícitos

## Consistência

- [x] CHK008 A mensagem única do pedido não conflita com o envio apenas para contas ativas (FR-003 e FR-004)
- [x] CHK009 A recuperação exige conexão em todos os documentos, como a constituição prevê para o acesso
- [x] CHK010 As regras da nova senha são as da HU-02, menos a da provisória
- [x] CHK011 A redefinição respeita as sessões e o bloqueio da HU-01

## Segurança e privacidade

- [x] CHK012 Token só em hash, resposta que não revela contas e ausência de segredos em log estão como requisitos
- [x] CHK013 As três rotas públicas estão listadas e cobertas por `ControllersProtegidosTest`
- [x] CHK014 Nenhum dado real ou segredo está nos exemplos (e-mails, links e senhas são fictícios)

## Mensurabilidade

- [x] CHK015 Critérios de sucesso são verificáveis (tempo, 100% das respostas iguais, ausência de rolagem, ausência em logs)
- [x] CHK016 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK017 Textos (telas e e-mail) em português do Brasil, sem emoji e conforme o fluxo da constituição
