# Pesquisa e decisões: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

## D1. Integração com o WhatsApp
- **Decisão**: link de clique para conversar (`https://wa.me/<telefone>?text=<mensagem codificada>`), com o link público do PDF dentro da mensagem.
- **Por quê**: a constituição prevê "link/API de WhatsApp"; o link não exige conta comercial, aprovação de modelos de mensagem nem custo, e atende ao volume de dois usuários (YAGNI). O link não permite anexar arquivo, então a proposta vai como link.
- **Alternativa descartada**: API oficial (custo, aprovação e infraestrutura sem necessidade).
- **Limite aceito**: o sistema não sabe se a mensagem foi realmente enviada no WhatsApp; considera concluído o envio quando o PDF foi gerado e o link aberto.

## D2. Biblioteca de PDF
- **Decisão**: Apache PDFBox 3 (licença Apache 2.0) com as fontes padrão Helvetica (codificação WinAnsi, que cobre acentos do português e o símbolo de grau).
- **Por quê**: roda no mesmo processo Java sem serviço extra; o layout da proposta é simples (texto, linhas e uma imagem). Os testes extraem o texto com `PDFTextStripper`.
- **Alternativa**: OpenPDF ou geração em HTML por navegador sem interface (descartadas por peso e complexidade).

## D3. Link público e segurança
- **Decisão**: `GET /api/publico/propostas/{token}`, token aleatório de 32 bytes (`SecureRandom`, base64 URL, 43 caracteres), guardado em `proposta_links`. Validade: fim do dia (America/Sao_Paulo) da data de validade da proposta. Resposta uniforme 404 para inexistente, expirado e revogado.
- **Por quê**: o cliente final abre sem login; um token imprevisível com expiração limita o risco. O PDF só tem nome, descrição, itens e valores.
- **Mitigação de log**: o proxy (Caddy) NÃO deve registrar a URI das rotas `/api/publico/*`; a API também não registra o caminho. Registrado como tarefa em `vidro-infra`.
- **Risco aceito**: quem tiver o link acessa o PDF até a validade.

## D4. Quando o orçamento vira Enviado
- **Decisão**: o `POST /api/orcamentos/{id}/enviar` gera o PDF, cria o link, congela e marca Enviado numa transação, e devolve a URL do WhatsApp; o app abre a URL em seguida.
- **Por quê**: não há confirmação do WhatsApp; marcar no momento em que o link é aberto é o melhor sinal disponível. Se o administrador desistir de mandar a mensagem, o orçamento fica Enviado e pode ser reenviado (aceito).

## D5. PDF de Rascunho e de proposta enviada
- Rascunho: PDF gerado sob demanda, com aviso, sem gravar arquivo.
- Enviado, Aprovado e Recusado: PDF gravado no envio em `${arte-vidros.arquivos.diretorio}/propostas/<orcamentoId>/proposta-<numero>-v<versao>.pdf`; se faltar, é regenerado dos valores congelados e regravado.
- A HU-14 cria uma nova versão com a assinatura.

## D6. Congelamento
- `OrcamentoService.congelar` (HU-11) é chamado dentro da transação do envio; o PDF lê os valores gravados nos itens (snapshot) e nunca os preços atuais.

## D7. Telefone
- Normalização em classe pura `TelefoneWhatsapp` com testes: `(31) 98822-1010` vira `5531988221010`; `3133445566` vira `553133445566`; `+55 31 98822-1010` mantém; `988221010` (9 dígitos) é inválido.

## D8. Validade
- `valido_ate = (enviado_em em America/Sao_Paulo).toLocalDate() + validade_dias`. Exemplo: envio em 23/12/2026 com 15 dias dá 07/01/2027.

## D9. Uso offline
- Enviar e gerar PDF exigem conexão; visualizar a proposta funciona offline a partir dos dados guardados do orçamento (sem PDF). O app mostra o aviso de FR-005 ao tentar enviar sem rede.

## D10. Estrutura do código
- **API**: `business/propostas` (Controller, Service, `PropostaPdfGerador`, `TelefoneWhatsapp`, `MensagemWhatsapp`, Repository, Model); `PropostaPublicaController` em `business/propostas/publico`.
- **App**: `src/app/sistema/orcamentos/[ref]/proposta/page.tsx`, `components/proposta/PropostaFolha.tsx`, `lib/propostas/api.ts`.
