# Checklist de qualidade dos requisitos: HU-14 Coletar a assinatura eletrônica na proposta

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem Rascunho, Recusado, já assinada, sem conexão, duplo toque, rolagem, giro de tela e imagem inválida
- [x] CHK003 A entidade e as colunas da assinatura estão no modelo de dados
- [x] CHK004 Os dois itens "A confirmar" (aprovação automática e valor jurídico) têm decisão em `analise.md`

## Clareza

- [x] CHK005 Mensagens e o texto de aceite estão literais
- [x] CHK006 Limites da imagem (PNG, 200 KB, 1200 x 440, 50 pixels) estão numéricos
- [x] CHK007 O formato do código de verificação e da data e hora está definido

## Consistência

- [x] CHK008 Nomes de tabelas, campos e rotas iguais em spec, modelo, contrato e tarefas
- [x] CHK009 O campo `assinatura` da proposta (HU-13) coincide com o contrato desta HU
- [x] CHK010 O bloqueio de Recusado em orçamento assinado está registrado aqui e na HU-15
- [x] CHK011 O PDF assinado segue o esquema de versões de `propostas_pdf` da HU-13

## Segurança e privacidade

- [x] CHK012 Imutabilidade por gatilho e ausência de rota de alteração
- [x] CHK013 IP, aparelho e imagem nunca em log nem em DTO (exceto a imagem no próprio DTO de leitura autenticada)
- [x] CHK014 Exemplos com dados fictícios

## Mensurabilidade

- [x] CHK015 Critérios de sucesso verificáveis (2 s, 100% com metadados, 0 alterações, texto no PDF, sem rolagem horizontal)
- [x] CHK016 Cada requisito tem teste nas tarefas ou passo no quickstart

## Estilo do projeto

- [x] CHK017 Texto em português do Brasil, sem emoji
- [x] CHK018 Exigência de conexão registrada como esclarecimento da constituição, sem violá-la
