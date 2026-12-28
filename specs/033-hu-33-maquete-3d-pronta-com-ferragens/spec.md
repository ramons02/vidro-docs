# Especificação: HU-33 Mostrar a maquete 3D pronta da peça, com a lista de ferragens

**Branch**: `033-hu-33-maquete-3d-pronta-com-ferragens`
**Criada em**: 2026-12-24
**Status**: Implementada (revisada pela [HU-34](../034-hu-34-maquete-3d-blindex/spec.md): janelas e portas de vidro temperado passam ao padrão Blindex; o desenho de alumínio completo vale só para a esquadria cadastrada)
**Origem**: [HUs/HU-33-maquete-3d-pronta-com-ferragens.md](../../HUs/HU-33-maquete-3d-pronta-com-ferragens.md)
**Módulo / Fase**: Orçamentos / F3

## Contexto

Na HU-28 a visualização 3D desenha qualquer vidro como uma placa lisa e a esquadria como uma moldura de caixas, sem trilho, sem puxador, sem fecho. O cliente vê "só o vidro" e o administrador não vê o que precisa comprar. Esta HU troca o desenho por uma **maquete pronta por modelo** e acrescenta a **lista de ferragens e perfis**.

## Cenários de usuário e testes

### Cenário 1: Janela de correr de 2 folhas (Prioridade: P1)

**Teste independente**: abrir o 3D de um item "Janela 2 folhas" de 150 x 100 cm e conferir a captura.

1. **Dado** o item, **então** aparecem marco, dois trilhos, duas folhas em planos de profundidade diferentes com o trespasse, vidro, fecho, puxador, roldanas e escovas, nas proporções 150 x 100 (CA-1).
2. **Dado** a maquete, **então** o perfil tem a cor cadastrada e o vidro a cor do material (CA-4).

### Cenário 2: Todos os outros modelos (Prioridade: P1)

**Teste independente**: abrir, para cada modelo da tabela de famílias, o 3D e a captura de conferência.

1. **Dado** qualquer modelo da tabela, **quando** o 3D for aberto, **então** a maquete mostra as peças reais daquele modelo (CA-2, CA-3). Nenhum modelo cai em placa lisa sem motivo: só o vidro liso (sem ferragem de moldura) é placa, e mesmo ele mostra espessura, borda e fixadores.

### Cenário 3: Lista de ferragens e perfis (Prioridade: P1)

**Teste independente**: abrir o 3D no sistema e na página pública e ler a lista.

1. **Dado** o 3D, **então** a lista traz nome e quantidade por peça e no item, rotulada "Lista sugerida" (CA-5, CA-6).
2. **Dado** a visão do sistema, **então** cada linha mostra o material parecido de Materiais, quando houver (CA-7).
3. **Dado** a página pública, **então** a lista não traz preço, custo, fornecedor nem dado do cliente (CA-11).

### Cenário 4: Afastar as peças e sem 3D (Prioridade: P2)

1. **Dado** "Afastar as peças" ativado, **então** as peças se afastam e voltam ao desativar (CA-8).
2. **Dado** um aparelho sem WebGL, **então** medidas e lista aparecem em texto (CA-9).

### Cenário 5: Ver como outro modelo, no sistema (Prioridade: P2)

1. **Dado** o 3D do sistema, **quando** o administrador escolher "Ver como", **então** a maquete passa para aquele modelo, sem gravar nada e sem mudar a página pública.

### Cenário 6: Sobre a foto do ambiente (Prioridade: P2)

1. **Dado** a foto e a posição salvas, **quando** o cliente escolher "Ver no ambiente", **então** a maquete aparece sobre a foto como antes (CA-10).

### Casos de borda

- Peça muito pequena (menos de 20 cm de lado): a espessura do perfil diminui em proporção; nunca vira placa por tamanho.
- Folhas fora do padrão do modelo (ex.: janela de correr com 5 folhas): usa o número de folhas informado, em trilho duplo ou triplo.
- Tipologia própria com nome livre: o modelo sai da palavra-chave do nome; sem palavra-chave, do tipo (janela, porta, box, vidro fixo); sem nada, "janela de correr" para 2 folhas ou mais e "janela de abrir" para 1.
- Item de vidro: o orçamento não escolhe tipologia de vidro temperado; o modelo sai do nome do material (espelho, tampo, box, guarda-corpo e semelhantes), senão vidro liso.
- API antiga sem `modelo` e `categoria`: o app trata como ausentes.
- Quantidade do item maior que 1: a lista mostra "por peça" e "no item".

## Esclarecimentos

Sessão de 2026-12-24, com as respostas adotadas (o pedido do administrador não deixou dúvida bloqueante):

- P: a maquete precisa de arquivo 3D? R: não, geometria procedural (D1).
- P: onde achar ferragem se o orçamento não guarda? R: lista sugerida por modelo, rotulada, sem preço (D3).
- P: como o vidro liso vira box ou guarda-corpo, se o orçamento não escolhe tipologia temperada? R: pelo nome do material, e "Ver como" no sistema (D2).
- P: o cliente vê o vínculo com Materiais? R: não, só o sistema (FR-007).
- P: modo escuro? R: o app não tem; legibilidade por contraste (FR-011).
- P: furos e recortes? R: o orçamento não os guarda; a maquete mostra fixadores do produto e não inventa furos.

## Requisitos

### Requisitos funcionais

- **FR-001**: A visualização 3D DEVE montar, no aparelho, a maquete pronta do modelo do item, sem arquivo 3D externo, com geometria proporcional às medidas.
- **FR-002**: A maquete DEVE cobrir todas as famílias da tabela abaixo; só o vidro liso é placa, com espessura, borda e fixadores visíveis.
- **FR-003**: A janela de correr DEVE ter marco, trilhos (duplo, triplo para 3 ou mais folhas), folhas sobrepostas em planos diferentes, vidro, fecho, puxador, roldanas, escovas e guia.
- **FR-004**: Perfil DEVE usar a cor cadastrada, vidro a cor do material, ferragens tom metálico ou preto, vedação preta.
- **FR-005**: A visualização DEVE trazer a lista de perfis, ferragens e vedações da maquete, com nome, quantidade por peça e no item, rotulada "Lista sugerida" enquanto o orçamento não guardar ferragens.
- **FR-006**: A lista DEVE ser legível por leitor de tela (tabela com legenda) e aparecer em texto quando não houver WebGL.
- **FR-007**: No sistema, cada linha DEVE indicar o material de Materiais (ferragem, acessório ou perfil) com nome parecido, quando existir; nada de preço na lista.
- **FR-008**: A resposta pública DEVE ganhar só `modelo` e `categoria` do item (texto de catálogo, sem dado pessoal); a lista é calculada no aparelho.
- **FR-009**: DEVE haver "Afastar as peças" (visão explodida) e "Reiniciar vista".
- **FR-010**: No sistema DEVE haver "Ver como", que troca o modelo só na tela.
- **FR-011**: A cena DEVE ficar legível com perfil branco e preto (fundo de tom médio e arestas escuras) e manter o aviso de ilustração.
- **FR-012**: Desempenho em celular: geometrias reaproveitadas por medida, sem textura, no máximo 400 peças por maquete.
- **FR-013**: A visão sobre a foto do ambiente (HU-28) DEVE continuar funcionando com a maquete, com a mesma extensão largura por altura.
- **FR-014**: Texto alternativo da cena DEVE descrever o modelo e as medidas.
- **FR-015**: Telas em 320, 390 e 820 px, pt-BR, sem emoji.

### Famílias de maquete

| Grupo | Família | Palavras-chave no nome | Ferragens da lista sugerida (por peça) |
|---|---|---|---|
| Janelas | Janela de correr 2, 3, 4, 6 folhas | correr, folhas | roldana (2 por folha móvel), fecho, puxador, escova, guia, parafuso |
| | Maxim-ar | maxim | braço articulado (2), fecho, escova |
| | Basculante | basculante | pivô (2), fecho, escova |
| | Pivotante (janela) | pivot | pivô (2), fecho |
| | Fixa | fixa, fixo | batente de vidro, vedação |
| | Janela de abrir | abrir | dobradiça (2 por folha), fecho |
| Portas | Porta de abrir | abrir | dobradiça (3 por folha), fechadura, maçaneta |
| | Porta de correr | correr | roldana (2 por folha), fechadura, puxador, guia |
| | Pivotante | pivotante | pivô (2), fechadura, puxador |
| | Camarão | camar | dobradiça (por folha), roldana superior, trinco |
| Box | Frontal | box | roldana (2 por folha móvel), puxador, perfil U, batente |
| | De canto | canto | roldana, puxador, perfil U, batente |
| | De abrir | box, abrir | dobradiça (2), puxador, batente |
| Guarda-corpo e sacada | Guarda-corpo | guarda | botão (por vão), corrimão, perfil U |
| | Sacada e cortina de vidro | sacada, cortina | roldana (2 por folha), trilho, puxador, trava |
| Divisória, vitrine e fachada | Divisória | divis | perfil U, presilha |
| | Vitrine | vitrine | prateleira de vidro, suporte (4), fechadura |
| | Fachada e pele de vidro | fachada, pele | montante, travessa, grampo (por vidro) |
| Vidro liso, espelho e tampo | Vidro liso | (padrão) | calço, fixador conforme o uso |
| | Espelho | espelho | botão, fita ou cola, moldura quando houver |
| | Tampo | tampo, mesa | pé de apoio (4), ventosa ou calço |

As ferragens exatas dependem do catálogo real da vidraçaria (ver Lacunas em `analise.md`).

## Critérios de sucesso

- **SC-001**: Cada família tem teste de peças e de proporção e captura de conferência.
- **SC-002**: Resposta pública sem dado pessoal e sem valor, em teste automatizado.
- **SC-003**: Maquete visível em até 3 s em celular de entrada (poucas geometrias).
- **SC-004**: Nenhuma família cai em placa sem motivo, em teste automatizado.

## Premissas

- A lista é sugerida por modelo, com quantidades padrão, porque o orçamento não guarda ferragens (HU-11 e HU-12).
- O orçamento de esquadria só aceita tipologia de alumínio (HU-12); os modelos de vidro temperado saem do nome do material.
- O app não tem modo escuro; a legibilidade é por contraste da cena (FR-011).
- Porta camarão é entendida como a porta de folhas dobráveis em trilho.

## Fora do escopo

- Arquivo 3D externo, realidade aumentada, edição e preço da lista, gravar ferragens no orçamento.
