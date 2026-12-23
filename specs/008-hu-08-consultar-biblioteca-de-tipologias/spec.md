# Especificação: HU-08 Consultar a biblioteca de tipologias

**Branch**: `008-hu-08-consultar-biblioteca-de-tipologias`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-08-consultar-biblioteca-de-tipologias.md](../../HUs/HU-08-consultar-biblioteca-de-tipologias.md)
**Módulo / Fase**: Esquadrias / MVP

## Cenários de usuário e testes

### Cenário 1: Ver a biblioteca e filtrar por categoria (Prioridade: P1)

O Administrador abre a tela Tipologias, vê cartões com o desenho, o nome e a categoria de cada projeto e filtra por Todas, Minhas, Vidro temperado, Vidro comum ou Alumínio.

**Por que P1**: é a porta para montar orçamentos mais rápido; sem a lista não há como escolher um projeto pronto.

**Teste independente**: abrir a tela com a biblioteca inicial carregada, ver os cartões e tocar em cada filtro, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a tela Tipologias, **quando** o administrador abri-la, **então** vê cartões com o desenho, o nome e a categoria de cada tipologia (CA-1).
2. **Dado** os filtros, **quando** o administrador escolher Todas, Minhas, Vidro temperado, Vidro comum ou Alumínio, **então** a lista mostra só as tipologias daquela categoria (CA-2).

### Cenário 2: Usar uma tipologia no orçamento (Prioridade: P1)

**Por que P1**: é o objetivo da biblioteca: levar o projeto escolhido para um novo orçamento.

**Teste independente**: tocar em "Usar" num cartão de vidro e noutro de alumínio e ver o novo orçamento começar com a tipologia escolhida.

1. **Dado** um cartão, **quando** o administrador tocar em "Usar", **então** a tipologia é adicionada a um novo orçamento (HU-11 para vidro, HU-12 para alumínio) (CA-4).

### Cenário 3: Ver as linhas de perfil no filtro Alumínio (Prioridade: P2)

**Por que P2**: ajuda a escolher o projeto, mas o orçamento de esquadria funciona sem esta faixa.

**Teste independente**: escolher o filtro Alumínio e ver as linhas ativas com preço e descontos; sem linhas, ver o aviso.

1. **Dado** o filtro Alumínio, **quando** selecionado, **então** o sistema mostra as linhas de perfil disponíveis (CA-3).

### Cenário 4: Orientação quando não há tipologia própria (Prioridade: P3)

1. **Dado** o filtro Minhas, **quando** não houver tipologia própria, **então** vê a orientação para cadastrar a primeira (HU-09) (CA-5).

### Casos de borda

- Sem conexão: a biblioteca e as linhas guardadas no aparelho aparecem normalmente; "Usar" cria o rascunho no aparelho para sincronizar depois (HU-22).
- Primeira abertura sem conexão e sem cópia local: mostrar "Sem conexão e sem biblioteca salva neste aparelho. Conecte-se uma vez para carregar."
- Falha ao carregar com conexão: mostrar "Não foi possível carregar as tipologias. Tente de novo." com o botão "Tentar de novo", mantendo a lista local se existir.
- Filtro sem resultado (por exemplo, Alumínio sem nenhuma tipologia): mostrar "Nenhuma tipologia nesta categoria."
- Tipologia excluída (HU-09) ou inativa: não aparece na biblioteca.
- Tipologia de alumínio com linha inativada depois: o cartão continua visível; o "Usar" leva ao orçamento, que exige escolher uma linha ativa (HU-12).
- Muitos cartões: a lista rola na vertical; nunca na horizontal.
- Toque duplo em "Usar": abrir um único orçamento novo.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Tipologias DEVE mostrar a biblioteca em cartões com o desenho, o nome e a categoria (Vidro temperado, Vidro comum ou Alumínio); tipologias próprias têm também a etiqueta "Minha" (CA-1).
- **FR-002**: A tela DEVE ter os filtros Todas, Minhas, Vidro temperado, Vidro comum e Alumínio, com Todas como padrão; o filtro é aplicado no aparelho sobre a lista já carregada, sem nova chamada ao servidor (CA-2).
- **FR-003**: Com o filtro Alumínio, a tela DEVE mostrar acima dos cartões as linhas de perfil ativas (nome, preço por metro, trespasse e desconto, lidos da HU-07); sem linhas, DEVE mostrar "Nenhuma linha de alumínio cadastrada." com o atalho "Configurar linhas" (CA-3).
- **FR-004**: Cada cartão DEVE ter o botão "Usar", que abre um novo orçamento com a tipologia escolhida: tipologia de vidro leva ao orçamento de vidro (HU-11) e de alumínio ao de esquadria (HU-12), por meio do endereço `/sistema/orcamentos/novo?tipologia=<id>` (CA-4).
- **FR-005**: Com o filtro Minhas e nenhuma tipologia própria, a tela DEVE mostrar "Você ainda não cadastrou tipologias. Toque em "+ Nova tipologia"." e o botão "+ Nova tipologia" DEVE abrir o cadastro da HU-09 (CA-5).
- **FR-006**: O desenho do cartão DEVE ser gerado a partir do modelo (Janela, Porta, Box ou Vidro fixo) e do número de folhas (1 a 8), sem imagem armazenada; o contorno de alumínio é mais grosso, como no protótipo.
- **FR-007**: A biblioteca inicial DEVE ser carregada por migração com 12 tipologias de amostra (box frontal, box de canto, porta pivotante, porta de correr, sacada, guarda-corpo, espelho lapidado, tampo de mesa, janela de 2 folhas, janela de 4 folhas, porta de correr de alumínio e maxim-ar). A meta de 50 ou mais linhas de esquadria é crescimento de conteúdo por novas migrações de dados, sem mudar código nem esta especificação.
- **FR-008**: Tipologias da biblioteca (não próprias) NÃO DEVEM ter edição nem exclusão pela interface nem pela API.
- **FR-009**: A biblioteca e a lista de linhas DEVEM ficar guardadas no aparelho (armazéns `tipologias` e `linhas` do banco offline da HU-22) para consulta offline e ser atualizadas quando houver conexão; "Usar" offline DEVE criar o rascunho local (HU-11, HU-12 e HU-22).
- **FR-010**: A API desta HU é somente de leitura (listar e buscar por id) e exige sessão de Administrador, inclusive nas rotas herdadas do controlador genérico.
- **FR-011**: Durante o carregamento a tela DEVE mostrar o estado de carregando; falhas e ausência de cópia local DEVEM usar as mensagens da seção Casos de borda.
- **FR-012**: A grade de cartões DEVE ter 2 colunas em celular e mais colunas no tablet e no desktop, sem rolagem horizontal em 320, 390 e 820 px; os filtros DEVEM quebrar linha em vez de rolar na horizontal.
- **FR-013**: Tipologias inativas NÃO DEVEM aparecer na biblioteca.
- **FR-014**: Tipologia própria de alumínio DEVE levar ao orçamento a sua linha e os seus descontos (HU-09), que valem enquanto a linha do item for a da tipologia; a tipologia pronta de alumínio e qualquer outra linha escolhida no orçamento usam os valores da linha (HU-07), regra de precedência aplicada pela HU-12.

### Entidades principais

- **Tipologia**: projeto pronto com nome, categoria, número de folhas (1 a 8), modelo do desenho, indicador de própria, e, em alumínio, linha do perfil, trespasse, desconto na altura da folha e indicador de meia esquadria. A tabela nasce nesta HU e é completada pela HU-09 (cadastro das próprias).
- **Linha de alumínio** (HU-07): somente leitura aqui.

## Critérios de sucesso

- **SC-001**: A tela abre em até 2 segundos em rede 4G comum e, sem rede, abre a partir da cópia local do aparelho.
- **SC-002**: Trocar de filtro atualiza a lista em menos de 1 segundo e sem chamada de rede.
- **SC-003**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: 100% das 12 tipologias de amostra aparecem com desenho coerente com o número de folhas e o modelo, em teste automatizado.
- **SC-005**: Do cartão ao novo orçamento com a tipologia escolhida basta um toque em "Usar".

## Premissas

- A HU-01 já entregou a API base, a segurança e o app; a HU-07 já entregou as linhas de alumínio; esta HU cria a tabela `tipologias` (as próprias entram pela HU-09 na mesma tabela).
- A HU-11 e a HU-12 (dependências deste fluxo) recebem o parâmetro `tipologia` no endereço de novo orçamento; até existirem, "Usar" abre a tela de novo orçamento da HU-11 e a escolha fica registrada no rascunho local.
- O protótipo `vidro-docs/prototipo/components/Screens2.tsx` traz a tela e o desenho de referência (`Tipologias` e `Desenho`).
- As decisões adotadas (amostra de 12, filtro no aparelho, tabela completa nesta HU) estão em `analise.md`.

## Fora do escopo

- Importar projetos de fabricantes.
- Cadastrar, duplicar ou editar tipologias (cadastro das próprias é a HU-09).
- Busca por texto na biblioteca.
