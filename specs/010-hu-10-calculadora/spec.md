# Especificação: HU-10 Usar a calculadora na visita técnica

**Branch**: `010-hu-10-calculadora`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-10-calculadora.md](../../HUs/HU-10-calculadora.md)
**Módulo / Fase**: Orçamentos / MVP

## Cenários de usuário e testes

### Cenário 1: Calcular área e valor do vidro na hora (Prioridade: P1)

O Administrador, na casa do cliente, informa largura e altura em cm, a quantidade e o tipo de vidro, e vê na hora a área total em m², o preço por m² e o valor do vidro.

**Por que P1**: é a noção de preço que o dono dá ao cliente durante a visita, sem montar o orçamento inteiro; um erro de conta vira prejuízo (constituição, Princípio IV).

**Teste independente**: informar 120 por 190 cm, quantidade 1 e "Temperado incolor 8mm" (R$ 380,00 por m²) e ver 2,28 m² e R$ 866,40, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a calculadora, **quando** o administrador informar largura e altura em cm, quantidade e o tipo de vidro, **então** o sistema mostra a área total em m², o preço por m² e o valor do vidro (CA-1).
2. **Dado** qualquer campo alterado, **quando** o administrador digitar, **então** o resultado se atualiza na hora (CA-2).

### Cenário 2: Usar sem conexão (Prioridade: P1)

**Por que P1**: a visita acontece onde o sinal pode falhar (constituição, Princípio II); a calculadora é o primeiro recurso offline.

**Teste independente**: com o aparelho em modo avião, abrir a calculadora (depois de uma abertura anterior com conexão) e calcular normalmente.

1. **Dado** o aparelho sem conexão, **quando** o administrador usar a calculadora, **então** ela funciona normalmente (CA-4).

### Cenário 3: Levar o resultado para um orçamento (Prioridade: P2)

**Por que P2**: poupa digitar de novo, mas a calculadora já vale sozinha.

**Teste independente**: tocar em "Usar no orçamento" e ver o novo orçamento com o item de vidro já preenchido, com as mesmas medidas, quantidade e vidro.

1. **Dado** o resultado, **quando** o administrador tocar em "Usar no orçamento", **então** vai para um novo orçamento (HU-11) (CA-3).

### Casos de borda

- Campo vazio, zero, negativo ou texto: o campo mostra a mensagem ("Informe a largura.", "Informe a altura.", "Informe a quantidade.") e o resultado mostra "Preencha as medidas para ver o resultado."; "Usar no orçamento" fica desabilitado.
- Medida acima de 1.000,0 cm: "A largura deve ser de até 1.000,0 cm." (ou "A altura ..."); quantidade acima de 999 ou não inteira: "Informe a quantidade."
- Mais de uma casa decimal na medida ("120,55"): o valor é arredondado a 1 casa (HALF_UP) ao sair do campo e o cálculo usa o valor arredondado.
- Vírgula ou ponto como separador decimal: ambos aceitos na digitação; a exibição usa vírgula.
- Troca do tipo de vidro: o preço por m² e o valor mudam na hora; as medidas ficam.
- Sem nenhum vidro cadastrado: "Nenhum tipo de vidro cadastrado. Cadastre em Materiais." com atalho para a tela Materiais (HU-06).
- Sem conexão e sem lista de vidros guardada no aparelho: "Sem lista de vidros salva neste aparelho. Conecte-se uma vez para carregar."
- Sem conexão com lista guardada: aviso discreto "Sem conexão. Usando os preços de dd/mm/aaaa." com a data da última atualização.
- Preço do vidro alterado no cadastro depois de a lista ser carregada: a calculadora usa o preço da última atualização local; ao voltar a conexão, a lista é atualizada.
- Resultado muito grande (por exemplo 1.000,0 por 1.000,0 cm com 999 peças): mostrar com separador de milhar sem estourar a largura da tela.
- O que foi digitado não é gravado nem enviado: ao sair da tela, os campos voltam ao início.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Calculadora DEVE ter os campos Largura (cm), Altura (cm), Qtd e Vidro (seleção do tipo de vidro) (CA-1).
- **FR-002**: O resultado DEVE mostrar "Área total" em m², "Preço por m²" em R$ e "Valor do vidro" em R$ (CA-1).
- **FR-003**: Área = largura (cm) x altura (cm) x quantidade / 10.000, arredondada a 4 casas decimais (HALF_UP); valor do vidro = área arredondada x preço por m², arredondado a 2 casas decimais (HALF_UP); a área é exibida com 2 casas decimais (HALF_UP). O arredondamento é o mesmo da HU-11, para que o valor da calculadora seja igual ao do item do orçamento (CA-1).
- **FR-004**: O cálculo DEVE usar `BigDecimal` na API e decimal exato (`decimal.js`) no app; NENHUM cálculo usa `double`, `float` ou `Number` para medida, área ou valor.
- **FR-005**: Largura e altura DEVEM ser maiores que zero e no máximo 1.000,0 cm, com 1 casa decimal; quantidade DEVE ser inteira de 1 a 999. Mensagens: "Informe a largura.", "Informe a altura.", "Informe a quantidade.", "A largura deve ser de até 1.000,0 cm." e "A altura deve ser de até 1.000,0 cm.".
- **FR-006**: O resultado DEVE ser recalculado a cada alteração de qualquer campo, no aparelho, sem esperar o servidor (CA-2).
- **FR-007**: Os campos de medida DEVEM aceitar vírgula e ponto decimal e abrir o teclado numérico decimal; o campo de quantidade DEVE abrir o teclado numérico inteiro.
- **FR-008**: A lista de vidros DEVE ser composta pelos materiais ativos da categoria vidro com unidade m² cadastrados na HU-06, em ordem alfabética, com o primeiro selecionado por padrão; o preço por m² vem do cadastro vigente.
- **FR-009**: "Usar no orçamento" DEVE abrir um novo orçamento (HU-11) com um item de vidro preenchido com largura, altura, quantidade e vidro, por meio do endereço `/sistema/orcamentos/novo?largura=<cm>&altura=<cm>&quantidade=<n>&material=<id>`, e DEVE ficar desabilitado enquanto houver campo inválido (CA-3).
- **FR-010**: A calculadora DEVE funcionar sem conexão, usando a lista de vidros e os preços guardados no aparelho (base local da HU-22), mostrando "Sem conexão. Usando os preços de dd/mm/aaaa." e, sem lista local, "Sem lista de vidros salva neste aparelho. Conecte-se uma vez para carregar." (CA-4).
- **FR-011**: Sem conexão, "Usar no orçamento" DEVE criar o rascunho local do orçamento, que sincroniza depois (HU-11 e HU-22).
- **FR-012**: Sem nenhum vidro cadastrado, a tela DEVE mostrar "Nenhum tipo de vidro cadastrado. Cadastre em Materiais." com atalho para a HU-06 e "Usar no orçamento" desabilitado.
- **FR-013**: A regra de cálculo DEVE ser escrita primeiro como testes automatizados (teste falhando, depois implementação), na API e no app, alimentados pelo mesmo arquivo de vetores `vetores-calculo.json` (cópias idênticas) (constituição, Princípio IV).
- **FR-014**: A calculadora NÃO DEVE gravar nem enviar ao servidor o que foi digitado, e NÃO cria rota de API nesta HU; o cálculo oficial do orçamento é feito pelo servidor na HU-11.
- **FR-015**: Textos em português do Brasil, moeda em R$ com vírgula, medidas em cm e áreas em m², sem emoji; a tela DEVE funcionar sem rolagem horizontal em 320, 390 e 820 px e em desktop.
- **FR-016**: A tela DEVE exigir sessão de Administrador (guarda de rota da HU-01) e, offline, usar a sessão guardada.

### Entidades principais

- **Cálculo de vidro** (não persistido): entradas largura, altura, quantidade e vidro (nome e preço por m²); saídas área (4 casas, exibida com 2) e valor do vidro (2 casas).
- **Vidro** (HU-06, somente leitura aqui): material da categoria vidro, unidade m², com nome e preço.

## Critérios de sucesso

- **SC-001**: O resultado aparece em menos de 200 ms depois de cada alteração, sem chamada de rede.
- **SC-002**: 100% dos vetores de teste (contrato) dão o mesmo resultado na API e no app, e os dois arquivos de vetores são idênticos.
- **SC-003**: Com o aparelho sem conexão (modo avião), a calculadora executa todo o fluxo de cálculo e de "Usar no orçamento".
- **SC-004**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-005**: O valor mostrado na calculadora é igual ao valor do item de vidro criado por "Usar no orçamento" (0 diferença nos testes).

## Premissas

- Os materiais de vidro e seus preços existem pela HU-06; a base local de materiais, linhas e tipologias é mantida pela HU-22; o orçamento de vidro e o parâmetro de entrada são da HU-11.
- Os tipos de vidro do protótipo (Temperado incolor 8 mm e 10 mm, Temperado fumê 8 mm, Laminado 8 mm, Espelho 4 mm e Comum incolor 4 mm) e seus preços são exemplos fictícios; os reais vêm do cadastro.
- Não há cobrança de área mínima por peça nem acréscimo de perda ou de instalação na calculadora (a instalação entra no orçamento, HU-11).
- A tela de referência é `vidro-docs/prototipo/components/Screens.tsx` (`Calc`) e a regra do protótipo está em `prototipo/lib/data.ts` (`m2`).
- As decisões adotadas (arredondamento, limites, entrada por endereço, sem rota de API) estão em `analise.md`.

## Fora do escopo

- Calcular esquadria na calculadora (fica no orçamento, HU-12).
- Guardar histórico de cálculos.
- Cobrança de área mínima ou perdas de corte.
