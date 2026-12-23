# Checklist de qualidade dos requisitos: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem cliente sem telefone, telefone inválido, pop-up bloqueado, falha de PDF, link expirado e duplo toque
- [x] CHK003 Entidades e colunas novas estão no modelo de dados
- [x] CHK004 O item "A confirmar" (link ou API do WhatsApp) tem decisão registrada em `analise.md`

## Clareza

- [x] CHK005 Mensagens de erro e o texto do WhatsApp estão literais
- [x] CHK006 Regras de telefone, validade e expiração do link têm exemplos numéricos
- [x] CHK007 "Envio concluído" está definido (PDF gerado e link aberto)

## Consistência

- [x] CHK008 Nomes de tabelas, campos e rotas iguais em spec, modelo, contrato e tarefas
- [x] CHK009 O congelamento usa o `OrcamentoService.congelar` da HU-11
- [x] CHK010 O exemplo do contrato (itens 866,40 e 1.668,96; instalação 380,30; total 2.915,66) fecha com as regras de arredondamento da HU-11

## Segurança e privacidade

- [x] CHK011 A única rota pública está identificada e testada; as demais exigem Administrador
- [x] CHK012 Token com 256 bits, expiração, resposta uniforme e proibição de log
- [x] CHK013 PDF sem telefone, e-mail e endereço do cliente
- [x] CHK014 Exemplos usam dados fictícios

## Mensurabilidade

- [x] CHK015 Critérios de sucesso verificáveis (5 s, sem rolagem horizontal, 100% sem conexão mantém Rascunho, texto extraído do PDF)
- [x] CHK016 Cada requisito tem teste nas tarefas ou passo no quickstart

## Estilo do projeto

- [x] CHK017 Texto em português do Brasil, sem emoji
- [x] CHK018 O envio exige conexão, conforme a constituição
