# Especificação: HU-34 Mostrar a maquete 3D de vidro temperado (Blindex) com alumínio apenas de fixação

**Branch**: `034-hu-34-maquete-3d-blindex`
**Criada em**: 2026-12-28
**Status**: Especificada
**Origem**: [HUs/HU-34-maquete-3d-de-vidro-temperado-blindex.md](../../HUs/HU-34-maquete-3d-de-vidro-temperado-blindex.md)
**Módulo / Fase**: Orçamentos / F3
**Revisa**: [HU-33](../033-hu-33-maquete-3d-pronta-com-ferragens/spec.md)

## Contexto e correção

A HU-33 desenhou as janelas e as portas como **esquadrias de alumínio completas**: marco em volta, folhas com moldura e o vidro "dentro" do alumínio. O dono da vidraçaria corrigiu: o negócio é **vidro temperado (Blindex)**. Nele o vidro é o protagonista, não há moldura em volta de cada folha, e o alumínio só aparece onde prende, guia ou desliza o vidro (trilhos, perfis U, cantoneiras e ferragens).

Esta HU **revisa a HU-33**: a geometria, a lista de ferragens e as capturas passam a seguir o padrão Blindex. O desenho de alumínio completo da HU-33 não é apagado: continua valendo apenas para o item que é de fato uma **esquadria de alumínio cadastrada** (HU-12). A HU-33 recebe a marca "Revisada pela HU-34" e o seu histórico fica intacto.

## O fluxo real do orçamento (deduzido do código e das specs)

| Item | Como entra no orçamento | O que o 3D recebe | Estilo padrão |
|---|---|---|---|
| Vidro (HU-11) | Material de vidro (por exemplo "Temperado incolor 8mm"), largura, altura e quantidade; sem tipologia, sem linha, sem cor de perfil | `tipo` VIDRO, nome do material, `modelo` e `categoria` nulos | **Blindex** |
| Esquadria (HU-12) | Tipologia **somente de categoria Alumínio**, linha do perfil, cor, tipo de vidro, medidas | `tipo` ESQUADRIA, `modelo`, `categoria` ALUMINIO, folhas, cor do perfil | **Alumínio** |

Consequências: uma janela de vidro temperado é um item de **vidro**, e o modelo (janela de correr, box, porta pivotante) vem do nome do material ou de "Ver como". As tipologias de vidro temperado da biblioteca (Box frontal, Porta pivotante, Guarda-corpo) não entram na esquadria, que filtra categoria Alumínio. Quando uma tipologia vier com categoria VIDRO_TEMPERADO ou VIDRO_COMUM, o estilo é Blindex. Quando o sistema não permite distinguir (uma janela de vidro temperado orçada como esquadria de alumínio), o administrador escolhe o estilo em "Estilo" (decisão D2 da pesquisa).

## Cenários de usuário e testes

### Cenário 1: Janela de correr Blindex (Prioridade: P1)

**Teste independente**: abrir o 3D de um item de vidro "Temperado incolor 8mm Janela de correr 2 folhas" e conferir a captura.

1. **Dado** o item, **então** aparecem duas folhas de vidro de 8 mm sem marco, o trilho superior e o trilho inferior de alumínio, perfis U laterais finos, roldanas fixadas ao vidro por cantoneiras, puxador concha, fecho e escovas, com as folhas em trilhos paralelos (CA-1).
2. **Dado** a maquete, **então** não existe peça de moldura de alumínio em volta de nenhuma folha (teste automatizado, SC-001).

### Cenário 2: Portas Blindex (Prioridade: P1)

1. **Dado** uma porta de abrir, **então** o vidro é uma placa lapidada sem marco, com dobradiças de canto (topo e base), fechadura e puxador tubular com apoios (CA-2).
2. **Dado** uma porta pivotante, **então** há pivô superior, pivô inferior de piso, fechadura de canto e puxador tubular.
3. **Dado** uma porta de correr, **então** há trilho superior com roldanas, ferragens de suspensão (cavaletes) prendendo o vidro, guia no piso, puxador e fechadura.
4. **Dado** uma porta camarão, **então** as folhas de vidro se dobram em zigue-zague, penduradas no trilho superior, com dobradiças vidro com vidro.

### Cenário 3: Box, janelas e demais produtos (Prioridade: P1)

1. **Dado** um box, **então** há perfis U ou cantoneiras nas paredes, trilhos finos, roldanas, toalheiro ou puxador, borrachas e dobradiças de box conforme o modelo (CA-3).
2. **Dado** maxim-ar, basculante, pivotante, fixa ou janela de abrir, **então** há dobradiças, braços limitadores, pivôs, fecho, perfil U ou grampos e nenhuma moldura (CA-4).
3. **Dado** guarda-corpo, sacada, cortina de vidro, divisória, vitrine, fachada, vidro liso, espelho ou tampo, **então** cada um mostra o padrão Blindex do produto (CA-5).

### Cenário 4: Esquadria de alumínio cadastrada (Prioridade: P1)

1. **Dado** um item de esquadria de alumínio (linha, cor e tipologia do catálogo), **então** o 3D continua com marco, folhas com moldura e a cor do perfil cadastrada (CA-6).

### Cenário 5: Estilo e "Ver como" no sistema (Prioridade: P2)

1. **Dado** o 3D do sistema, **quando** o administrador escolher "Estilo" (Do item, Vidro temperado Blindex, Esquadria de alumínio) e "Ver como", **então** a maquete e a lista mudam só na tela (CA-7).

### Cenário 6: Aparência, lista e o que não muda (Prioridade: P1)

1. **Dado** a maquete, **então** o vidro mostra espessura proporcional (8 ou 10 mm), aresta visível e leve tom do material; ferragens em inox, cromado ou preto fosco (CA-8).
2. **Dado** o 3D, **então** a lista reflete os componentes Blindex do modelo, rotulada "Lista sugerida", sem preço (CA-9).
3. **Dado** "Afastar as peças", "Reiniciar vista", falta de WebGL e visão sobre a foto, **então** funcionam como na HU-33 (CA-10).
4. **Dado** a página pública, **então** sem preço, custo ou dado do cliente (CA-11).

### Casos de borda

- Vidro de 6 mm ou 12 mm no nome do material: usa a espessura do nome, limitada de 3 a 25 mm; sem número, 8 mm.
- Peça pequena (menos de 40 cm de lado): ferragens e trilhos reduzem em proporção, com tamanho mínimo, e o vidro continua sendo a peça principal; nunca vira moldura.
- Janela de correr com 5 folhas ou mais: usa o número informado, em até três trilhos paralelos.
- Item de vidro sem palavra-chave de modelo (apenas "Temperado incolor 8mm"): vidro liso Blindex com botões, como na HU-33.
- Tipologia própria de alumínio com nome livre: continua esquadria de alumínio; "Estilo" permite ver como Blindex.
- API antiga sem `modelo` e `categoria`: o estilo sai só do tipo do item.
- Quantidade maior que 1: a lista mostra "por peça" e "no item".

## Requisitos

### Requisitos funcionais

- **FR-001**: A maquete DEVE ter dois estilos, **Blindex** (vidro temperado) e **alumínio** (esquadria cadastrada), escolhidos por `estiloDoItem` (tipo do item e categoria da tipologia) e trocáveis por "Estilo" no sistema.
- **FR-002**: No estilo Blindex NENHUMA peça de marco ou de moldura de folha (papéis `marco` e `perfilFolha`) pode existir; o alumínio aparece só como trilho, guia, perfil U, cantoneira e ferragem.
- **FR-003**: O vidro DEVE ser a maior peça da maquete, com espessura proporcional (8 ou 10 mm, ou a do nome do material) e borda com aresta visível.
- **FR-004**: As 21 famílias da HU-33 DEVEM ter o desenho Blindex descrito na tabela de montagem abaixo, com as proporções reais das ferragens (roldana, dobradiça, puxador, fechadura).
- **FR-005**: A maquete NÃO DEVE inventar furos ou recortes que o orçamento não tem; as ferragens são braçadeiras, cantoneiras e grampos que abraçam o vidro.
- **FR-006**: Perfil de alumínio usa a cor cadastrada (item de esquadria) ou alumínio natural (vidro); vidro usa a cor do material; ferragens em inox, cromado ou preto fosco; vedação preta.
- **FR-007**: A lista de ferragens DEVE refletir os componentes Blindex do modelo (tabela abaixo), rotulada "Lista sugerida", sem preço; no estilo alumínio, a lista da HU-33.
- **FR-008**: O sistema DEVE oferecer "Estilo" além de "Ver como"; a escolha vale só na tela e não grava.
- **FR-009**: "Afastar as peças", "Reiniciar vista", fallback em texto sem WebGL e visão sobre a foto DEVEM continuar funcionando.
- **FR-010**: A página pública NÃO DEVE trazer preço, custo nem dado do cliente; a API não muda (o item já traz `tipo`, `modelo` e `categoria`).
- **FR-011**: Desempenho em celular: geometrias reaproveitadas, sem textura, no máximo 400 peças; o reflexo do ambiente usa um mapa gerado uma só vez.
- **FR-012**: Telas em 320, 390 e 820 px, pt-BR, sem emoji.
- **FR-013**: A HU-33 DEVE ser marcada como revisada pela HU-34, sem apagar o seu histórico.

### Tabela de montagem Blindex por família

Medidas típicas: vidro 8 mm (janelas, box, portas leves) ou 10 mm (portas, guarda-corpo, tampo); alumínio e inox só nas peças listadas.

| Família | Vidro | Alumínio de fixação | Ferragens (inox, cromado ou preto) | Vedação |
|---|---|---|---|---|
| Janela de correr (2, 3, 4, 6 folhas) | Folhas sem marco, em trilhos paralelos, com trespasse | Trilho superior, trilho inferior, perfil U lateral fino | Roldana (2 por folha móvel) com cantoneira na base, puxador concha, fecho | Escova ou borracha |
| Maxim-ar | Uma folha sem moldura | Nenhum | Dobradiça superior (2), braço limitador (2), fecho | Silicone |
| Basculante | Uma folha | Nenhum | Pivô lateral (2) com braçadeira, fecho | Silicone |
| Pivotante (janela) | Uma folha | Nenhum | Pivô superior e inferior, fecho | Silicone |
| Fixa | Uma folha | Perfil U baixo na base | Grampo (2) no topo | Silicone |
| Janela de abrir | 1 ou 2 folhas | Nenhum | Dobradiça (2 por folha), fecho | Borracha |
| Porta de abrir | Uma ou duas folhas | Nenhum | Dobradiça de canto (topo e base), dobradiça central, fechadura de canto, puxador tubular com apoios | Batente |
| Porta de correr | Folhas penduradas | Trilho superior com roldanas, guia de piso | Cavalete de suspensão (2 por folha), puxador, fechadura | Escova |
| Porta pivotante | Uma folha | Nenhum | Pivô superior, pivô inferior de piso, fechadura de canto, puxador tubular | Batente |
| Porta camarão | Folhas dobráveis | Trilho superior | Roldana superior, dobradiça vidro com vidro, trinco | Escova |
| Box frontal | Folhas fixas e móveis | Trilho superior fino, trilho inferior, perfil U nas paredes | Roldana superior, toalheiro, cantoneira | Borracha |
| Box de canto | Frontal mais lateral fixa | Idem, mais perfil U do canto | Roldana, toalheiro, suporte de canto | Borracha |
| Box de abrir | Fixa e porta | Perfil U na parede | Dobradiça de box (2), puxador | Borracha magnética |
| Guarda-corpo | Painéis lado a lado | Nenhum (ou perfil U baixo no piso por "Ver como") | Botão inox (4 por painel), corrimão tubular | Nenhuma |
| Sacada e cortina de vidro | Folhas recolhíveis | Trilho superior, trilho inferior | Roldana, puxador, trava | Escova |
| Divisória | Painéis | Perfil U baixo no piso e no teto | Presilha vidro com vidro | Silicone |
| Vitrine | Caixa de vidro com prateleiras | Perfil U na base | Suporte de prateleira, fechadura | Cola e silicone |
| Fachada e pele de vidro | Painéis com junta | Nenhum | Aranha (spider) ou botão em cada junta | Silicone estrutural |
| Vidro liso | Placa | Nenhum | Botão ou calço | Silicone |
| Espelho | Espelho | Nenhum | Botão, fita ou cola | Nenhuma |
| Tampo | Placa deitada | Nenhum | Pé de apoio, botão ou calço | Nenhuma |

As nomenclaturas e os kits reais dependem do fornecedor (ver Lacunas em `analise.md`).

## Critérios de sucesso

- **SC-001**: Em teste automatizado, nenhuma família Blindex tem peça de marco ou de moldura de folha, e o vidro é a peça de maior área.
- **SC-002**: A esquadria de alumínio cadastrada mantém marco e moldura (teste de regressão da HU-33).
- **SC-003**: Cada família tem teste de peças, de proporção e captura de conferência aberta e avaliada a olho.
- **SC-004**: A página pública continua sem preço, custo e dado do cliente.
- **SC-005**: Maquete visível em até 3 s em celular de entrada.

## Premissas

- A espessura padrão é 8 mm; guarda-corpo, porta e tampo usam 10 mm quando o nome do material indicar.
- O orçamento não guarda ferragens: a lista é sugerida por modelo.
- A esquadria de alumínio é outro produto, vendido a partir do catálogo de alumínio; seu desenho não muda.
- Os nomes e tipos de ferragem (roldana, fecho, vedação) são premissas a confirmar com os donos (`research.md`).

## Fora do escopo

- Arquivo 3D externo, realidade aumentada, edição e preço da lista, gravar ferragens ou tipologia temperada no orçamento (pode virar HU própria), mudança na API.
