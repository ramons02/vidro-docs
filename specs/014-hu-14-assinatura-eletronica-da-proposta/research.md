# Pesquisa e decisões: HU-14 Coletar a assinatura eletrônica na proposta

## D1. O que a assinatura faz com o status
- **Decisão**: a assinatura NÃO aprova o orçamento automaticamente. O Administrador marca Aprovado na HU-15; a tela oferece o atalho depois de assinar.
- **Por quê**: mudar o status é decisão comercial do Administrador (pode haver ajuste antes de aprovar); automatismo seria complexidade sem necessidade e difícil de desfazer. O sistema registra a prova (assinatura) e deixa a decisão com o dono.
- **Consequência**: orçamento assinado não pode ser Recusado (FR-012), para não contradizer a assinatura.

## D2. Valor jurídico
- **Decisão**: assinatura eletrônica simples: imagem do traço, data e hora do servidor, nome do cliente, IP, aparelho, hash SHA-256 do documento e código de verificação, com texto de aceite visível. Sem certificado digital (fora do escopo da HU).
- **Por quê**: é a opção mais simples que deixa trilha de evidência; o valor pleno de certificado ICP-Brasil não foi pedido. Esta decisão não é aconselhamento jurídico; os donos podem pedir reforço depois.
- **Dados pessoais**: IP e aparelho são coletados só para a trilha da assinatura e nunca vão para log (constituição, LGPD).

## D3. Campo de desenho
- **Decisão**: `<canvas>` de resolução interna 600 x 220 (como o protótipo), exibido com largura de 100% do contêiner; eventos de ponteiro (`pointerdown`, `pointermove`, `pointerup`) com `setPointerCapture` e `touch-action: none` para não rolar a página. Fundo transparente; traço de 3 px em `#100072`.
- **Por quê**: funciona com dedo, caneta e mouse e já foi validado no protótipo (`Screens2.tsx`, componente `Assinatura`).
- **Envio**: `canvas.toDataURL("image/png")` convertido para base64 puro.

## D4. Validação da imagem no servidor
- PNG (assinatura mágica `89 50 4E 47`), até 204.800 bytes, até 1200 x 440, decodificado por `ImageIO`; contagem de pixels com alfa maior que zero deve ser de pelo menos 50.
- **Por quê**: evita lixo e imagem em branco, mesmo que o botão do app seja contornado.

## D5. Hash e código de verificação
- `documento_hash` = SHA-256 do PDF mais recente sem assinatura (versão enviada, HU-13) no momento da assinatura.
- `codigo_verificacao` = 16 primeiros caracteres hexadecimais maiúsculos do SHA-256 da concatenação `documento_hash + imagem_sha256 + assinado_em (ISO 8601)`, exibido em 4 grupos de 4 (por exemplo `3F9A-12BC-77D0-A1E4`).
- **Por quê**: dá ao cliente um código impresso no PDF para conferência com a Arte Vidros; não exige serviço externo.

## D6. Imutabilidade
- Gatilho no PostgreSQL que lança erro em `UPDATE` e `DELETE` na tabela `assinaturas_proposta`, além de a API não oferecer rota de alteração.

## D7. PDF assinado
- A HU-13 cria `propostas_pdf` versão 1 no envio. Ao assinar, `PropostaPdfGerador` (HU-13) gera a versão 2 com o bloco de assinatura e `assinada = true`; o link público (`proposta_links`) serve sempre a versão mais recente.
- Se o arquivo faltar, regenera-se com a imagem e os dados gravados.

## D8. Uso offline
- **Decisão**: assinar exige conexão. A data e a hora são do servidor (valor probatório) e a assinatura só faz sentido em orçamento já enviado, o que também exigiu conexão. O desenho fica na tela se a rede faltar.
- **Por quê**: constituição, Princípio II, lista só login, usuários e envio como dependentes de conexão, mas não proíbe outros; guardar assinatura offline com hora do aparelho enfraqueceria a prova. Registrado em `analise.md` como esclarecimento, sem emenda.

## D9. IP do cliente
- A API roda atrás do proxy do `vidro-infra`; usa `ForwardedHeaderFilter` (`server.forward-headers-strategy=framework`), aceitando `X-Forwarded-For` apenas porque o proxy é o único caminho até a API.

## D10. Estrutura do código
- **API**: `business/propostas/assinatura` (Controller, Service, Repository, Model, DTO, `ImagemAssinaturaValidador`, `CodigoVerificacao`).
- **App**: `components/proposta/AssinaturaCampo.tsx` e `lib/propostas/assinaturaApi.ts`.
