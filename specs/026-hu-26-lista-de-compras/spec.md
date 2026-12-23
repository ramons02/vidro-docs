# Especificação: HU-26 Gerar a lista de compras por fornecedor

**Branch**: `026-hu-26-lista-de-compras`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-26-lista-de-compras.md](../../HUs/HU-26-lista-de-compras.md)
**Módulo / Fase**: Produção / F2

## Cenários de usuário e testes

### Cenário 1: Ver a lista de compras agrupada por fornecedor (Prioridade: P1)

O Administrador abre a lista de compras de um orçamento Aprovado e vê os materiais separados por fornecedor, com quantidade, unidade, preço, subtotal e o total de cada fornecedor.

**Por que P1**: é o objetivo da HU: comprar tudo de uma vez, fornecedor por fornecedor.

**Teste independente**: com um orçamento Aprovado com esquadria de alumínio e vidro, abrir a lista e conferir grupos, quantidades de barras e de m², subtotais e totais.

**Cenários de aceite**:

1. **Dado** um orçamento Aprovado, **quando** o administrador abrir a lista de compras, **então** vê os materiais agrupados por fornecedor, cada um com quantidade, unidade, preço e subtotal (CA-1).
2. **Dado** os perfis de alumínio, **quando** listados, **então** a quantidade vem do número de barras de 6 m do plano de corte (HU-17) (CA-2).
3. **Dado** os vidros, **quando** listados, **então** a quantidade vem da área em m² do projeto para têmpera (HU-16) (CA-3).
4. **Dado** a lista, **quando** exibida, **então** mostra o total por fornecedor e o total geral (CA-4).

### Cenário 2: Exportar a lista para Excel (Prioridade: P1)

**Por que P1**: a compra é feita por telefone, WhatsApp ou planilha do fornecedor; o arquivo leva a lista pronta.

**Teste independente**: tocar em "Exportar para Excel" e abrir o arquivo .xlsx no Excel ou no LibreOffice.

1. **Dado** o botão "Exportar para Excel", **quando** tocado, **então** o sistema gera um arquivo .xlsx com a lista, igual à mostrada na tela, e o aparelho o baixa (CA-5).

### Cenário 3: Abater do estoque o que já existe (Prioridade: P2)

**Por que P2**: evita comprar o que já está na prateleira, mas a lista já serve sem isso (decisão do item "abater do estoque" da HU, ver `analise.md`).

**Teste independente**: com 2 barras do mesmo perfil em estoque (HU-25) e 5 necessárias, ver "A comprar: 3".

1. **Dado** a lista com "Abater do estoque" ligado (padrão), **quando** o material tem saldo em estoque, **então** a linha mostra necessário, em estoque e a comprar (necessário menos estoque, mínimo 0), e o subtotal usa só a quantidade a comprar (FR-007).
2. **Dado** a chave "Abater do estoque", **quando** o administrador a desligar, **então** a quantidade a comprar é igual à necessária (FR-007).

### Cenário 4: Materiais sem fornecedor ou sem cadastro (Prioridade: P3)

**Por que P3**: é situação de cadastro incompleto, mas precisa ser visível em vez de sumir da lista (requisito derivado).

1. **Dado** um material sem fornecedor vinculado (HU-21), **quando** a lista for exibida, **então** ele aparece no grupo "Sem fornecedor", no fim da lista, com um aviso no topo (FR-008).
2. **Dado** um perfil ou vidro do projeto sem material correspondente no cadastro, **quando** a lista for exibida, **então** a linha aparece com o aviso "Material não cadastrado" e preço R$ 0,00 (FR-017).

### Casos de borda

- Orçamento em Rascunho, Enviado ou Recusado: a lista não é gerada; a API responde "A lista de compras só pode ser gerada para orçamento aprovado." (FR-009).
- Orçamento Aprovado só com vidro (sem esquadria): a lista traz só vidros, sem perfis.
- Estoque maior que o necessário: a linha mostra "A comprar: 0" e subtotal R$ 0,00, para o administrador ver que o estoque cobre (FR-007).
- Perfil usado em duas tipologias do mesmo orçamento: o plano de corte já devolve o total de barras por perfil; a lista não soma duas vezes (FR-002).
- Orçamento alterado (quando permitido) ou preço de material alterado: a lista é recalculada a cada abertura; nada fica gravado (FR-011).
- Dois orçamentos aprovados precisando do mesmo estoque: o abatimento é feito por orçamento, sem reserva; o aviso na tela lembra disso (FR-007).
- Sem conexão: a tela mostra "Sem conexão. A lista de compras exige conexão." (FR-012).
- Falha ao gerar o arquivo: mostra "Não foi possível gerar o arquivo. Tente novamente." e a lista na tela permanece.

## Requisitos

### Requisitos funcionais

- **FR-001**: O sistema DEVE gerar, para um orçamento Aprovado, a lista de materiais agrupada por fornecedor, cada linha com material, quantidade, unidade, preço unitário e subtotal (CA-1).
- **FR-002**: Para perfis de alumínio, a quantidade DEVE ser o número de barras de 6 m do plano de corte (HU-17), por material de perfil (CA-2).
- **FR-003**: Para vidros, a quantidade DEVE ser a área total em m² do projeto para têmpera (HU-16), por material de vidro, arredondada para cima com 2 casas decimais (CA-3).
- **FR-004**: Ferragens e acessórios DEVEM entrar com a quantidade informada nos itens do orçamento (por exemplo, 8 roldanas), quando o orçamento os possuir; sem esses itens, não aparecem.
- **FR-005**: A lista DEVE mostrar o total de cada fornecedor e o total geral. Subtotal da linha = quantidade a comprar vezes preço unitário, arredondado a 2 casas (meio para cima); total do fornecedor = soma dos subtotais; total geral = soma dos totais (CA-4).
- **FR-006**: O botão "Exportar para Excel" DEVE gerar um arquivo .xlsx com as mesmas linhas, totais por fornecedor e total geral da tela, com valores numéricos e não texto (CA-5).
- **FR-007**: A lista DEVE abater do estoque (HU-25) por padrão, com chave "Abater do estoque" para desligar; cada linha mostra necessário, em estoque e a comprar (necessário menos estoque, mínimo 0). Com a chave desligada, as colunas Em estoque e A comprar ficam ocultas na tela e no Excel. O abatimento é feito por orçamento, sem reserva de material.
- **FR-008**: Materiais sem fornecedor vinculado DEVEM aparecer no grupo "Sem fornecedor", por último, com aviso no topo com a contagem.
- **FR-009**: A lista DEVE ser gerada só para orçamento Aprovado; outros status DEVEM ser recusados com mensagem.
- **FR-010**: O preço unitário DEVE ser o preço atual do cadastro de materiais (HU-06) no momento da geração. Decisão: a lista de compras reflete o preço de hoje, não o congelado no orçamento.
- **FR-011**: A lista DEVE ser calculada a cada abertura e NÃO DEVE ser gravada; o Excel é gerado na hora, sem arquivo guardado no servidor.
- **FR-012**: A lista e a exportação DEVEM exigir conexão. Decisão: não entram no uso offline.
- **FR-013**: Quantidades e valores DEVEM usar `BigDecimal` na API, com os arredondamentos de FR-003 e FR-005.
- **FR-014**: Todas as rotas DEVEM exigir sessão válida de Administrador, inclusive as herdadas do controlador genérico, se houver.
- **FR-015**: O arquivo Excel e a tela NÃO DEVEM trazer dados pessoais do cliente; só o número do orçamento identifica a obra.
- **FR-016**: Valores DEVEM aparecer em R$ com vírgula decimal e quantidades com vírgula decimal, em português do Brasil, sem emoji.
- **FR-017**: Perfil ou vidro do projeto sem material correspondente no cadastro DEVE aparecer com o aviso "Material não cadastrado", preço R$ 0,00, dentro do grupo "Sem fornecedor".

### Entidades principais

- **Necessidade de material**: quantidade de um material exigida pelo orçamento aprovado, vinda do plano de corte (perfis), do projeto para têmpera (vidros) e dos itens do orçamento (ferragens e acessórios). Calculada, sem tabela própria.
- **Linha da lista**: material, unidade, necessário, em estoque, a comprar, preço unitário e subtotal.
- **Grupo de fornecedor**: fornecedor (ou "Sem fornecedor"), suas linhas e o total.

## Critérios de sucesso

- **SC-001**: A lista de um orçamento típico (até 30 materiais) abre em até 3 segundos em rede 4G comum.
- **SC-002**: A soma dos subtotais de cada fornecedor é igual ao total do fornecedor e a soma dos totais é igual ao total geral, sem diferença de centavos em 100% dos testes automatizados.
- **SC-003**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Em teste automatizado que lê o .xlsx gerado, 100% das linhas e dos totais coincidem com a lista da tela.
- **SC-005**: Nenhum nome, telefone ou endereço de cliente aparece no .xlsx nem na resposta da lista (teste automatizado).

## Premissas

- Esta HU não cria tabelas: é uma consulta calculada sobre dados de outras HU. As fontes são acessadas por interfaces de consulta (suposições registradas em `analise.md`): plano de corte (HU-17), projeto para têmpera (HU-16), itens do orçamento (HU-11 e HU-12), situação do orçamento (HU-15), materiais e fornecedores (HU-06 e HU-21) e estoque (HU-25).
- O plano de corte e o projeto para têmpera identificam cada perfil e cada vidro por um material do cadastro (`materiais`); perfil em unidade `barra` com preço por barra (HU-06).
- O protótipo `vidro-docs/prototipo` traz a tela de referência (`Compras` em `components/Screens2.tsx`); nomes de fornecedores e valores do protótipo são exemplos.
- A geração do arquivo usa uma biblioteca de planilhas Java (ver `research.md`).

## Fora do escopo

- Pedido de compra enviado direto ao fornecedor.
- Reserva de estoque entre orçamentos e registro de recebimento da compra.
- Comparação de preços entre fornecedores.
