# Pesquisa: HU-34

Conhecimento do mercado brasileiro de vidro temperado (linha Blindex e equivalentes: kits de box, de porta de vidro, de janela e de guarda-corpo vendidos por casas de ferragens para vidraçaria). Nada aqui foi medido na vidraçaria: o que é premissa está marcado **[confirmar]** e vai para as lacunas de `analise.md`.

## D1: Como cada produto é montado de verdade

### Janela de correr de vidro temperado

- Folhas de vidro temperado de 8 mm (10 mm em vãos grandes), **sem marco lateral** e sem moldura.
- **Trilho superior e trilho inferior** de alumínio (perfil com canais paralelos, um canal por plano de folha). Folhas se sobrepõem em canais diferentes, com trespasse de 2 a 3 cm.
- Roldanas (rodízios) **fixadas na base do vidro** por perfis ou cantoneiras pequenas (kit de roldana que abraça o canto inferior), correndo no trilho inferior. A folha de cima só se guia, sem roldana.
- Fecho: tipo **concha** (puxador embutido em furo redondo no vidro, que também serve de fecho com a outra folha) ou **puxador de alumínio** colado/parafusado; trava (fecho) no trespasse.
- Guia ou perfil U nas laterais, quando há; vedação por escova ou borracha nas arestas verticais. **[confirmar]** se a vidraçaria usa perfil U lateral ou deixa a folha fixa em silicone.

### Porta de abrir e pivotante

- Sem marco. Vidro de 8 a 10 mm com **bordas lapidadas** e recortes para ferragem (sem desenhar os furos, ver D4).
- Dobradiças: **de canto** (uma no topo e uma na base, abraçam o canto do vidro, fixadas no piso/teto ou na parede), **dobradiça central** lateral em portas de abrir maiores; ou **pivô superior e pivô inferior de piso** (pivotante). **Mola hidráulica de piso** quando a porta é vai e vem **[confirmar]**.
- Fechadura: **de canto/piso** (caixa que abraça o canto inferior do lado livre) ou central; puxador **tubular** em inox (de 40 a 120 cm) com dois apoios, ou concha. Batente em U baixo no piso, se houver.

### Porta de correr de vidro

- **Trilho superior** de alumínio (caixa com carrinhos de roldana) fixado na parede ou no teto; o vidro **fica pendurado** por ferragens de fixação (cavaletes ou morsas, uma de cada lado do topo) ligadas aos carrinhos.
- **Guia de piso** (pino ou perfil baixo) para a folha não balançar; puxador (tubular ou concha) e fechadura de piso ou lateral.

### Porta camarão

- Folhas de vidro dobráveis, penduradas num trilho superior; dobradiças vidro com vidro entre as folhas (articuladas), roldana superior em cada junta, trinco na folha livre. **[confirmar]** o nome na vidraçaria.

### Box de banheiro

- **Frontal (de correr)**: trilho superior fino (perfil U invertido) e, em alguns kits, trilho inferior baixo; roldanas **na parte de cima** das folhas móveis, folhas fixas presas por perfil U (ou cantoneiras) na parede e no piso; **toalheiro** (barra horizontal que é também puxador) ou puxador; borracha de vedação (batente) nas arestas e no piso.
- **De canto**: duas faces (frontal mais lateral fixa) com perfil U nas paredes e no canto, mesma ferragem.
- **De abrir**: folha com **dobradiça de box** (duas ou três, placas que abraçam o vidro e fixam na parede ou no vidro fixo), puxador, borracha magnética.

### Janelas maxim-ar, basculante e pivotante de vidro

- Maxim-ar: **dobradiças** no topo, **braços limitadores** (articulados) nas laterais, fecho na base. Basculante: **pivôs** laterais no meio. Pivotante: pivôs superior e inferior no centro. Todas **sem moldura**; o vidro é fixado no vão por silicone e as ferragens ficam presas à parede.

### Fixa

- Vidro com **perfil U** (base e, às vezes, topo) ou **botões/grampos**; vedação em silicone.

### Guarda-corpo, sacada e cortina de vidro

- Guarda-corpo: **botões** (dois, quatro ou seis por painel, em inox) ou **perfil U baixo** no piso; **corrimão tubular** de inox no topo quando exigido. Painéis lado a lado com 1 cm de junta.
- Sacada/cortina de vidro: folhas recolhíveis penduradas em **trilho superior** com guia no **trilho inferior** baixo; puxador e trava.

### Divisória, vitrine, fachada

- Divisória: **perfil U** no piso e no teto, ou ferragens de fixação (presilhas, grampos); vidro com vidro com silicone.
- Vitrine: caixa de vidro colada ou com cantoneiras, base com perfil, **suportes de prateleira** (pinos) e fechadura.
- Fachada/pele de vidro: **aranhas (spider)** de inox ou **botões** nas juntas dos painéis, com junta de silicone estrutural; sem montantes de alumínio na frente.

### Vidro liso, espelho, tampo

- Vidro liso: botões ou calços; espelho: botões, fita dupla face ou cola; tampo: **pés/apoios**, botões, calços de borracha.

## D2: Estilo (Blindex ou alumínio) e fluxo do orçamento

**Decisão**: `estiloDoItem(item)`: categoria VIDRO_TEMPERADO ou VIDRO_COMUM, ou item de vidro, resulta em **Blindex**; item de esquadria (tipologia ALUMINIO) resulta em **alumínio**. O sistema ganha **"Estilo"** (Do item, Vidro temperado Blindex, Esquadria de alumínio).
**Evidência**: `EsquadriaService` filtra `CategoriaTipologia.ALUMINIO` (HU-12, FR-001); a biblioteca (V8_2) tem Box, Porta pivotante e Guarda-corpo como VIDRO_TEMPERADO, que só entram como item de vidro (HU-11); item de vidro tem material, largura, altura e quantidade, sem tipologia.
**Alternativa descartada**: tudo Blindex. A vidraçaria também vende esquadria de alumínio de verdade (Suprema 25, Gold, Linha 32 Pesada), que deve manter marco e moldura.
**Risco**: um dono que orce uma janela de vidro temperado como "esquadria de alumínio" vê alumínio; a escolha "Estilo" resolve na tela. Se os donos preferirem, o padrão inverte em uma linha (`estiloDoItem`).

## D3: Geometria

**Decisão**: continua procedural (D1 da HU-33). Cada família ganha um construtor Blindex em `lib/projeto3d/maquete/blindex*.ts`; o código de alumínio da HU-33 fica nos arquivos atuais, chamado quando o estilo é alumínio. Não há papel novo: a cantoneira e a braçadeira são peças de papel `ferragem` e os trilhos e perfis U são de papel `trilho`; os papéis `marco` e `perfilFolha` não aparecem no Blindex.

## D4: Furos e recortes

**Decisão**: não desenhar furos. O orçamento não os guarda (HU-11), e inventá-los criaria uma promessa de produção. As ferragens são desenhadas como braçadeiras, cantoneiras e grampos que **abraçam** o vidro (um pouco mais grossas que a folha). O puxador concha é um anel metálico que atravessa a folha, o único caso em que a peça é desenhada "vazando" o vidro.

## D5: Aparência do vidro

**Decisão**: vidro com opacidade e cor do material (como na HU-33), arestas mais marcadas (linha de contorno verde-azulada, típica da borda do vidro temperado visto de lado), **mapa de ambiente** gerado uma só vez (`RoomEnvironment` com `PMREMGenerator`) para o inox e o vidro terem reflexo, e um leve reflexo diagonal de brilho. Ferragens: inox (metalness alto), cromado e preto fosco; vedação preta fosca.
**Desempenho**: o mapa de ambiente é pré-filtrado uma única vez e descartado com a cena; sem textura de arquivo.

## D6: Lista de ferragens

**Decisão**: a lista sai da própria maquete (cada peça tem sua chave), como na HU-33, com um catálogo ampliado: trilho superior e inferior, perfil U, cantoneira de roldana, cavalete de suspensão, guia de piso, dobradiça de canto, dobradiça de box, pivô superior e inferior, toalheiro, puxador concha, aranha. No estilo alumínio a lista é a da HU-33.

## D7: API

**Decisão**: **sem mudança**. O item já devolve `tipo`, `modelo` e `categoria`, suficientes para `estiloDoItem`.

## Premissas a confirmar com os donos

1. Nomes reais das ferragens e do kit usado (roldana, cantoneira de roldana, cavalete, dobradiça de canto e de box, pivô, aranha).
2. Tipo de roldana (inferior com cantoneira ou superior suspensa) por produto.
3. Tipo de fecho da janela de correr (concha, fecho de gancho, ou só puxador) e se há perfil U lateral.
4. Vedação (escova, borracha ou silicone) por produto.
5. Se há mola hidráulica de piso na porta de abrir e como se chama a porta camarão.
6. Espessuras usadas (6, 8, 10 mm) por produto.
