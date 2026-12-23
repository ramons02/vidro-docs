# Checklist de qualidade dos requisitos: HU-28 Mostrar o projeto em 3D por QR Code

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-4) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem falta de conexão, aparelho sem WebGL, orçamento alterado, orçamento sem medidas, item sem tipologia, link desativado, falha do QR Code no PDF e tentativa de adivinhar links
- [x] CHK003 Entidades e dados necessários estão descritos (link 3D e item para 3D)
- [x] CHK004 A decisão de formato (modelo gerado das medidas, no aparelho do cliente) e de quem o gera está registrada em `analise.md` e na spec como requisito

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 A lista de dados expostos na página pública e a lista de dados proibidos estão explícitas
- [x] CHK007 A geometria do modelo (espessuras, folhas, extensão total) está definida de forma testável

## Consistência

- [x] CHK008 Nomes de tabela, rotas, cabeçalhos e mensagens iguais na spec, no modelo, no contrato e nas tarefas
- [x] CHK009 O uso só online é coerente com a HU e com a constituição
- [x] CHK010 A única rota pública é a única exceção ao padrão de segurança e está declarada em todos os documentos

## Segurança e privacidade

- [x] CHK011 Token de 256 bits, erro 404 uniforme, sem cache, sem indexação, sem cookies e sem token em log
- [x] CHK012 Nenhum dado pessoal ou valor na resposta pública, com teste de conteúdo
- [x] CHK013 Desativar e renovar o link estão previstos e testados

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, unicidade dos tokens, conteúdo da resposta, QR Code decodificado, proporção do modelo, ausência de rolagem)
- [x] CHK015 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem assinatura de ferramentas
