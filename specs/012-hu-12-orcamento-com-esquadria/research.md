# Pesquisa e decisões: HU-12 Montar orçamento com esquadria de alumínio

## D1. Fórmulas e arredondamento
- **Decisão**: classes puras na API (`CalculoEsquadria`) e espelho no app, sem fórmula fixa de linha. Para tipologia de n folhas, linha com trespasse T, desconto D e preço P por metro, vão L x A e quantidade Q:
  - Marco superior/inferior: 2 peças de L, ângulo 45/45 (ou 90/90 sem meia esquadria).
  - Marco lateral: 2 peças de A, mesmo ângulo.
  - Folha travessa: 2n peças de `round1(L / n + T)`, 90/90.
  - Folha montante: 2n peças de `round1(A - D)`, 90/90.
  - Quantidades totais = quantidade da peça vezes Q.
  - `metros = soma(qtdTotal x medida) / 100` (exato).
  - `valorPerfil = round2(metros x P)`; `valorVidro = round2(round4(L x A x Q / 10000) x preçoM2)`; `valorItem = valorVidro + valorPerfil`.
- **Por quê**: segue `ESBOCO.md` e o protótipo (`prototipo/lib/data.ts`), com arredondamento definido pela constituição (Princípio IV). Arredondar a medida da peça a 1 casa (mm) corresponde ao que o serralheiro corta.

## D2. Vetores de teste (fictícios)

| Caso | Entrada | Resultado esperado |
|---|---|---|
| V1 | Janela 4 folhas, Suprema 25 (R$ 38,00 por m, T 3, D 4), meia esquadria, vão 200 x 120, Q 1, vidro R$ 380,00 por m² | Marco: 2 x 200 e 2 x 120 em 45/45; travessas 8 x 53,0; montantes 8 x 116,0; perfil 19,92 m; vidro 912,00; perfil 756,96; item 1.668,96 |
| V2 | Janela 2 folhas, Gold 30 (R$ 52,00 por m, T 3,5, D 4,5), vão 150 x 100, Q 2, vidro R$ 420,00 por m² | Marco: 4 x 150 e 4 x 100; travessas 8 x 78,5; montantes 8 x 95,5; perfil 23,92 m; vidro 1.260,00; perfil 1.243,84; item 2.503,84 |
| V3 | 3 folhas, Suprema 25, vão 100 x 120 | Travessa 36,3 (de 36,3333); 6 travessas |
| V4 | 2 folhas, T 3, vão 100,5 x 120 | Travessa 53,3 (de 53,25, HALF_UP; o bancário daria 53,2) |
| V5 | 1 folha (maxim-ar), T 3, D 4, vão 60 x 40 | Travessas 2 x 63,0; montantes 2 x 36,0 |
| V6 | Tipologia sem meia esquadria | Marco em 90/90 |
| V7 | Altura 4 com D 4 | Erro "A altura deve ser maior que o desconto da linha (4 cm)." |
| V8 | V1 trocando para Linha 32 Pesada (R$ 64,00, T 4, D 5) | Travessas 8 x 54,0; montantes 8 x 115,0; perfil 19,92 m; valor do perfil 1.274,88; item 2.186,88 |

Conferência de V8: marco 400 + 240 = 640; travessas 8 x 54 = 432; montantes 8 x 115 = 920; soma 1.992 cm = 19,92 m; perfil 19,92 x 64 = 1.274,88; item 912,00 + 1.274,88 = 2.186,88.

## D3. Precedência entre linha e tipologia
- **Decisão**: trespasse e desconto da tipologia só valem quando estão preenchidos (tipologia própria, HU-09) e a linha do item é a linha cadastrada na tipologia; nas tipologias da biblioteca de alumínio eles são nulos (HU-08) e valem os da linha; com outra linha valem sempre os da linha. Número de folhas e meia esquadria sempre vêm da tipologia.
- **Por quê**: a HU-09 deixa editar trespasse e desconto na tipologia a partir dos valores da linha; a HU-12 CA-6 manda a troca de linha trazer os valores da nova linha. Esta regra cumpre as duas sem ambiguidade.

## D4. Snapshot e congelamento
- **Decisão**: a tabela do item de esquadria guarda cópia de nomes e parâmetros, e a lista de corte é gravada em `orcamento_item_cortes`. Rascunho recalcula ao salvar; depois do envio (HU-11 `congelar`) nada é recalculado.
- **Por quê**: HU-07 CA-4 e HU-06 CA-4; além disso, a HU-17 precisa da lista exata que o cliente aprovou.

## D5. Cores
- **Decisão**: tabela `cores_aluminio` com 4 cores iniciais, lida pelo app e guardada no cache; sem tela de cadastro (YAGNI) e sem preço por cor.
- **Por quê**: o protótipo usa lista fixa; manter em tabela evita fixar no código e permite incluir uma cor por migração ou, mais tarde, por tela.

## D6. Quantidade na lista de corte
- **Decisão**: `orcamento_item_cortes.quantidade` guarda a quantidade total (por unidade x quantidade do item), como o protótipo exibe.
- **Por quê**: a HU-17 soma direto, sem repetir a multiplicação.

## D7. Uso offline
- **Decisão**: o app guarda no aparelho linhas, tipologias de alumínio, cores e vidros (cache da HU-22); o cálculo roda localmente e o servidor recalcula ao sincronizar.
- **Por quê**: constituição, Princípio II.

## D8. Estrutura do código
- **API**: `business/orcamentos/esquadria` (modelos, repositório, serviço) e `business/orcamentos/calculo/CalculoEsquadria`; `business/cores` para a lista de cores.
- **App**: `components/orcamento/ItemEsquadria.tsx`, `TabelaCorte.tsx`, `lib/orcamentos/calculoEsquadria.ts`.
