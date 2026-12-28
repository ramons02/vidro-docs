# HU-33: Mostrar a maquete 3D pronta da peça, com a lista de ferragens

**Como** Administrador,
**quero** que o 3D do orçamento mostre a maquete pronta de cada modelo (janela de 2 folhas, porta, box, guarda-corpo, espelho, tampo e os demais), com os perfis e as ferragens no lugar, e a lista do que é preciso para fazer e instalar,
**para** o cliente entender como a peça será de verdade, e não apenas uma placa de vidro, e eu conferir as ferragens antes de comprar e instalar.

**Módulo:** Orçamentos
**Fase:** F3

> **Revisada pela [HU-34](HU-34-maquete-3d-de-vidro-temperado-blindex.md):** a maquete de janelas e portas desta HU desenhava esquadrias de alumínio completas, mas a vidraçaria vende vidro temperado (Blindex). O desenho de alumínio completo vale agora só para a esquadria de alumínio cadastrada; o vidro temperado segue o padrão Blindex. O histórico abaixo fica como foi aprovado.

## Critérios de aceite
1. **Dado** um item de janela de correr de 2 folhas, **quando** o 3D for aberto, **então** mostra a maquete pronta: marco, trilhos, duas folhas em planos diferentes, vidro, fecho, puxador e roldanas, nas proporções das medidas.
2. **Dado** um item de qualquer outro modelo do catálogo (janelas de 1, 3, 4 e 6 folhas, maxim-ar, basculante, pivotante, fixa; portas de abrir, de correr, pivotante e camarão; box frontal, de canto e de abrir; guarda-corpo, sacada, cortina de vidro, divisória, vitrine e fachada), **quando** o 3D for aberto, **então** mostra a maquete pronta daquele modelo, com as ferragens dele.
3. **Dado** um item de vidro liso, espelho ou tampo, **quando** o 3D for aberto, **então** mostra a espessura, o acabamento da borda (lapidado, bisotê ou polido) quando o nome do material o indicar, e os fixadores do produto, sem cair em uma placa lisa sem motivo.
4. **Dado** a maquete, **quando** exibida, **então** o perfil usa a cor cadastrada, o vidro usa a cor do material e as ferragens aparecem em tom metálico ou preto.
5. **Dado** o 3D do sistema ou a página pública do cliente, **quando** exibidos, **então** trazem a lista de ferragens e perfis da peça com nome e quantidade.
6. **Dado** que o orçamento não guarda ferragens, **quando** a lista for exibida, **então** vem rotulada como "Lista sugerida" para o modelo, sem preço.
7. **Dado** a visão do sistema, **quando** a lista for exibida, **então** indica, para cada ferragem, o material parecido já cadastrado em Materiais, quando houver.
8. **Dado** a maquete, **quando** o usuário ativar "Afastar as peças", **então** as peças se afastam para mostrar cada uma; ao desativar, voltam.
9. **Dado** um aparelho sem 3D, **quando** o 3D for aberto, **então** as medidas e a lista de ferragens aparecem em texto.
10. **Dado** a visualização sobre a foto do ambiente, **quando** usada, **então** continua funcionando com a maquete.
11. **Dado** a página pública, **quando** aberta, **então** não traz preço, custo nem dado do cliente.

## Regras e observações
- A maquete é gerada no aparelho a partir das medidas e do modelo, sem arquivo 3D externo.
- O orçamento de vidro não escolhe um modelo de vidro temperado (box, guarda-corpo, porta): o modelo é deduzido do nome do material e da tipologia. O sistema também permite ver a peça "como" outro modelo, sem gravar.
- A lista sugerida usa quantidades padrão por modelo; as ferragens reais do catálogo dependem da vidraçaria.
- O aviso de ilustração permanece.

## Fora do escopo
- Arquivo 3D externo, realidade aumentada, edição da lista de ferragens e preço das ferragens.
- Gravar no orçamento as ferragens da peça (pode virar HU própria).

## Dependências
- HU-06, HU-08, HU-12 e HU-28.
