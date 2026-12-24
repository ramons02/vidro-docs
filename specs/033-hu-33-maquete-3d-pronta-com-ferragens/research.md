# Pesquisa: HU-33

## D1: Geometria procedural por família

**Decisão**: caixas e cilindros do `three`, descritos em dados (`Peca`) por funções puras em `lib/projeto3d/maquete`, testáveis sem WebGL.
**Motivo**: sem arquivo externo (D1 da HU-28), sem textura, poucas geometrias.
**Alternativa descartada**: modelos GLB, pesados para celular e sem relação com as medidas.

## D2: Escolha da família

**Decisão**: `resolverFamilia(item)` por palavras-chave no nome normalizado (sem acento), depois por `modelo`, `categoria` e folhas; para vidro, pelo nome do material.
**Motivo**: tipologias próprias têm nome livre; o orçamento de vidro não escolhe tipologia temperada (só alumínio, ver `EsquadriaService`).
**Ordem**: palavra-chave mais específica primeiro (guarda-corpo, camarão, pivotante, basculante, maxim, canto) antes de "correr" e "abrir".

## D3: Lista de ferragens

**Decisão**: calculada no app a partir da mesma família e das folhas, como "Lista sugerida", com palavras-chave para achar o material de Materiais (categorias FERRAGEM, ACESSORIO, PERFIL) na visão do sistema.
**Motivo**: o orçamento não guarda ferragens; `ItensMaterialAdaptador` (HU-26) já registra que hoje nada entra por ali. Sem preço.
**Alternativa**: gravar ferragens por item, o que exige migração e tela de edição; fora do escopo, vira lacuna.

## D4: API

**Decisão**: `ItemProjeto3dDTO` ganha `modelo` e `categoria` (da tipologia por `tipologia_id`); sem migração.
**Motivo**: o nome congelado no item não diz se a tipologia é porta ou janela quando for própria.

## D5: Visão explodida

**Decisão**: deslocamento radial e em profundidade por papel da peça, calculado por função pura e aplicado à posição das malhas.

## D6: Legibilidade

**Decisão**: fundo de tom médio, arestas escuras (`EdgesGeometry`) nas peças opacas, sem modo escuro próprio.
