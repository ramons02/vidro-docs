# Especificação: HU-21 Cadastrar fornecedores

**Branch**: `021-hu-21-cadastrar-fornecedores`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-21-cadastrar-fornecedores.md](../../HUs/HU-21-cadastrar-fornecedores.md)
**Módulo / Fase**: Cadastro / MVP

## Cenários de usuário e testes

### Cenário 1: Ver a lista de fornecedores (Prioridade: P1)

O Administrador abre a tela Materiais, vai à seção Fornecedores e vê quem fornece o quê e em quanto tempo.

**Por que P1**: sem a lista não há como escolher de quem comprar nem para quem enviar o projeto de têmpera.

**Teste independente**: com dois fornecedores cadastrados, abrir Materiais e conferir a seção Fornecedores no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a tela Materiais, **quando** o administrador abrir a seção Fornecedores, **então** vê a lista com nome, o que fornece e o prazo médio de cada fornecedor (CA-1).
2. **Dado** que não há fornecedor cadastrado, **quando** a seção abrir, **então** vê "Nenhum fornecedor cadastrado." e o botão "Novo fornecedor".

### Cenário 2: Cadastrar um fornecedor (Prioridade: P1)

**Por que P1**: é a entrada de dados que as HUs 16 e 26 vão consumir.

**Teste independente**: tocar em "Novo fornecedor", preencher e salvar; ver o fornecedor na lista.

1. **Dado** o botão "Novo fornecedor", **quando** o administrador informar nome, contato (telefone e/ou WhatsApp), o que fornece e o prazo médio e salvar, **então** o fornecedor entra na lista (CA-2).
2. **Dado** o formulário com nome vazio ou sem nenhum contato, **quando** o administrador salvar, **então** vê a mensagem do campo e nada é gravado (CA-2).
3. **Dado** um fornecedor já cadastrado, **quando** o administrador editar nome, contato, o que fornece ou prazo e salvar, **então** a lista mostra os dados novos (CA-2).

### Cenário 3: Vincular o fornecedor a um material (Prioridade: P1)

**Por que P1**: a lista de compras (HU-26) agrupa por fornecedor a partir desse vínculo.

**Teste independente**: editar um material, escolher o fornecedor, salvar e reabrir o material.

1. **Dado** o cadastro de um material (HU-06), **quando** o administrador editar e escolher um fornecedor na lista de fornecedores ativos, **então** o vínculo fica salvo e aparece no material (CA-3).
2. **Dado** um material vinculado, **quando** o administrador escolher "Sem fornecedor", **então** o vínculo é desfeito (CA-3).

### Cenário 4: Remover ou inativar um fornecedor (Prioridade: P2)

**Por que P2**: mantém a lista limpa sem perder o histórico de quem está em uso.

**Teste independente**: tentar remover um fornecedor vinculado a material e um sem vínculo.

1. **Dado** um fornecedor em uso (vinculado a algum material ativo ou com envio de têmpera registrado), **quando** o administrador tentar removê-lo, **então** o sistema não remove e oferece inativá-lo, com os botões "Inativar" e "Cancelar" (CA-4).
2. **Dado** um fornecedor sem nenhum uso, **quando** o administrador removê-lo e confirmar, **então** ele sai da lista (CA-4).
3. **Dado** um fornecedor inativo, **quando** o administrador ativar o filtro "Mostrar inativos" e tocar em "Reativar", **então** ele volta à lista e às escolhas (CA-4).

### Casos de borda

- Dois fornecedores com o mesmo nome (sem diferenciar maiúsculas e espaços nas pontas): bloquear com "Já existe um fornecedor com este nome.".
- Telefone e WhatsApp com máscara, espaços ou parênteses: guardar só os dígitos (10 ou 11, com DDD) e exibir formatado.
- Prazo médio vazio, negativo ou maior que 365: rejeitar com "Informe o prazo em dias, de 0 a 365.".
- Fornecedor inativo vinculado a material antigo: o material mostra o nome com a marca "(inativo)", mas não pode ser escolhido em novo vínculo.
- Duplo toque em "Salvar": gravar uma única vez (botão desabilitado durante o envio).
- Sem conexão: o cadastro de fornecedores exige conexão; avisar "Esta ação precisa de conexão." e manter o que foi digitado (HU-22).
- Fornecedor sem categoria marcada: rejeitar com "Marque ao menos um item que o fornecedor fornece.".

## Requisitos

### Requisitos funcionais

- **FR-001**: A seção Fornecedores da tela Materiais DEVE listar nome, o que fornece (categorias e descrição curta) e prazo médio em dias, ordenada por nome (CA-1).
- **FR-002**: O sistema DEVE cadastrar fornecedor com nome (obrigatório, até 120 caracteres), telefone e WhatsApp (ao menos um dos dois), o que fornece (uma ou mais categorias entre Vidro, Alumínio, Ferragem e Acessório, mais descrição opcional de até 200 caracteres) e prazo médio em dias (inteiro de 0 a 365) (CA-2).
- **FR-003**: O sistema DEVE permitir editar todos os campos do fornecedor (CA-2).
- **FR-004**: O nome DEVE ser único entre fornecedores, sem diferenciar maiúsculas nem espaços nas pontas.
- **FR-005**: O cadastro de material (HU-06) DEVE ter o campo Fornecedor, opcional, que lista só fornecedores ativos e permite "Sem fornecedor" (CA-3).
- **FR-006**: Remover fornecedor em uso (vinculado a material ativo ou com envio de projeto para têmpera registrado, HU-16) DEVE ser recusado pela API com a opção de inativar; a interface DEVE oferecer "Inativar" (CA-4).
- **FR-007**: Remover fornecedor sem uso DEVE ser exclusão lógica (`ativo = false`), com confirmação na interface (CA-4).
- **FR-008**: O sistema DEVE permitir reativar fornecedor inativo e listar inativos por filtro (CA-4).
- **FR-009**: Fornecedor inativo NÃO DEVE aparecer nas escolhas de novo vínculo, mas DEVE continuar visível nos materiais já vinculados, com a marca "(inativo)".
- **FR-010**: Toda rota de `/api/fornecedores` DEVE exigir sessão de Administrador, inclusive as herdadas do controlador genérico.
- **FR-011**: A interface DEVE validar os campos no aparelho e a API DEVE validar de novo, com mensagens em português.
- **FR-012**: Telefone e WhatsApp DEVEM ser guardados só com dígitos e não DEVEM ser gravados em log (LGPD, constituição V).
- **FR-013**: A seção DEVE funcionar sem rolagem horizontal em 320, 390 e 820 px e em desktop, com alvos de toque confortáveis.
- **FR-014**: O WhatsApp do fornecedor DEVE abrir a conversa por link `https://wa.me/55<dígitos>` ao tocar no ícone na linha da lista.
- **FR-015**: O sistema DEVE expor uma consulta de leitura (`FornecedorService.buscarAtivosPorCategoria` e `contarUsos`) para as HUs 16 e 26 reutilizarem, sem duplicar o cadastro.

### Entidades principais

- **Fornecedor**: nome, telefone, WhatsApp, descrição, prazo médio em dias, ativo.
- **Categoria do fornecedor**: Vidro, Alumínio, Ferragem ou Acessório (um fornecedor pode ter várias).
- **Vínculo material-fornecedor**: campo `fornecedor_id` opcional no material (um fornecedor por material).
- **Envio de têmpera (HU-16)**: referencia o fornecedor; conta como uso.

## Critérios de sucesso

- **SC-001**: O administrador cadastra um fornecedor completo em até 1 minuto no celular.
- **SC-002**: 100% das tentativas de remover fornecedor em uso resultam em oferta de inativar, sem exclusão.
- **SC-003**: A seção não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhum telefone ou WhatsApp aparece nos registros (logs) em testes de cadastro e edição.
- **SC-005**: A lista abre em até 2 segundos com 100 fornecedores em rede 4G comum.

## Premissas

- Decisões desta HU (ver `analise.md`, Decisões tomadas): categorias fixas, contato exige telefone ou WhatsApp, um fornecedor por material, exclusão lógica, cadastro exige conexão.
- A tela Materiais e a tabela `materiais` vêm da HU-06; esta HU acrescenta a coluna `fornecedor_id` por migração própria (a FK entra aqui porque `fornecedores` nasce na HU-21).
- A HU-16 (projeto para têmpera) já define `envios_tempera.fornecedor_id`; esta HU conta esses envios como uso e adiciona a chave estrangeira que a HU-16 deixou pendente. A HU-26 (lista de compras) não cria tabela própria de fornecedor; se vier a criar, soma o uso depois.
- Dados de exemplo são fictícios (por exemplo, Vidros Exemplo Têmpera, prazo 5 dias).

## Fora do escopo

- Avaliação e histórico de compras por fornecedor.
- Vários fornecedores por material.
- Cadastro de CNPJ, endereço ou conta bancária do fornecedor.
- Cadastro de fornecedor sem conexão.
