# HU-14: Coletar a assinatura eletrônica na proposta

**Como** Administrador,
**quero** colher a assinatura do cliente na própria proposta, na tela do celular ou do tablet,
**para** ter a aprovação registrada sem imprimir papel.

**Módulo:** Orçamentos
**Fase:** MVP

## Critérios de aceite
1. **Dado** a proposta, **quando** o administrador chegar ao campo de assinatura, **então** vê uma área onde o cliente desenha com o dedo ou o mouse.
2. **Dado** a área de assinatura vazia, **quando** o administrador olhar o botão "Assinar", **então** ele está desabilitado até que algo seja desenhado.
3. **Dado** um desenho, **quando** o administrador tocar em "Limpar", **então** a área é apagada e o botão "Assinar" volta a ficar desabilitado.
4. **Dado** um desenho, **quando** o administrador tocar em "Assinar", **então** o sistema registra a assinatura com data e hora e mostra "Assinado eletronicamente em" com o momento.
5. **Dado** uma proposta assinada, **quando** o PDF for gerado, **então** a assinatura e a data aparecem no documento.

## Regras e observações
- A confirmar: a assinatura do cliente aprova o orçamento automaticamente ou o administrador muda o status manualmente (HU-15).
- A confirmar: valor jurídico exigido da assinatura (simples, com registro de IP e aparelho).

## Fora do escopo
- Assinatura com certificado digital.

## Dependências
- HU-13.
