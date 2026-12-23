# Checklist de qualidade dos requisitos: HU-02 Trocar a senha no primeiro acesso

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-7) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem sessão restrita expirada, provisória vencida, sem rede, duplo toque e conta que já trocou
- [x] CHK003 Entidades e dados necessários estão descritos (usuário com validade da provisória e sessão)
- [x] CHK004 O prazo de validade da provisória tem decisão recomendada registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 As quatro regras da senha estão enumeradas com o texto exato do checklist
- [x] CHK007 Os números (8 caracteres, 128 caracteres, 7 dias) estão explícitos e registrados como decisões

## Consistência

- [x] CHK008 Escopo `TROCA_SENHA` e rota `sair` coerentes com a HU-01
- [x] CHK009 A troca exige conexão em todos os documentos, como a constituição prevê para o acesso
- [x] CHK010 A política de senha é a mesma da constituição (mínimo 8, letra, número, diferente da provisória)
- [x] CHK011 A criação e a redefinição da HU-04 gravam a validade usada aqui

## Segurança e privacidade

- [x] CHK012 Hash forte, ausência de senha em log e `Cache-Control: no-store` estão como requisitos
- [x] CHK013 A sessão restrita não alcança nenhuma rota além da troca e do sair
- [x] CHK014 Nenhum dado real ou segredo está nos exemplos (senhas e e-mails fictícios)

## Mensurabilidade

- [x] CHK015 Critérios de sucesso são verificáveis (tempo, 100% das tentativas, ausência de rolagem, ausência em logs)
- [x] CHK016 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK017 Textos em português do Brasil, sem emoji e conforme o fluxo da constituição
