# Checklist de qualidade dos requisitos: HU-05 Cadastrar clientes

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem telefone com máscara, busca com acento, nomes repetidos, sem conexão, duplo toque e cliente desativado
- [x] CHK003 Entidades e dados necessários estão descritos (cliente e contratos de vínculo e histórico)
- [x] CHK004 As regras de remoção, desativação e uso offline têm decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 Tamanhos máximos e regra de telefone (10 ou 11 dígitos) estão explícitos
- [x] CHK007 A diferença entre desativar e remover está definida

## Consistência

- [x] CHK008 O que fica na base local (nome, telefone, cidade, endereço) é coerente com a HU-22 e com o princípio de coletar só o necessário
- [x] CHK009 A migração não tem chave estrangeira para tabelas de HU de número maior
- [x] CHK010 A busca tem a mesma regra no servidor e no aparelho
- [x] CHK011 Rotas, DTOs e nomes de contratos iguais em spec, modelo, contrato e tarefas

## Segurança e privacidade

- [x] CHK012 Nenhum dado pessoal em log, em erro ou em cache do service worker
- [x] CHK013 Rotas herdadas do controlador genérico estão cobertas por requisito e teste
- [x] CHK014 Nenhum dado real ou segredo está nos exemplos (nomes, telefones e e-mails são fictícios)

## Mensurabilidade

- [x] CHK015 Critérios de sucesso são verificáveis (tempo, ausência de rolagem, sem duplicidade, ausência em logs)
- [x] CHK016 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK017 Textos em português do Brasil, sem emoji e conforme o fluxo da constituição
