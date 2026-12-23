# Especificação: HU-09 Cadastrar tipologia própria

**Branch**: `009-hu-09-cadastrar-tipologia-propria`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-09-cadastrar-tipologia-propria.md](../../HUs/HU-09-cadastrar-tipologia-propria.md)
**Módulo / Fase**: Esquadrias / MVP

## Cenários de usuário e testes

### Cenário 1: Cadastrar uma tipologia com prévia do desenho (Prioridade: P1)

O Administrador toca em "+ Nova tipologia" na biblioteca, preenche nome, categoria, número de folhas e modelo do desenho, vê o desenho mudar na hora e salva.

**Por que P1**: é o objetivo da HU; sem isso a Arte Vidros não reaproveita os projetos que faz e que não estão na biblioteca.

**Teste independente**: cadastrar "Janela veneziana 3 folhas" (Vidro temperado, 3 folhas, Janela) e vê-la na biblioteca com a etiqueta "Minha" e a opção "Excluir", no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a biblioteca, **quando** o administrador tocar em "+ Nova tipologia", **então** abre o formulário com nome, categoria, número de folhas, modelo do desenho e, em alumínio, a linha do perfil (CA-1).
2. **Dado** o formulário, **quando** o administrador mudar a categoria, o número de folhas ou o modelo, **então** o desenho de prévia se atualiza na hora (CA-2).
3. **Dado** o formulário sem nome, **quando** o administrador tentar salvar, **então** o sistema avisa "Informe o nome da tipologia." (CA-6).
4. **Dado** uma tipologia salva, **quando** ela aparecer na biblioteca, **então** tem a etiqueta "Minha" e a opção "Excluir" (CA-7).

### Cenário 2: Definir descontos e folgas de uma tipologia de alumínio (Prioridade: P1)

**Por que P1**: os descontos da tipologia de alumínio alimentam a lista de corte e o plano de corte; um erro vira perfil cortado errado.

**Teste independente**: escolher Alumínio, a linha Suprema 25, alterar o desconto para 4,5 cm, marcar e desmarcar a meia esquadria e conferir a prévia da lista de corte.

1. **Dado** uma tipologia de alumínio, **quando** o administrador escolher a linha, **então** os campos de trespasse e de desconto na altura da folha vêm preenchidos com os valores da linha e podem ser alterados (CA-3).
2. **Dado** uma tipologia de alumínio, **quando** o administrador marcar ou desmarcar "Marco com meia esquadria (corte 45°)", **então** o ângulo do marco na prévia muda entre 45° e 90° (CA-4).
3. **Dado** uma tipologia de alumínio, **quando** o administrador alterar qualquer campo, **então** vê a prévia da lista de corte para um vão de exemplo de 200 por 120 cm (CA-5).

### Cenário 3: Excluir uma tipologia própria (Prioridade: P2)

**Por que P2**: corrige cadastros errados, mas não bloqueia o uso da biblioteca.

**Teste independente**: tocar em "Excluir" numa tipologia "Minha", confirmar e vê-la sair da biblioteca; orçamentos que a usaram continuam iguais.

1. **Dado** uma tipologia própria, **quando** o administrador tocar em "Excluir" e confirmar, **então** ela sai da biblioteca e os orçamentos já feitos não mudam (CA-7).

### Casos de borda

- Nome só com espaços: tratado como vazio ("Informe o nome da tipologia.").
- Nome repetido (sem diferenciar maiúsculas, entre tipologias ativas, inclusive as da biblioteca): recusar com "Já existe uma tipologia com esse nome."
- Número de folhas fora de 1 a 8 ou vazio: o campo volta ao limite mais próximo (mínimo 1, máximo 8); a API recusa valores fora da faixa.
- Categoria Alumínio sem nenhuma linha ativa cadastrada: mostrar "Cadastre uma linha de alumínio antes de criar esta tipologia." com atalho para a HU-07, e manter Salvar desabilitado.
- Trespasse ou desconto negativo: não aceitar (mesma regra da HU-07); mais casas decimais que uma: o campo não deixa digitar.
- Trocar a linha depois de editar trespasse e desconto: os campos voltam a ser preenchidos com os valores da nova linha (a edição anterior é substituída).
- Trocar a categoria de Alumínio para vidro: os campos de linha, descontos e meia esquadria somem e são descartados; ao voltar a Alumínio, recomeçam com os padrões.
- Desconto na altura maior ou igual à altura do vão de exemplo (120 cm): a prévia mostra "Desconto igual ou maior que o vão de exemplo." no lugar da medida do montante, sem travar a tela.
- Sem conexão: o formulário e a prévia funcionam (usam as linhas guardadas no aparelho); salvar e excluir avisam "Sem conexão. Conecte-se para salvar a tipologia." e mantêm o que foi digitado.
- Duplo toque em Salvar: gravar uma única vez (botão desabilitado durante o envio).
- Linha escolhida inativada por outra pessoa antes de salvar: a API recusa com "Escolha uma linha de alumínio ativa." e o formulário segue aberto.

## Requisitos

### Requisitos funcionais

- **FR-001**: A biblioteca (HU-08) DEVE ter o botão "+ Nova tipologia" que abre o formulário com nome, categoria (Vidro temperado, Vidro comum ou Alumínio), número de folhas, modelo do desenho (Janela, Porta, Box ou Vidro fixo) e, em Alumínio, a linha do perfil (CA-1).
- **FR-002**: Os valores iniciais do formulário DEVEM ser: categoria Alumínio, 2 folhas, modelo Janela, a primeira linha ativa em ordem alfabética, trespasse e desconto vindos da linha e meia esquadria marcada.
- **FR-003**: O número de folhas DEVE ser inteiro de 1 a 8 (CA-1).
- **FR-004**: O desenho de prévia DEVE ser o mesmo usado nos cartões da HU-08 e DEVE ser redesenhado a cada mudança de categoria, número de folhas ou modelo, no aparelho e sem chamar o servidor (CA-2).
- **FR-005**: Em Alumínio, ao escolher ou trocar a linha, os campos "Trespasse entre folhas (cm)" e "Desconto na altura da folha (cm)" DEVEM ser preenchidos com os valores da linha e DEVEM poder ser alterados pelo administrador (CA-3).
- **FR-006**: Trespasse e desconto DEVEM ser de 0 a 99,9 cm, com 1 casa decimal, aceitar vírgula e não aceitar valor negativo (mesma regra da HU-07).
- **FR-007**: Em Alumínio, o formulário DEVE ter a opção "Marco com meia esquadria (corte 45°)", marcada por padrão; marcada o ângulo do marco na prévia é "45° / 45°", desmarcada é "90° / 90°" (CA-4).
- **FR-008**: Em Alumínio, o formulário DEVE mostrar a prévia da lista de corte para um vão de exemplo de 200 por 120 cm e quantidade 1, atualizada a cada alteração de qualquer campo, com as peças: marco superior e inferior (2 peças, medida da largura), marco lateral (2 peças, medida da altura), folha travessa (2 por folha, medida da largura dividida pelo número de folhas mais o trespasse) e folha montante (2 por folha, medida da altura menos o desconto). As folhas saem sempre em "90° / 90°" (CA-5).
- **FR-009**: As medidas da lista de corte DEVEM ser calculadas com decimal exato e arredondadas a 1 casa decimal pelo critério HALF_UP, com o mesmo resultado do cálculo do orçamento de esquadria (HU-12); nenhum valor de trespasse, desconto ou ângulo é fixo no código.
- **FR-010**: O nome DEVE ter de 1 a 80 caracteres sem contar espaços nas pontas e ser único entre as tipologias ativas, sem diferenciar maiúsculas e minúsculas; sem nome, DEVE aparecer "Informe o nome da tipologia." e nada é salvo (CA-6).
- **FR-011**: Ao salvar, a tipologia DEVE ser gravada como própria (indicador `propria`), aparecer na biblioteca com a etiqueta "Minha" e com a opção "Excluir", e a biblioteca DEVE mostrar a mensagem "Tipologia cadastrada." (CA-7).
- **FR-012**: A tipologia de alumínio DEVE guardar linha, trespasse, desconto e meia esquadria, que alimentam a lista de corte e o plano de corte (HU-12 e HU-17); a tipologia de vidro NÃO DEVE guardar esses campos.
- **FR-013**: "Excluir" DEVE existir só em tipologia própria, pedir confirmação com "Esta tipologia sairá da biblioteca. Orçamentos já feitos não mudam." e fazer exclusão lógica; tipologias da biblioteca NÃO DEVEM poder ser excluídas (CA-7).
- **FR-014**: A API DEVE validar de novo todas as regras (nome, folhas, categoria, modelo, faixas, linha ativa em Alumínio) e responder 400 ou 422 com mensagens em português; campos de alumínio enviados em tipologia de vidro DEVEM ser descartados.
- **FR-015**: Sem linha ativa, a categoria Alumínio DEVE mostrar "Cadastre uma linha de alumínio antes de criar esta tipologia." com atalho para as linhas (HU-07) e Salvar desabilitado.
- **FR-016**: O formulário e a prévia DEVEM funcionar offline com as linhas guardadas no aparelho; salvar e excluir exigem conexão e avisam "Sem conexão. Conecte-se para salvar a tipologia." sem perder o que foi digitado. Depois de salvar ou excluir, o app DEVE atualizar a cópia local da biblioteca.
- **FR-017**: Todas as rotas de escrita DEVEM exigir sessão de Administrador, inclusive as herdadas do controlador genérico.
- **FR-018**: Textos em português do Brasil, medidas em cm, sem emoji; a tela DEVE funcionar sem rolagem horizontal em 320, 390 e 820 px e em desktop; Salvar fica desabilitado durante o envio.

### Entidades principais

- **Tipologia própria**: a mesma entidade Tipologia da HU-08 com `propria = verdadeiro`: nome, categoria, número de folhas, modelo e, em alumínio, linha, trespasse, desconto e meia esquadria.
- **Prévia da lista de corte**: cálculo local, não gravado, de quatro grupos de peças (marco superior e inferior, marco lateral, folha travessa e folha montante), com quantidade, medida e ângulo.

## Critérios de sucesso

- **SC-001**: O administrador cadastra uma tipologia de alumínio completa em menos de 2 minutos no celular.
- **SC-002**: A prévia (desenho e lista de corte) atualiza em menos de 200 ms por alteração, sem chamada de rede.
- **SC-003**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: 100% dos vetores de teste da lista de corte (contrato, seção de vetores) passam e o resultado é igual ao do cálculo do orçamento de esquadria (HU-12).
- **SC-005**: 100% das tentativas de salvar sem nome, com nome repetido ou com valor negativo são recusadas no app e na API, e excluir uma tipologia nunca altera orçamentos existentes.

## Premissas

- A HU-08 já entregou a tabela `tipologias`, a biblioteca, o desenho e o filtro Minhas; a HU-07 entregou as linhas de alumínio.
- O orçamento de esquadria (HU-12) guarda uma cópia (snapshot) dos dados da tipologia no item, por isso excluir uma tipologia não muda orçamentos.
- Precedência dos valores (definida na HU-12): trespasse e desconto da tipologia só valem enquanto a linha do item é a linha da própria tipologia; com outra linha, valem os da linha.
- O protótipo `vidro-docs/prototipo/components/Screens2.tsx` (`Tipologias`) é a referência do formulário e da prévia.
- As decisões adotadas (sem edição, nome único, descontos copiados da linha, exclusão lógica, salvar exige conexão) estão em `analise.md`.

## Fora do escopo

- Duplicar e editar uma tipologia pronta.
- Editar uma tipologia própria já salva (corrige-se excluindo e cadastrando de novo).
- Desenho personalizado ou envio de imagem.
