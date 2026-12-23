# HU-28: Mostrar o projeto em 3D por link e QR Code

**Como** Administrador,
**quero** que o cliente veja em 3D como a porta, a janela ou o vidro ficará, sozinho e no ambiente dele, abrindo um link ou um QR Code da proposta,
**para** ajudar o cliente a decidir e reduzir dúvidas.

**Módulo:** Orçamentos
**Fase:** F3

## Critérios de aceite
1. **Dado** a proposta, **quando** exibida, **então** traz um QR Code com a chamada "Veja em 3D".
2. **Dado** a proposta em PDF, **quando** gerada, **então** o QR Code aparece no documento.
3. **Dado** o envio da proposta por WhatsApp, **quando** a mensagem for montada, **então** ela traz, junto do PDF, o link da visualização 3D.
4. **Dado** o link ou o QR Code, **quando** o cliente o abrir no celular, **então** vê a visualização 3D do projeto daquele orçamento, sem precisar de login.
5. **Dado** a visualização 3D, **quando** aberta, **então** o cliente consegue girar e aproximar a peça.
6. **Dado** uma foto do local anexada ao orçamento, **quando** o administrador posicionar a peça sobre a foto e salvar, **então** o cliente consegue ver pelo mesmo link como a peça fica no ambiente.
7. **Dado** um orçamento sem foto do local, **quando** o cliente abrir o link, **então** vê somente a peça, sem a opção de ambiente.

## Regras e observações
- O modelo 3D é gerado a partir das medidas e da tipologia do orçamento.
- O link é difícil de adivinhar e não mostra valores nem dados pessoais do cliente.
- A visualização exige conexão.
- A confirmar: se o link expira junto com a validade da proposta.

## Fora do escopo
- Realidade aumentada pela câmera do cliente.
- Reconstrução do ambiente em 3D.

## Dependências
- HU-12 e HU-13.
