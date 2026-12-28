# HU-34: Mostrar a maquete 3D de vidro temperado (Blindex) com alumínio apenas de fixação

**Como** Administrador,
**quero** que a maquete 3D de uma janela, porta, box, guarda-corpo ou divisória de vidro temperado mostre o vidro como peça principal, sem moldura de alumínio em volta, e o alumínio e as ferragens só onde prendem, guiam ou deslizam o vidro,
**para** o cliente ver o produto que a vidraçaria realmente vende (Blindex) e eu conferir as ferragens certas antes de comprar e instalar.

**Módulo:** Orçamentos
**Fase:** F3

Revisa a [HU-33](HU-33-maquete-3d-pronta-com-ferragens.md), que desenhou janelas e portas como esquadrias de alumínio completas (marco, folhas com moldura). A maquete da HU-33 passa a valer só para a esquadria de alumínio cadastrada.

## Critérios de aceite
1. **Dado** um item de janela de correr de vidro temperado, **quando** o 3D for aberto, **então** mostra folhas de vidro (8 ou 10 mm) sem marco e sem moldura, com trilho superior e trilho inferior de alumínio, roldanas presas ao vidro por cantoneiras, puxador ou fecho e vedação; as folhas se sobrepõem em trilhos paralelos.
2. **Dado** um item de porta de abrir, pivotante ou de correr de vidro temperado, **quando** o 3D for aberto, **então** mostra o vidro sem marco, com as ferragens reais do modelo (dobradiças de canto, pivôs, fechadura, puxador tubular; ou trilho superior com ferragens de suspensão e guia no piso), e nada de moldura.
3. **Dado** um item de box (frontal, de canto ou de abrir), **quando** o 3D for aberto, **então** mostra vidro com perfis U ou cantoneiras nas paredes, trilhos finos, roldanas, toalheiro ou puxador, borrachas e dobradiças de box conforme o modelo.
4. **Dado** um item de janela maxim-ar, basculante, pivotante, fixa ou de abrir de vidro temperado, **quando** o 3D for aberto, **então** mostra o vidro com dobradiças, braços limitadores, pivôs, fecho, perfil U ou grampos, sem moldura de alumínio.
5. **Dado** um item de guarda-corpo, sacada ou cortina de vidro, divisória, vitrine, fachada, vidro liso, espelho ou tampo, **quando** o 3D for aberto, **então** mostra o padrão Blindex daquele produto (botões, perfil U, trilhos, aranhas, pés e calços).
6. **Dado** um item de esquadria de alumínio cadastrada (linha e cor do catálogo de alumínio), **quando** o 3D for aberto, **então** continua mostrando a esquadria de alumínio completa.
7. **Dado** o 3D do sistema, **quando** o administrador escolher "Estilo" ou "Ver como", **então** a maquete passa para o estilo e o modelo escolhidos, sem gravar nada.
8. **Dado** a maquete, **quando** exibida, **então** o vidro mostra espessura proporcional, borda com aresta visível e leve tom do material; o alumínio usa a cor cadastrada; as ferragens aparecem em inox, cromado ou preto fosco.
9. **Dado** o 3D, **quando** exibido, **então** a lista de ferragens reflete os componentes do modelo Blindex, rotulada "Lista sugerida" e sem preço.
10. **Dado** "Afastar as peças", "Reiniciar vista", falta de WebGL e a visão sobre a foto do ambiente, **então** continuam funcionando como na HU-33.
11. **Dado** a página pública, **quando** aberta, **então** não traz preço, custo nem dado do cliente.

## Regras e observações
- O orçamento de vidro não escolhe tipologia: o item de vidro traz o nome do material; o de esquadria só aceita tipologia de alumínio (HU-11 e HU-12). Por isso o estilo é deduzido do tipo do item e "Estilo" permite trocar na tela.
- A maquete é gerada no aparelho a partir das medidas e do modelo, sem arquivo 3D externo.
- Furos e recortes não são inventados: o orçamento não os guarda.
- As ferragens reais (nomes, roldanas, fechos, vedações) dependem do catálogo da vidraçaria; a lista é sugerida.

## Fora do escopo
- Arquivo 3D externo, realidade aumentada, edição e preço da lista, gravar ferragens no orçamento, esquadria de alumínio nova.

## Dependências
- HU-11, HU-12 e HU-33.
