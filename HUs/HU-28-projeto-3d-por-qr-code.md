# HU-28: Mostrar o projeto em 3D por QR Code

**Como** Administrador,
**quero** que o cliente veja em 3D como a esquadria ou o vidro ficará, abrindo um QR Code na proposta,
**para** ajudar o cliente a decidir e reduzir dúvidas.

**Módulo:** Orçamentos
**Fase:** F3

## Critérios de aceite
1. **Dado** a proposta, **quando** exibida, **então** traz um QR Code com a chamada "Veja em 3D".
2. **Dado** o QR Code, **quando** o cliente o apontar com a câmera, **então** abre a visualização 3D do projeto daquele orçamento.
3. **Dado** a visualização 3D, **quando** aberta, **então** o cliente consegue girar e aproximar o modelo.
4. **Dado** a proposta em PDF, **quando** gerada, **então** o QR Code aparece no documento.

## Regras e observações
- A confirmar: formato da visualização (modelo 3D gerado a partir das medidas ou imagem do ambiente) e quem a gera.
- A visualização exige conexão.

## Fora do escopo
- Colocar o projeto dentro de uma foto do ambiente do cliente.

## Dependências
- HU-13 e HU-12.
