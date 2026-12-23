# Especificação: HU-14 Coletar a assinatura eletrônica na proposta

**Branch**: `014-hu-14-assinatura-eletronica-da-proposta`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-14-assinatura-eletronica-da-proposta.md](../../HUs/HU-14-assinatura-eletronica-da-proposta.md)
**Módulo / Fase**: Orçamentos / MVP

## Cenários de usuário e testes

### Cenário 1: Cliente desenha a assinatura (Prioridade: P1)

O Administrador entrega o celular ou o tablet ao cliente, que desenha a assinatura com o dedo ou o mouse no campo da proposta.

**Por que P1**: é o núcleo da HU: colher a aprovação sem papel.

**Teste independente**: abrir a proposta de um orçamento Enviado e desenhar no campo, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a proposta, **quando** o administrador chegar ao campo de assinatura, **então** vê uma área onde o cliente desenha com o dedo ou o mouse (CA-1).

### Cenário 2: Assinar e Limpar (Prioridade: P1)

**Por que P1**: evita registrar assinatura em branco e permite refazer o traço.

**Teste independente**: com a área vazia, ver o botão "Assinar" desabilitado; desenhar, limpar e conferir que volta a ficar desabilitado.

1. **Dado** a área de assinatura vazia, **quando** o administrador olhar o botão "Assinar", **então** ele está desabilitado até que algo seja desenhado (CA-2).
2. **Dado** um desenho, **quando** o administrador tocar em "Limpar", **então** a área é apagada e o botão "Assinar" volta a ficar desabilitado (CA-3).

### Cenário 3: Registrar a assinatura (Prioridade: P1)

**Por que P1**: a assinatura só vale se for registrada com data e hora.

**Teste independente**: desenhar, tocar em "Assinar" e ver a frase com o momento; recarregar a página e conferir que continua assinada.

1. **Dado** um desenho, **quando** o administrador tocar em "Assinar", **então** o sistema registra a assinatura com data e hora e mostra "Assinado eletronicamente em" com o momento (CA-4).

### Cenário 4: Assinatura no PDF (Prioridade: P1)

**Por que P1**: o PDF é o documento que fica com o cliente.

**Teste independente**: depois de assinar, gerar o PDF e abrir o link público.

1. **Dado** uma proposta assinada, **quando** o PDF for gerado, **então** a assinatura e a data aparecem no documento (CA-5).

### Cenário 5: O que acontece depois de assinar (Prioridade: P2)

**Por que P2**: a decisão define o fluxo com a HU-15, mas o registro da assinatura funciona sem ela.

**Teste independente**: assinar um orçamento Enviado e ver que o status continua Enviado, com o atalho "Marcar como Aprovado".

1. **Dado** uma proposta recém-assinada, **quando** o registro terminar, **então** o status não muda sozinho e a tela oferece "Marcar como Aprovado" (HU-15) (FR-007).

### Casos de borda

- Orçamento Rascunho: o campo aparece desabilitado com "Envie a proposta para colher a assinatura." e não aceita registro.
- Orçamento Recusado: sem campo de assinatura.
- Proposta já assinada: o campo é substituído pela assinatura gravada e pela frase "Assinado eletronicamente em dd/mm/aaaa HH:mm"; nova assinatura é recusada com "Proposta já assinada.".
- Sem conexão ao tocar em "Assinar": "A assinatura exige conexão." e o desenho permanece na tela, sem perda.
- Duplo toque em "Assinar": o botão fica desabilitado durante o envio; a segunda chamada recebe "Proposta já assinada." sem criar outro registro.
- Rolagem da página durante o traço no celular: o traço não rola a página (o campo bloqueia o gesto de rolagem).
- Girar o aparelho ou redimensionar a janela com um desenho em andamento: o desenho é mantido (resolução interna fixa).
- Toque único sem movimento (um ponto): conta como traço; o servidor exige quantidade mínima de pixels e recusa imagem praticamente em branco.
- Imagem enviada que não é PNG, é grande demais ou está vazia: "Assinatura inválida. Desenhe novamente."
- Valor do orçamento muda depois da assinatura: não é possível, pois o orçamento enviado é congelado.
- Orçamento assinado e depois marcado como Recusado: bloqueado pela HU-15 ("Orçamento assinado não pode ser recusado.").

## Requisitos

### Requisitos funcionais

- **FR-001**: A proposta DEVE ter um campo de assinatura onde o cliente desenha com dedo, caneta ou mouse (eventos de ponteiro), com fundo transparente e traço na cor índigo `#100072` (CA-1).
- **FR-002**: O botão "Assinar" DEVE ficar desabilitado enquanto o campo estiver vazio (CA-2).
- **FR-003**: O botão "Limpar" DEVE apagar o campo e desabilitar de novo o botão "Assinar" (CA-3).
- **FR-004**: Ao tocar em "Assinar", o servidor DEVE registrar a imagem da assinatura (PNG), a data e hora do servidor, o nome do cliente do orçamento, o endereço IP, a identificação do aparelho (cabeçalho `User-Agent`), o hash SHA-256 do documento assinado e um código de verificação de 16 caracteres, e o app DEVE mostrar "Assinado eletronicamente em dd/mm/aaaa HH:mm" (CA-4, FR-014).
- **FR-005**: A assinatura DEVE ser aceita somente em orçamento Enviado ou Aprovado; DEVE existir no máximo uma por orçamento e ela NÃO PODE ser alterada nem removida; nova tentativa responde 409 "Proposta já assinada.".
- **FR-006**: Ao assinar, o sistema DEVE gerar nova versão do PDF da proposta (HU-13) contendo a imagem da assinatura, "Assinado eletronicamente em dd/mm/aaaa HH:mm", o nome do cliente e o código de verificação; o link público passa a servir essa versão (CA-5).
- **FR-007**: A assinatura NÃO DEVE mudar o status do orçamento; o status muda só por ação do Administrador na HU-15. Depois de assinar, a tela DEVE oferecer o atalho "Marcar como Aprovado" para orçamento Enviado.
- **FR-008**: O servidor DEVE validar a imagem: formato PNG, até 200 KB, até 1200 x 440 pixels e ao menos 50 pixels não transparentes; do contrário responde 400 "Assinatura inválida. Desenhe novamente.".
- **FR-009**: Assinar DEVE exigir conexão; sem rede o app avisa "A assinatura exige conexão." e mantém o desenho na tela.
- **FR-010**: O registro da assinatura DEVE ser imutável no banco (atualização e exclusão bloqueadas por gatilho).
- **FR-011**: Todas as rotas DEVEM exigir Administrador, usar `ApiResponse`, e a imagem, o IP e o aparelho NÃO DEVEM aparecer em log.
- **FR-012**: Orçamento assinado NÃO PODE ser marcado como Recusado (regra aplicada pela HU-15).
- **FR-013**: O campo de assinatura DEVE ter ao menos 280 x 120 pixels de área útil em 320 px de largura, não rolar a página durante o traço e ter botões com alvo de toque de pelo menos 44 pixels.
- **FR-014**: A data e hora DEVEM ser exibidas no fuso America/Sao_Paulo, no formato dd/mm/aaaa HH:mm, e gravadas com fuso no banco.
- **FR-015**: Acima do campo DEVE aparecer o texto "Ao assinar, o cliente confirma que leu e concorda com esta proposta."; a assinatura tem o valor de assinatura eletrônica simples, sem certificado digital.

### Entidades principais

- **Assinatura da proposta**: orçamento, imagem PNG, hash da imagem, hash do documento, data e hora, nome do signatário (cliente), IP, aparelho e código de verificação; uma por orçamento, imutável.

## Critérios de sucesso

- **SC-001**: Assinar registra e mostra a frase com o momento em até 2 segundos em rede 4G comum.
- **SC-002**: O campo de assinatura funciona sem rolagem horizontal em 320, 390 e 820 px e o traço não rola a página.
- **SC-003**: 100% das assinaturas registradas têm data e hora do servidor, IP, aparelho, hash do documento e código de verificação.
- **SC-004**: 0 sucesso em tentativas de alterar ou excluir uma assinatura registrada (API e banco).
- **SC-005**: Em 100% dos PDFs de propostas assinadas, a extração de texto contém "Assinado eletronicamente em" com a data e a imagem da assinatura está presente.
- **SC-006**: Nenhuma imagem, IP ou aparelho de assinatura aparece nos registros (logs) da API nos testes.

## Premissas

- Decisões tomadas com a recomendação adotada (ver `analise.md`): assinatura não aprova automaticamente, vale como eletrônica simples com registro de data, hora, IP, aparelho e hash, e exige conexão.
- A proposta e o PDF vêm da HU-13; o status vem da HU-15.
- O cliente assina no aparelho do Administrador, já autenticado; por isso o IP e o aparelho registrados são os dessa sessão.
- Não há backup (constituição): a assinatura vive só no banco; o PDF assinado é regenerado a partir dos dados gravados.

## Fora do escopo

- Assinatura com certificado digital.
- Assinatura do cliente por link remoto, e-mail ou WhatsApp.
- Assinatura final de entrega (HU-18).
- Várias assinaturas na mesma proposta e revogação de assinatura.
