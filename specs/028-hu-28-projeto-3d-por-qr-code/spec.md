# Especificação: HU-28 Mostrar o projeto em 3D por link e QR Code

**Branch**: `028-hu-28-projeto-3d-por-qr-code`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-28-projeto-3d-por-qr-code.md](../../HUs/HU-28-projeto-3d-por-qr-code.md)
**Módulo / Fase**: Orçamentos / F3

## Cenários de usuário e testes

### Cenário 1: QR Code na proposta e no PDF (Prioridade: P1)

**Teste independente**: abrir a proposta, gerar o PDF e ler os dois QR Codes com a câmera.

1. **Dado** a proposta na tela, **então** traz um QR Code com "Veja em 3D" (CA-1).
2. **Dado** o PDF da proposta, **quando** gerado, **então** o QR Code aparece no documento (CA-2).

### Cenário 2: Link no WhatsApp (Prioridade: P1)

**Teste independente**: tocar em "Enviar por WhatsApp" e ler a mensagem montada.

1. **Dado** o envio, **quando** a mensagem for montada, **então** traz o link do PDF e, em outra linha, "Veja em 3D:" com o link da visualização (CA-3).

### Cenário 3: Abrir, girar e aproximar (Prioridade: P1)

**Teste independente**: abrir o link em janela anônima no celular.

1. **Dado** o link ou o QR Code, **quando** aberto, **então** o cliente vê o projeto em 3D sem login (CA-4).
2. **Dado** a visualização, **então** consegue girar (um dedo ou mouse) e aproximar (pinça ou roda), com "Reiniciar vista" (CA-5).

### Cenário 4: Peça sobre a foto do local (Prioridade: P2)

**Por que P2**: o link já tem valor só com a peça.

**Teste independente**: anexar uma foto, posicionar a peça, salvar e abrir o link.

1. **Dado** uma foto anexada ao orçamento, **quando** o administrador posicionar a peça e salvar, **então** o cliente vê pelo mesmo link "Ver no ambiente" com a peça sobre a foto (CA-6).
2. **Dado** um orçamento sem foto ou sem posição salva, **quando** o cliente abrir o link, **então** vê só a peça, sem a opção de ambiente (CA-7).

### Cenário 5: Desativar ou renovar o link (Prioridade: P3)

1. **Dado** "Desativar link 3D", **então** o link deixa de funcionar e sai das próximas mensagens; "Gerar novo link" cria outro (FR-012).

### Casos de borda

- Vários itens: o cliente escolhe "Item 1 de 3"; a foto mostra o item escolhido pelo administrador.
- Sem WebGL: aviso e lista de medidas (e a foto sem a peça não é exibida).
- Sem conexão: "Sem conexão. A visualização 3D exige conexão.".
- Item posicionado removido do orçamento ou medidas alteradas em rascunho: posição apagada se o item sumir; se só mudar a medida, a peça muda de proporção.
- PDF guardado de um envio anterior a esta HU: não tem QR Code; a mensagem de um novo envio leva o link.
- Novo link depois de enviado: o QR Code do PDF guardado continua apontando para o antigo, que não funciona; a tela avisa.
- Foto com formato ou tamanho inválido: "Envie uma foto JPG ou PNG de até 2 MB.".
- Falha no QR Code ao gerar o PDF: o PDF sai sem ele e o envio segue.

## Requisitos

### Requisitos funcionais

- **FR-001**: Cada orçamento DEVE ter no máximo um link 3D vigente, com token aleatório de 256 bits (43 caracteres), criado na primeira vez em que for preciso (tela, PDF ou envio) e nunca recriado sozinho depois de desativado.
- **FR-002**: A proposta na tela DEVE mostrar o QR Code com "Veja em 3D", gerado pelo servidor.
- **FR-003**: O PDF, inclusive o guardado no primeiro envio, DEVE conter o mesmo QR Code; o link é criado antes de gerar o PDF.
- **FR-004**: A mensagem do WhatsApp DEVE incluir o link 3D vigente.
- **FR-005**: A página pública `/3d/<token>` DEVE abrir sem login e montar o modelo no aparelho do cliente a partir das medidas e da tipologia atuais.
- **FR-006**: O cliente DEVE poder girar e aproximar, com limites, e reiniciar a vista.
- **FR-007**: A resposta pública DEVE trazer só: tipo, tipologia, folhas, cor do perfil, vidro, largura, altura, quantidade e, se houver, a posição na foto. Nunca nome, telefone, endereço, valores, número do orçamento ou observações.
- **FR-008**: O administrador DEVE poder anexar, trocar e excluir uma foto do local por orçamento (JPG ou PNG, até 2 MB depois de reduzida no aparelho para no máximo 1600 px).
- **FR-009**: O servidor DEVE conferir o conteúdo do arquivo e regravar a imagem sem metadados (inclusive localização).
- **FR-010**: O administrador DEVE escolher o item e posicionar a peça sobre a foto (arrastar, tamanho, rotação e giro lateral) e salvar; alterar foto ou posição não muda valores e vale em qualquer situação menos Recusado.
- **FR-011**: A página só DEVE oferecer "Ver no ambiente" quando houver foto e posição salvas.
- **FR-012**: O administrador DEVE poder desativar o link e gerar outro.
- **FR-013**: Token inexistente, desativado ou mal formado DEVE responder sempre 404 "Link inválido ou expirado.".
- **FR-014**: Respostas públicas, inclusive a foto, DEVEM ter `no-store`, `noindex` e `no-referrer`, sem cookies, sem scripts de terceiros e fora do cache do service worker; o token não vai para log da aplicação nem do proxy.
- **FR-015**: A tela de anexar a foto DEVE avisar "A foto aparece para quem tiver o link. Evite pessoas e documentos.".
- **FR-016**: Rotas administrativas exigem Administrador; só as duas leituras públicas são abertas.
- **FR-017**: A página DEVE mostrar a logo e "Ilustração gerada a partir das medidas do orçamento. Cores e acabamentos podem variar.".
- **FR-018**: Telas em 320, 390 e 820 px, pt-BR, sem emoji; visualização e edição exigem conexão.

## Critérios de sucesso

- **SC-001**: Modelo visível em até 3 s em 4G e celular de entrada.
- **SC-002**: Resposta pública sem nenhum dado proibido pelo FR-007, em teste automatizado.
- **SC-003**: QR Code da tela e do PDF decodificam no link vigente em 100% dos testes.
- **SC-004**: A peça aparece na mesma posição relativa da foto em telas de 320 px a desktop, com diferença de até 1%.
- **SC-005**: Nenhuma foto servida contém metadados EXIF.

## Premissas

- HU-12 e HU-13 existem (já implementadas na `dev` da API).
- A produção guarda arquivos de forma persistente e conhece o endereço público (ver `plan.md`, Riscos).

## Fora do escopo

- Realidade aumentada pela câmera, reconstrução do ambiente em 3D, edição pelo cliente e download do modelo.
