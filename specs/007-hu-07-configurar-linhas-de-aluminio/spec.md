# Especificação: HU-07 Configurar linhas de alumínio

**Branch**: `007-hu-07-configurar-linhas-de-aluminio`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-07-configurar-linhas-de-aluminio.md](../../HUs/HU-07-configurar-linhas-de-aluminio.md)
**Módulo / Fase**: Esquadrias / MVP

## Cenários de usuário e testes

### Cenário 1: Ver e cadastrar linhas de alumínio (Prioridade: P1)

O Administrador abre a configuração de linhas, vê cada linha com nome, preço por metro de perfil, trespasse entre folhas (cm) e desconto na altura da folha (cm), e cadastra uma linha nova.

**Por que P1**: sem linha cadastrada não há cálculo de esquadria, tipologia de alumínio nem orçamento de esquadria (HU-08, HU-09 e HU-12 dependem desta lista).

**Teste independente**: abrir a tela, cadastrar "Suprema 25" com R$ 38,00, 3 cm e 4 cm, e ver a linha na lista, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** a configuração de linhas, **quando** o administrador abri-la, **então** vê cada linha com nome, preço por metro, trespasse (cm) e desconto na altura da folha (cm) (CA-1).
2. **Dado** uma nova linha, **quando** o administrador informar nome, preço por metro, trespasse e desconto e salvar, **então** a linha fica disponível nos orçamentos e nas tipologias (CA-2).
3. **Dado** os campos de trespasse e desconto, **quando** o administrador digitar um valor negativo, **então** o sistema não aceita e mostra a mensagem do campo (CA-3).

### Cenário 2: Alterar os descontos de uma linha (Prioridade: P1)

**Por que P1**: os descontos reais variam por linha e por fabricante e precisam ser ajustados sem mexer no código (constituição, Princípio IV).

**Teste independente**: editar o desconto de altura de uma linha de 4 para 4,5 cm e conferir que a lista mostra o novo valor e que a API devolve o novo valor.

1. **Dado** uma linha, **quando** o administrador alterar os descontos e salvar, **então** os novos cálculos usam os novos valores, e os orçamentos já enviados ou aprovados não mudam (CA-4).

### Cenário 3: Inativar em vez de excluir (Prioridade: P2)

**Por que P2**: protege orçamentos e tipologias já feitos, mas só é necessário depois que há linhas em uso.

**Teste independente**: tocar em "Remover" numa linha, confirmar e ver a linha sair das seleções mantendo-se na lista de inativas, com opção "Reativar".

1. **Dado** uma linha em uso, **quando** o administrador tentar removê-la, **então** o sistema oferece inativá-la em vez de excluir (CA-5).

### Casos de borda

- Nome repetido (sem diferenciar maiúsculas e minúsculas, nem espaços nas pontas): recusar com "Já existe uma linha com esse nome." Vale também para linha inativa; nesse caso a mensagem sugere reativá-la.
- Valor digitado com vírgula decimal ("3,5"): aceitar; ponto também é aceito na digitação e convertido para vírgula na exibição.
- Mais casas decimais que o permitido (preço com 3 casas, medida com 2 casas): o campo não deixa digitar; a API recusa com 400.
- Campo vazio ou texto que não é número: avisar o campo, sem salvar.
- Preço zero: recusar; trespasse e desconto zero são aceitos (linha sem folga).
- Nenhuma linha cadastrada: mostrar "Nenhuma linha cadastrada. Toque em Nova linha para começar."
- Duplo toque em Salvar: enviar uma única vez (botão desabilitado durante o envio).
- Dois administradores editando a mesma linha ao mesmo tempo: vale a última gravação (volume de uso muito baixo, sem controle de versão).
- Sem conexão: a lista de linhas ativas continua consultável com os dados guardados no aparelho; cadastrar, editar e inativar avisam "Sem conexão. Conecte-se para alterar as linhas."
- Linha inativada que já aparece em tipologia ou orçamento: o nome continua exibido nesses registros; ela só deixa de aparecer nas seleções de novos itens.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela DEVE listar as linhas em ordem alfabética com nome, preço por metro (R$), trespasse (cm) e desconto na altura da folha (cm); linhas inativas ficam escondidas por padrão e aparecem no controle "Mostrar inativas" (CA-1).
- **FR-002**: O sistema DEVE permitir cadastrar uma linha com nome, preço por metro, trespasse e desconto, todos obrigatórios; a linha ativa passa a ser oferecida nas seleções das tipologias (HU-08 e HU-09) e dos orçamentos de esquadria (HU-12) (CA-2).
- **FR-003**: O nome DEVE ter de 1 a 80 caracteres e ser único sem diferenciar maiúsculas e minúsculas. O preço por metro DEVE ser maior que zero e no máximo 99.999,99, com até 2 casas decimais. Trespasse e desconto DEVEM ser de 0 a 99,9 cm, com até 1 casa decimal. Mensagens literais: "Informe o nome da linha.", "Informe um preço maior que zero.", "O trespasse não pode ser negativo.", "O desconto não pode ser negativo.", "Já existe uma linha com esse nome." (CA-2, CA-3).
- **FR-004**: O sistema NÃO DEVE aceitar valor negativo em trespasse nem em desconto, no app e na API (a API valida de novo) (CA-3).
- **FR-005**: Os campos numéricos DEVEM aceitar vírgula decimal e teclado numérico; a API DEVE guardar os valores em tipo decimal exato e devolvê-los sem perda (38,00 volta 38,00; 3,5 volta 3,5), sem `double` nem `float`.
- **FR-006**: O sistema DEVE permitir editar nome, preço, trespasse e desconto de uma linha; depois de salvar, todo novo cálculo (tipologia, orçamento em rascunho, lista de corte) DEVE usar os valores atuais da linha (CA-4).
- **FR-007**: Orçamentos já enviados ou aprovados NÃO DEVEM mudar quando uma linha for alterada. Esta HU entrega a linha sem versionamento e com a data da última alteração; a cópia dos parâmetros no item do orçamento, no momento do envio, é requisito da HU-12 e da HU-13 (CA-4).
- **FR-008**: O sistema NÃO DEVE excluir linhas fisicamente: a API não expõe exclusão e a linha só muda de situação (ativa ou inativa), com a opção de reativar (CA-5).
- **FR-009**: Ao tocar em "Remover" numa linha, o app DEVE abrir a confirmação "Esta linha pode estar em uso. Para não perder orçamentos e tipologias, ela será inativada em vez de excluída." com os botões "Inativar" e "Cancelar" (CA-5).
- **FR-010**: Preço, trespasse e desconto DEVEM ser sempre dados cadastrados e nunca constantes no código ou em migração; nenhum valor real é carregado pela implantação (os valores reais serão informados pelos donos).
- **FR-011**: Todas as rotas da API DEVEM exigir sessão válida e perfil Administrador, inclusive as herdadas do controlador genérico.
- **FR-012**: A lista de linhas ativas DEVE ficar guardada no aparelho para consulta offline (usada pelas HU-09 e HU-12 na visita técnica) e ser atualizada quando houver conexão; alterar linhas exige conexão.
- **FR-013**: Textos em português do Brasil, moeda em R$ com vírgula decimal e medidas em cm, sem emoji; a tela DEVE funcionar sem rolagem horizontal em 320, 390 e 820 px e em desktop.
- **FR-014**: O botão Salvar DEVE ficar desabilitado durante o envio para que o duplo toque grave uma única vez.

### Entidades principais

- **Linha de alumínio**: nome único, preço por metro de perfil (R$), trespasse entre folhas (cm), desconto na altura da folha (cm), ativa ou inativa, data de criação e de última alteração.

## Critérios de sucesso

- **SC-001**: O administrador cadastra uma linha nova em menos de 1 minuto no celular.
- **SC-002**: 100% dos valores negativos de trespasse e desconto são recusados, no app e na API, em testes automatizados.
- **SC-003**: A tela não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Os valores gravados voltam idênticos na leitura (sem erro de arredondamento) em testes com preços de 2 casas e medidas de 1 casa.
- **SC-005**: Depois de alterar uma linha, a leitura seguinte devolve os valores novos, e nenhuma rota da API de linhas fica acessível sem sessão de Administrador.

## Premissas

- A API, o `core/`, a segurança e o app já existem pela HU-01; esta HU só acrescenta o módulo `linhasaluminio`.
- Os valores do protótipo (Suprema 25, Gold 30 e Linha 32 Pesada) são apenas exemplos para testes e demonstração; os donos cadastram os valores reais pela tela.
- Cores com preço próprio não existem nesta HU (fora do escopo); o preço é por metro de perfil da linha, igual para todas as peças.
- Os campos de decisão adotados (limites, unicidade do nome, última gravação vence, sem exclusão física) estão em `analise.md`.

## Fora do escopo

- Cadastro de cores com preço diferente por cor.
- Exclusão física de linhas.
- Importar tabelas de fabricantes.
