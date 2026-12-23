# Especificação: HU-28 Mostrar o projeto em 3D por QR Code

**Branch**: `028-hu-28-projeto-3d-por-qr-code`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-28-projeto-3d-por-qr-code.md](../../HUs/HU-28-projeto-3d-por-qr-code.md)
**Módulo / Fase**: Orçamentos / F3

## Cenários de usuário e testes

### Cenário 1: QR Code "Veja em 3D" na proposta (Prioridade: P1)

O Administrador abre a proposta de um orçamento e vê um QR Code com a chamada "Veja em 3D", pronto para o cliente apontar a câmera.

**Por que P1**: sem o QR Code o cliente não chega à visualização.

**Teste independente**: abrir a proposta de um orçamento e ver o QR Code com a chamada.

**Cenários de aceite**:

1. **Dado** a proposta, **quando** exibida, **então** traz um QR Code com a chamada "Veja em 3D" (CA-1).
2. **Dado** o orçamento sem link 3D ainda, **quando** a proposta abrir, **então** o link é criado e o QR Code aparece sem passo extra do administrador (FR-002).

### Cenário 2: Abrir a visualização pelo QR Code (Prioridade: P1)

O cliente aponta a câmera do celular para o QR Code e abre uma página pública, sem login, com o projeto do orçamento em 3D.

**Por que P1**: é o motivo da HU.

**Teste independente**: ler o QR Code com a câmera de um celular e ver o modelo do orçamento.

1. **Dado** o QR Code, **quando** o cliente o apontar com a câmera, **então** abre a visualização 3D do projeto daquele orçamento (CA-2).
2. **Dado** um orçamento com vários itens, **quando** a página abrir, **então** o cliente escolhe o item ("Item 1 de 3") e vê um modelo por vez (FR-007).
3. **Dado** um link inválido ou desativado, **quando** o cliente o abrir, **então** vê "Link inválido ou expirado." sem nenhuma informação do orçamento (FR-010).

### Cenário 3: Girar e aproximar o modelo (Prioridade: P1)

1. **Dado** a visualização 3D, **quando** aberta, **então** o cliente consegue girar e aproximar o modelo (CA-3): arrastar com um dedo ou com o mouse gira; pinça ou roda do mouse aproxima e afasta; o botão "Reiniciar vista" volta ao ângulo inicial (FR-006).

**Por que P1**: sem girar e aproximar não há ganho sobre o desenho plano.

**Teste independente**: abrir a página no celular, girar com um dedo e aproximar com dois.

### Cenário 4: QR Code no PDF da proposta (Prioridade: P1)

1. **Dado** a proposta em PDF, **quando** gerada, **então** o QR Code com "Veja em 3D" aparece no documento e aponta para o mesmo link da tela (CA-4, FR-012).

**Por que P1**: a proposta vai ao cliente em PDF, que é onde o QR Code será lido.

**Teste independente**: gerar o PDF da proposta, ler o QR Code com a câmera e abrir a visualização.

### Cenário 5: Desativar ou renovar o link (Prioridade: P3)

**Por que P3**: protege contra link enviado à pessoa errada; é requisito derivado, sem CA próprio na HU.

1. **Dado** o administrador na proposta, **quando** tocar em "Desativar link 3D", **então** o link deixa de funcionar, o QR Code some da proposta e dos próximos PDFs e a proposta mostra "Link 3D desativado" com o botão "Gerar novo link" (FR-011).
2. **Dado** um link desativado, **quando** o administrador tocar em "Gerar novo link", **então** um novo link, com novo QR Code, passa a valer e o antigo continua inválido (FR-011).

### Casos de borda

- Sem conexão no aparelho do cliente: a página não abre ("Sem conexão. A visualização 3D exige conexão."); sem conexão no aparelho do administrador, a proposta mostra "QR Code disponível com conexão" no lugar da imagem (FR-014).
- Aparelho sem suporte a gráficos 3D (WebGL): a página mostra "Seu aparelho não consegue exibir o 3D." e a lista de medidas (FR-017).
- Orçamento alterado depois de enviado o link: a página sempre mostra o estado atual do orçamento (FR-019).
- Orçamento sem itens com medidas: a página mostra "Este projeto ainda não tem medidas para exibir."
- Item sem tipologia reconhecida: o item aparece como placa de vidro com as medidas, sem folhas.
- Link impresso em PDF antigo depois de desativado: mostra "Link inválido ou expirado." (FR-010, FR-011).
- Falha ao gerar o QR Code no momento do PDF: a proposta em PDF sai sem o QR Code e o envio não é bloqueado (FR-012).
- Tentativa de adivinhar links: o token tem 256 bits e toda falha responde igual (FR-002, FR-010).
- Medidas muito grandes ou muito pequenas: o modelo é enquadrado automaticamente na tela (FR-008).

## Requisitos

### Requisitos funcionais

- **FR-001**: A proposta, na tela, DEVE exibir um QR Code com a chamada "Veja em 3D" (CA-1). A imagem é gerada pelo servidor em PNG.
- **FR-002**: Cada orçamento DEVE ter no máximo um link 3D vigente, criado na primeira vez que o QR Code é pedido. Se o administrador desativar o link, o sistema NÃO DEVE criar outro sozinho: um novo link só nasce por "Gerar novo link". O token DEVE ser aleatório de 256 bits (32 bytes) gerado por gerador criptográfico, codificado em texto seguro para URL (43 caracteres), sem relação com número, cliente ou data do orçamento.
- **FR-003**: O QR Code DEVE codificar o endereço público `<endereço público do app>/3d/<token>`.
- **FR-004**: A página pública `/3d/<token>` DEVE abrir sem login, buscar as medidas do orçamento e mostrar um modelo 3D gerado a partir delas, somente leitura (CA-2). Decisão sobre o formato: o modelo é montado no aparelho do cliente a partir das medidas; não há arquivo 3D nem imagem do ambiente.
- **FR-005**: A página e a resposta pública DEVEM trazer, por item, apenas: tipo (esquadria ou vidro), nome da tipologia, número de folhas, cor do perfil, tipo de vidro, largura e altura em cm e quantidade. NÃO DEVEM trazer nome, telefone ou endereço do cliente, valores em R$, número do orçamento nem observações internas.
- **FR-006**: O cliente DEVE poder girar (arrastar com um dedo ou mouse) e aproximar ou afastar (pinça ou roda do mouse) o modelo, dentro de limites de distância, com o botão "Reiniciar vista" (CA-3). O deslocamento lateral fica desativado.
- **FR-007**: Com mais de um item, a página DEVE permitir escolher o item e mostrar um modelo por vez; a quantidade aparece como texto, não como cópias do modelo.
- **FR-008**: O modelo DEVE ser proporcional às medidas informadas, com largura e altura fiéis (tolerância de 0,1%), e DEVE ser enquadrado na tela. Esquadria: marco, divisões conforme o número de folhas e vidro translúcido. Vidro: uma placa. A espessura do perfil e do vidro é fixa e ilustrativa.
- **FR-009**: A página DEVE exibir o aviso "Ilustração gerada a partir das medidas do orçamento. Cores e acabamentos podem variar." e o nome Arte Vidros com a logo.
- **FR-010**: Token inexistente, desativado ou de orçamento inexistente DEVE responder sempre com o mesmo erro 404 e a mesma mensagem "Link inválido ou expirado.", sem distinguir o motivo.
- **FR-011**: O administrador DEVE poder desativar o link e gerar um novo; o link antigo deixa de funcionar imediatamente.
- **FR-012**: O PDF da proposta DEVE incluir o QR Code com "Veja em 3D" apontando para o link vigente (CA-4). Se o QR Code não puder ser gerado, o PDF DEVE sair sem ele e o envio não é bloqueado.
- **FR-013**: As respostas da página e da API pública DEVEM impedir cache (`Cache-Control: no-store`), indexação (`X-Robots-Tag: noindex` e meta `noindex`) e envio de referência (`Referrer-Policy: no-referrer`), e NÃO DEVEM definir cookies nem carregar scripts de terceiros ou de análise. O service worker NÃO DEVE guardar a página nem a resposta.
- **FR-014**: A visualização e a geração do QR Code DEVEM exigir conexão.
- **FR-015**: As rotas administrativas DEVEM exigir sessão válida de Administrador. A única rota pública é a leitura `GET /api/publico/projeto-3d/{token}`, a única exceção ao `@PreAuthorize` de classe, listada em `PUBLICOS` do `ControllersProtegidosTest`.
- **FR-016**: O token NÃO DEVE ser registrado em log da API, e o proxy NÃO DEVE registrar o caminho das rotas `/3d/*` e `/api/publico/projeto-3d/*`.
- **FR-017**: Sem suporte a WebGL, a página DEVE mostrar a mensagem de aviso e a lista de medidas dos itens.
- **FR-018**: A página DEVE funcionar sem rolagem horizontal em 320, 390 e 820 px, em português do Brasil, com medidas em cm com vírgula decimal e sem emoji.
- **FR-019**: A página DEVE ler o orçamento a cada abertura, mostrando sempre o estado atual.

### Entidades principais

- **Link 3D**: ligação de um orçamento com um token público. Um vigente por orçamento; desativar o torna inválido.
- **Item para 3D** (leitura, sem tabela): tipo, tipologia, folhas, cor do perfil, vidro, largura, altura e quantidade, extraídos dos itens do orçamento.

## Critérios de sucesso

- **SC-001**: A página pública mostra o modelo 3D em até 3 segundos em rede 4G comum, em celular de entrada.
- **SC-002**: Em teste automatizado, 10.000 tokens gerados são todos distintos e têm 43 caracteres.
- **SC-003**: Em teste automatizado, a resposta pública não contém nome, telefone, endereço, valores em R$ nem número do orçamento.
- **SC-004**: A página pública e a proposta com o QR Code não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-005**: Em 100% dos testes, o QR Code do PDF e o da tela, lidos por decodificador, resultam no endereço do link vigente.
- **SC-006**: Depois de desativar o link, 100% das chamadas ao token antigo respondem 404.
- **SC-007**: Em teste automatizado, as dimensões do modelo gerado coincidem com as medidas do item, com tolerância de 0,1%.

## Premissas

- A proposta (HU-13) e os itens de esquadria (HU-12) existem; esta spec supõe que o orçamento expõe, por item, tipo, tipologia (nome e número de folhas, HU-08 e HU-09), cor do perfil, vidro, largura, altura e quantidade (suposições registradas em `analise.md`).
- O endereço público do app (domínio) é definido na infraestrutura e entra por configuração (`app.url-publica`, variável de ambiente em `vidro-infra`).
- Quem tiver o link vê as medidas do orçamento: é o comportamento pretendido para o cliente, mitigado por token não adivinhável, ausência de dados pessoais e possibilidade de desativar o link.
- A visualização é uma ilustração e não substitui o projeto técnico de produção.
- O protótipo `vidro-docs/prototipo` traz o bloco "Veja em 3D" na proposta (`components/Screens2.tsx`), hoje só com um aviso de funcionalidade futura.

## Fora do escopo

- Colocar o projeto dentro de uma foto do ambiente do cliente.
- Realidade aumentada, texturas realistas, iluminação do ambiente e animação de abrir folhas.
- Edição do projeto pelo cliente e comentários na página.
- Formatos de modelo 3D para download (glTF, OBJ).
