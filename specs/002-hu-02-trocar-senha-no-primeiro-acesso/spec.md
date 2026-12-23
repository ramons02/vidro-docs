# Especificação: HU-02 Trocar a senha no primeiro acesso

**Branch**: `002-hu-02-trocar-senha-no-primeiro-acesso`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-02-trocar-senha-no-primeiro-acesso.md](../../HUs/HU-02-trocar-senha-no-primeiro-acesso.md)
**Módulo / Fase**: Acesso / MVP

## Cenários de usuário e testes

### Cenário 1: Criar a própria senha no primeiro acesso (Prioridade: P1)

A pessoa entra com a senha provisória recebida de outro administrador, é levada à tela "Crie sua nova senha", define a senha e passa a usar o sistema.

**Por que P1**: sem a troca, a senha provisória, conhecida por quem criou a conta, continuaria valendo; é requisito de segurança da constituição (Princípio V).

**Teste independente**: com um usuário aguardando o 1º acesso, entrar com a provisória, definir uma senha válida e ver a tela Início com "Senha alterada com sucesso".

**Cenários de aceite**:

1. **Dado** uma conta com senha provisória, **quando** a pessoa entrar com ela, **então** vê a tela "Crie sua nova senha" e não acessa o sistema antes de trocar (CA-1).
2. **Dado** uma senha nova válida, **quando** a pessoa tocar em "Salvar e entrar", **então** a senha é gravada, a provisória deixa de valer, a pessoa entra no sistema e vê "Senha alterada com sucesso" (CA-4).
3. **Dado** que a senha foi trocada, **quando** alguém tentar entrar com a provisória, **então** o acesso é recusado (CA-5).

### Cenário 2: Ver as regras e o botão em tempo real (Prioridade: P1)

**Por que P1**: sem esse retorno a pessoa erra a senha no celular sem saber o motivo; as regras são o contrato da troca.

**Teste independente**: digitar senhas que violam cada regra e conferir o checklist e o botão.

1. **Dado** a tela de troca, **quando** a nova senha tiver menos de 8 caracteres, ou não tiver letra e número, ou for igual à provisória, ou a confirmação for diferente, **então** o botão "Salvar e entrar" fica desabilitado (CA-2).
2. **Dado** a tela de troca, **quando** a pessoa digitar a nova senha, **então** vê, em tempo real, quais das quatro regras já foram cumpridas (CA-3).

### Cenário 3: Cancelar e sair (Prioridade: P2)

**Por que P2**: permite desistir sem deixar a conta em estado estranho, mas não bloqueia a troca.

**Teste independente**: abrir a tela de troca, tocar em "Cancelar e sair" e tentar entrar de novo com a provisória.

1. **Dado** a tela de troca, **quando** a pessoa tocar em "Cancelar e sair", **então** volta ao login e a provisória continua valendo (CA-6).

### Cenário 4: Mostrar a senha (Prioridade: P3)

**Por que P3**: conforto de digitação, sem efeito de segurança no servidor.

1. **Dado** os campos de senha, **quando** a pessoa tocar em "Mostrar", **então** os dois campos exibem os caracteres; ao tocar em "Ocultar", voltam a ficar escondidos (CA-7).

### Casos de borda

- Sessão restrita expirada (15 minutos) durante a digitação: voltar ao login sem trocar nada; a provisória continua valendo.
- Senha provisória vencida (ver FR-008): o login recusa com "Senha provisória vencida. Peça a um administrador para redefinir a senha." e a troca não é oferecida.
- Sem conexão ao tocar em "Salvar e entrar": avisar "Sem conexão. Conecte-se para salvar a senha." e manter o que foi digitado.
- Duplo toque em "Salvar e entrar": enviar o pedido uma única vez (botão desabilitado durante o envio).
- Conta que já trocou a senha abre a tela de troca (link guardado): redirecionar ao Início, sem erro.
- Abrir qualquer outra tela do sistema com a sessão restrita: redirecionar à tela de troca.
- Nova senha igual à provisória, com letras maiúsculas ou minúsculas diferentes: são senhas diferentes e a regra compara o texto exato.
- Senha com mais de 128 caracteres: recusada com mensagem; o campo limita a digitação a 128.
- Espaços no começo ou no fim da senha: preservados, sem remoção automática.
- A senha nova nunca é exibida de volta, nem registrada em log.

## Requisitos

### Requisitos funcionais

- **FR-001**: Conta com senha provisória DEVE ser levada à tela "Crie sua nova senha" depois do login e NÃO DEVE acessar nenhuma outra tela do sistema antes de trocar a senha (CA-1).
- **FR-002**: A nova senha DEVE ter no mínimo 8 caracteres (e no máximo 128), ao menos 1 letra e 1 número, ser diferente da senha provisória e ter confirmação igual; o app DEVE desabilitar "Salvar e entrar" enquanto alguma regra falhar e a API DEVE validar as mesmas regras (CA-2).
- **FR-003**: A tela DEVE mostrar, em tempo real, as quatro regras ("Pelo menos 8 caracteres", "Pelo menos 1 letra e 1 número", "Diferente da senha provisória", "Confirmação igual à nova senha") com a marca de cumprida ou pendente (CA-3).
- **FR-004**: Ao salvar uma senha válida, o sistema DEVE gravar o hash da nova senha, marcar a conta como sem senha provisória, abrir uma sessão completa, levar a pessoa à tela Início e mostrar "Senha alterada com sucesso" (CA-4).
- **FR-005**: Depois da troca, a senha provisória NÃO DEVE mais autenticar e todas as sessões anteriores da conta DEVEM ser revogadas, exceto a nova (CA-5).
- **FR-006**: "Cancelar e sair" DEVE encerrar a sessão restrita e voltar ao login, sem alterar a senha: a provisória continua valendo até vencer (CA-6).
- **FR-007**: Os dois campos de senha DEVEM ter o controle Mostrar e Ocultar, que age sobre ambos ao mesmo tempo (CA-7).
- **FR-008**: A senha provisória DEVE valer por 7 dias a partir da criação da conta ou da redefinição (HU-04). Vencida, o login com ela DEVE ser recusado com "Senha provisória vencida. Peça a um administrador para redefinir a senha.", somente quando a senha informada estiver correta. Decisão recomendada.
- **FR-009**: A sessão restrita (escopo de troca de senha) DEVE permitir apenas a troca de senha e o "sair"; qualquer outra rota DEVE responder 403, e a rota de troca DEVE responder 403 para sessão completa.
- **FR-010**: A nova senha DEVE ser guardada só com hash forte (Argon2id) e NUNCA aparecer em log, resposta ou mensagem de erro; as respostas da troca DEVEM enviar `Cache-Control: no-store`.
- **FR-011**: A troca exige conexão: sem rede o app DEVE avisar e manter o que foi digitado, e o service worker NÃO DEVE guardar em cache as respostas da troca.
- **FR-012**: Cada regra violada DEVE voltar da API com a mensagem do campo e a regra em português, no envelope `ApiResponse` (`erros`).

### Entidades principais

- **Usuário**: já existe (HU-01). Ganha a data de validade da senha provisória (`senha_provisoria_expira_em`); a troca zera o indicador de senha provisória e essa data.
- **Sessão**: já existe (HU-01). A troca revoga as sessões anteriores da conta e cria uma nova sessão completa.

## Critérios de sucesso

- **SC-001**: Uma pessoa com a provisória conclui a troca e chega ao Início em até 2 minutos, e o checklist reflete a digitação em menos de 100 ms.
- **SC-002**: Depois da troca, 100% das tentativas de login com a provisória são recusadas, e 100% das combinações que violam uma regra mantêm o botão desabilitado e recebem 400 da API.
- **SC-003**: A tela de troca não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhuma senha (provisória ou nova) aparece nos registros (logs) em testes de troca com sucesso e com falha.
- **SC-005**: Com a sessão restrita, 100% das rotas protegidas, exceto troca e sair, respondem 403.

## Premissas

- A validade de 7 dias da provisória, o limite de 128 caracteres e a revogação das demais sessões foram adotados como decisão recomendada (ver `analise.md`, Decisões tomadas).
- Quem cria a conta ou redefine a senha é a HU-04; ela grava a provisória e a validade. A carga inicial dos donos (HU-01) também grava a validade.
- A sessão restrita e o login que a emite vêm da HU-01 (`escopo = TROCA_SENHA`); aqui só entram a tela, a rota de troca e o vencimento.
- O protótipo `vidro-docs/prototipo/components/TrocarSenha.tsx` traz o comportamento e os textos de referência.
- Não há backup: conta perdida com o banco é recriada (decisão dos donos, constituição).

## Fora do escopo

- Troca de senha periódica obrigatória.
- Troca voluntária de senha por quem já tem conta (pode virar uma HU própria).
- Recuperação de senha esquecida (HU-03).
