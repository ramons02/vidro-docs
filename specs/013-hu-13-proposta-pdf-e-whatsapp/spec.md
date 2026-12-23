# Especificação: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

**Branch**: `013-hu-13-proposta-pdf-e-whatsapp`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-13-proposta-pdf-e-whatsapp.md](../../HUs/HU-13-proposta-pdf-e-whatsapp.md)
**Módulo / Fase**: Orçamentos / MVP

## Cenários de usuário e testes

### Cenário 1: Ver a proposta (Prioridade: P1)

O Administrador abre a proposta de um orçamento e vê a folha com a logo da Arte Vidros, o número, a validade, o cliente, os itens, a instalação e o total.

**Por que P1**: é o que o cliente vai receber; o administrador precisa conferir antes de enviar.

**Teste independente**: abrir a proposta de um orçamento com um item de vidro e um de esquadria e conferir cada bloco.

**Cenários de aceite**:

1. **Dado** um orçamento, **quando** o administrador abrir a proposta, **então** vê a folha com a logo, o número, a validade, o cliente, os itens, a instalação e o total (CA-1).

### Cenário 2: Gerar o PDF (Prioridade: P1)

**Por que P1**: é o documento profissional que substitui o papel.

**Teste independente**: tocar em "Gerar PDF" e abrir o arquivo.

1. **Dado** a proposta, **quando** o administrador tocar em "Gerar PDF", **então** o sistema gera o arquivo PDF da proposta com a logo (CA-2).

### Cenário 3: Enviar por WhatsApp e marcar como Enviado (Prioridade: P1)

**Por que P1**: o envio ao cliente é o objetivo da proposta e muda o status do orçamento.

**Teste independente**: enviar um orçamento Rascunho de um cliente com telefone e ver o WhatsApp abrir com a mensagem e o status Enviado.

1. **Dado** a proposta, **quando** o administrador tocar em "Enviar por WhatsApp", **então** abre a conversa com o cliente com o link do PDF da proposta na mensagem (CA-3).
2. **Dado** o envio, **quando** concluído, **então** o orçamento passa de Rascunho para Enviado, com os preços congelados (CA-4).

### Cenário 4: Sem conexão (Prioridade: P1)

**Por que P1**: a constituição exige conexão para enviar proposta e o rascunho não pode ser perdido nem mudar de status por engano.

**Teste independente**: desligar a rede e tocar em enviar.

1. **Dado** o aparelho sem conexão, **quando** o administrador tocar em enviar, **então** o sistema avisa que o envio exige conexão e mantém o orçamento como Rascunho (CA-5).

### Cenário 5: Reenviar a proposta (Prioridade: P2)

**Por que P2**: o cliente pode perder a mensagem; o fluxo principal funciona sem isso.

**Teste independente**: reenviar um orçamento Enviado e ver que o status e o PDF não mudam.

1. **Dado** um orçamento Enviado ou Aprovado, **quando** o administrador tocar em "Reenviar por WhatsApp", **então** a conversa abre de novo com o mesmo link, sem mudar o status (FR-010).

### Casos de borda

- Cliente sem telefone: o envio é recusado com "O cliente não tem telefone cadastrado." e o orçamento continua Rascunho.
- Telefone fora do padrão (menos de 10 dígitos ou mais de 13): "Telefone do cliente inválido. Corrija o cadastro."
- Cliente inativo: "Cliente inativo. Escolha outro cliente ou reative o cadastro."
- Orçamento ainda "Aguardando sincronização" (não está no servidor): envio bloqueado com "Sincronize o orçamento antes de enviar." (a HU-22 mostra a marca).
- Falha ao gerar o PDF no envio: nada muda (o orçamento continua Rascunho e sem congelar) e o app mostra "Não foi possível gerar a proposta. Tente novamente."
- Duplo toque em "Enviar por WhatsApp": o envio é processado uma vez; o segundo pedido devolve o mesmo resultado.
- Link do PDF aberto depois da validade: "Proposta não encontrada ou expirada." sem revelar se o número existe.
- Pop-up bloqueado ao abrir o WhatsApp: o app mostra o botão "Abrir WhatsApp" com o mesmo link e a mensagem, mantendo o status Enviado.
- Orçamento Recusado: só visualização e PDF; o envio não é oferecido.
- Mudança de preço de material depois do envio: a proposta e o PDF não mudam (valores congelados).
- Arquivo do PDF ausente no servidor (sem backup): é regenerado a partir dos valores congelados.

## Requisitos

### Requisitos funcionais

- **FR-001**: A proposta DEVE mostrar a logo oficial, o nome Arte Vidros, o número do orçamento, a validade, o nome do cliente, a descrição da obra, os itens (vidro e esquadria) com medidas e valores, a instalação com o percentual, o total e o slogan "Tudo em vidros em um só lugar" (CA-1).
- **FR-002**: O botão "Gerar PDF" DEVE gerar o PDF com o mesmo conteúdo da proposta, em A4, com a logo, em qualquer status; em Rascunho o PDF mostra o aviso "Rascunho: valores sujeitos a alteração" e não é guardado (CA-2).
- **FR-003**: O botão "Enviar por WhatsApp" DEVE abrir a conversa com o telefone do cliente por link `https://wa.me/` com a mensagem pronta, contendo o link público do PDF. A API oficial do WhatsApp NÃO é usada (CA-3).
- **FR-004**: Ao concluir o envio, o sistema DEVE congelar o orçamento (HU-11), mudar o status de Rascunho para Enviado e registrar a data e hora do envio e a data de validade, tudo numa única transação junto com a geração do PDF (CA-4).
- **FR-005**: Sem conexão, o app DEVE avisar "O envio exige conexão. O orçamento continua como Rascunho." e NÃO DEVE alterar o status nem perder o orçamento (CA-5).
- **FR-006**: O envio DEVE exigir: orçamento Rascunho já gravado no servidor, ao menos um item, total maior que zero, cliente ativo e telefone válido; caso contrário responde com a mensagem do caso de borda correspondente.
- **FR-007**: O telefone DEVE ser normalizado para o formato internacional: somente dígitos; com 10 ou 11 dígitos recebe o prefixo 55; com 12 ou 13 dígitos começando por 55 é mantido; outro tamanho é inválido.
- **FR-008**: O link do PDF DEVE ser público, sem login, com token aleatório de 256 bits (codificado em base64 URL), válido até o fim do dia da data de validade, servido com `Cache-Control: no-store` e `X-Robots-Tag: noindex`. O token NÃO DEVE aparecer em log.
- **FR-009**: O PDF enviado DEVE ser guardado em arquivo no servidor, com registro do hash SHA-256; se o arquivo faltar, DEVE ser regenerado a partir dos valores congelados.
- **FR-010**: Orçamento Enviado ou Aprovado DEVE poder ser reenviado com o mesmo link e o mesmo PDF, sem mudar o status.
- **FR-011**: A data de validade DEVE ser a data do envio (fuso America/Sao_Paulo) mais os dias de validade do orçamento (HU-11); exibida em dd/mm/aaaa.
- **FR-012**: A proposta e o PDF DEVEM estar em português do Brasil, com R$ e vírgula decimal, medidas em cm, áreas em m², datas dd/mm/aaaa, cores índigo `#100072` e ciano `#27B4D8`, sem emoji.
- **FR-013**: Todas as rotas DEVEM exigir Administrador, usar `ApiResponse`, exceto a rota pública de download do PDF, que é a única exceção e vem listada em `PUBLICOS` no `ControllersProtegidosTest`.
- **FR-014**: Falha na geração do PDF DEVE desfazer o envio inteiro (status e congelamento permanecem como antes).
- **FR-015**: O PDF e a mensagem NÃO DEVEM conter telefone, e-mail nem endereço do cliente; só nome, descrição da obra, itens e valores (LGPD, coletar só o necessário).
- **FR-016**: A mensagem do WhatsApp DEVE seguir o modelo: "Olá, {primeiro nome}! Segue a proposta {#número} da Arte Vidros, no valor de {total}, válida até {dd/mm/aaaa}: {link}".

### Entidades principais

- **Proposta (PDF)**: arquivo gerado de um orçamento, com versão, caminho, hash, data de geração e indicação de assinada (HU-14).
- **Link público da proposta**: token, orçamento, validade e revogação.
- **Orçamento**: ganha data e hora de envio e data de validade (colunas novas).

## Critérios de sucesso

- **SC-001**: O PDF é gerado e o WhatsApp é aberto em até 5 segundos em rede 4G comum.
- **SC-002**: A tela da proposta não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-003**: Em 100% das tentativas de envio sem conexão, o orçamento continua Rascunho e sem alteração.
- **SC-004**: Um link inexistente, expirado ou revogado responde sempre igual (404, mesma mensagem), sem revelar se o orçamento existe.
- **SC-005**: Os valores do PDF (itens, instalação e total) são idênticos aos do orçamento congelado em todos os testes.
- **SC-006**: Nenhum token de link, telefone ou nome de cliente aparece nos registros (logs) da API nos testes de envio e de download.

## Premissas

- Decisões tomadas com a recomendação adotada (ver `analise.md`): integração por link do WhatsApp (sem API oficial), link público do PDF com token, envio considerado concluído quando o servidor gera o PDF e o app abre o WhatsApp.
- O orçamento e os valores congelados vêm da HU-11 e da HU-12; o cliente e o telefone, da HU-05.
- A assinatura eletrônica aparece no PDF quando existir (HU-14); o QR Code 3D é da HU-28 e não entra aqui.
- A logo oficial fica em `vidro-api/src/main/resources/pdf/logo.png`, copiada do repositório de identidade visual; o arquivo de imagem é publicado só como recurso da API.
- Não há backup (constituição): o PDF de uma proposta enviada pode ser regenerado do orçamento congelado.

## Fora do escopo

- Envio por e-mail.
- API oficial do WhatsApp e confirmação de entrega ou leitura.
- QR Code 3D na proposta (HU-28).
- Contrato e recibo (HU-27).
