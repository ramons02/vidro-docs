# Especificação: HU-03 Recuperar a senha

**Branch**: `003-hu-03-recuperar-senha`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-03-recuperar-senha.md](../../HUs/HU-03-recuperar-senha.md)
**Módulo / Fase**: Acesso / MVP

## Cenários de usuário e testes

### Cenário 1: Pedir o link de recuperação (Prioridade: P1)

Quem esqueceu a senha toca em "Esqueci minha senha" no login, informa o e-mail e recebe um link por e-mail para definir uma nova senha.

**Por que P1**: sem recuperação, esquecer a senha exige que o outro dono redefina a conta; a HU existe para o dono voltar a entrar sozinho.

**Teste independente**: com um usuário ativo cadastrado, pedir o link pela tela e receber o e-mail (caixa de teste) com o link.

**Cenários de aceite**:

1. **Dado** a tela de login, **quando** o usuário tocar em "Esqueci minha senha", **então** vê a tela "Recuperar senha" com o campo de e-mail (CA-1).
2. **Dado** um e-mail em formato inválido, **quando** ele pedir o link, **então** vê "Informe um e-mail válido." (CA-2).
3. **Dado** qualquer e-mail válido, **quando** ele pedir o link, **então** vê sempre a mesma mensagem: "Se o e-mail estiver cadastrado, você receberá o link em instantes.", sem revelar se o e-mail existe (CA-3).
4. **Dado** um e-mail de usuário ativo, **quando** o pedido for feito, **então** o usuário recebe um link para definir uma nova senha, com as mesmas regras da HU-02 (CA-4).

### Cenário 2: Definir a nova senha pelo link (Prioridade: P1)

**Por que P1**: é o passo que efetivamente devolve o acesso.

**Teste independente**: abrir o link recebido, definir uma senha válida e entrar com ela.

1. **Dado** o link recebido, **quando** a pessoa o abrir, **então** vê a tela para definir a nova senha, com as regras em tempo real (CA-4).
2. **Dado** uma senha válida, **quando** a pessoa concluir, **então** a senha é trocada, o link deixa de valer e ela é levada ao login com "Senha alterada com sucesso. Entre com a nova senha." (CA-4).

### Cenário 3: Link usado ou vencido (Prioridade: P1)

**Por que P1**: um link antigo é uma credencial; tratá-lo mal é falha de segurança.

**Teste independente**: abrir um link já usado e outro vencido.

1. **Dado** um link já usado ou vencido, **quando** a pessoa abrir, **então** é avisada e orientada a pedir outro (CA-5).

### Cenário 4: Voltar para o login (Prioridade: P3)

1. **Dado** a tela de recuperação, **quando** o usuário tocar em "Voltar para o login", **então** volta ao login (CA-6).

### Casos de borda

- E-mail com maiúsculas ou espaços nas pontas: normalizar (remover espaços, comparar sem diferenciar maiúsculas).
- E-mail de usuário desativado ou inexistente: mesma mensagem e mesmo tempo de resposta; nenhum e-mail é enviado.
- Vários pedidos seguidos: no máximo 3 por e-mail em 1 hora; os excedentes recebem a mesma mensagem, sem novo e-mail.
- Novo pedido: invalida os links anteriores da conta; só o mais recente vale.
- Sem conexão na tela: avisar "Sem conexão. Conecte-se para recuperar a senha." e manter o e-mail digitado.
- Duplo toque em "Enviar link": enviar o pedido uma única vez (botão desabilitado durante o envio).
- Servidor de e-mail indisponível: o pedido continua respondendo a mesma mensagem; a falha vai ao registro técnico sem e-mail do usuário nem link; o outro administrador pode redefinir a senha (HU-04).
- Conta bloqueada por tentativas erradas (HU-01): a recuperação libera o bloqueio ao trocar a senha.
- Conta com senha provisória ainda não trocada: pode recuperar; a nova senha vale como a definitiva e encerra o primeiro acesso.
- Link aberto em outro aparelho: funciona, pois o link não depende de sessão.
- Troca concluída: todas as sessões da conta são revogadas (quem estiver logado precisa entrar de novo).

## Requisitos

### Requisitos funcionais

- **FR-001**: O login DEVE ter "Esqueci minha senha", que abre a tela "Recuperar senha" com o campo de e-mail e o botão "Enviar link" (CA-1).
- **FR-002**: O formulário DEVE validar o formato do e-mail no aparelho e mostrar "Informe um e-mail válido." sem chamar o servidor; a API DEVE validar de novo (CA-2).
- **FR-003**: Para qualquer e-mail válido, o sistema DEVE responder sempre a mesma mensagem, "Se o e-mail estiver cadastrado, você receberá o link em instantes.", com o mesmo status e formato, sem revelar se o e-mail existe ou está ativo (CA-3).
- **FR-004**: Para e-mail de usuário ativo, o sistema DEVE enviar por e-mail um link de uso único, válido por 30 minutos, que abre a tela de nova senha com as regras da HU-02 (mínimo de 8 caracteres, ao menos 1 letra e 1 número, confirmação igual) (CA-4). Decisão recomendada: o e-mail é enviado por servidor SMTP configurado na implantação.
- **FR-005**: O link DEVE ser recusado se já foi usado, se venceu ou se foi substituído por pedido mais novo, e a tela DEVE avisar "Este link não é mais válido. Peça um novo link." com o acesso ao pedido de novo link (CA-5).
- **FR-006**: A tela de recuperação DEVE ter "Voltar para o login" (CA-6).
- **FR-007**: A nova senha DEVE ser gravada só com hash forte e, ao concluir, o sistema DEVE marcar o link como usado, revogar todas as sessões da conta, zerar o bloqueio por tentativas e a senha provisória, e levar a pessoa ao login (CA-4).
- **FR-008**: O token do link DEVE ser aleatório de 256 bits, guardado só como hash no banco, e o link, o token, o e-mail e a senha NUNCA DEVEM aparecer em log ou mensagem de erro.
- **FR-009**: Cada e-mail DEVE ter no máximo 3 pedidos por hora; os excedentes respondem a mesma mensagem do FR-003 sem enviar e-mail.
- **FR-010**: A resposta do pedido NÃO DEVE depender de a conta existir, inclusive no tempo: depois de validar o formato, a consulta da conta, a gravação do pedido e o envio do e-mail DEVEM ocorrer de forma assíncrona, depois de responder.
- **FR-011**: A recuperação exige conexão: sem rede o app DEVE avisar e manter o que foi digitado, e o service worker NÃO DEVE guardar em cache as respostas dessas rotas.
- **FR-012**: As rotas de recuperação DEVEM ser públicas apenas as três desta HU (pedir, validar link, redefinir), listadas em `PUBLICOS` do `ControllersProtegidosTest`; todas enviam `Cache-Control: no-store`.
- **FR-013**: O texto do e-mail DEVE estar em português do Brasil, com a identidade Arte Vidros, o prazo de 30 minutos e o aviso para ignorar a mensagem se não foi a pessoa que pediu, sem emoji.

### Entidades principais

- **Usuário**: já existe (HU-01). Seus campos de senha, provisória, bloqueio e situação são lidos e atualizados pela redefinição.
- **Pedido de recuperação**: registro do link emitido para um usuário, com o hash do token, a validade de 30 minutos e o momento de uso. Um pedido novo invalida os anteriores.
- **Sessão**: já existe (HU-01); todas as da conta são revogadas ao redefinir.

## Critérios de sucesso

- **SC-001**: O dono recupera o acesso (pedir, abrir o e-mail, definir a senha e entrar) em até 5 minutos, com o e-mail chegando em até 1 minuto em condições normais.
- **SC-002**: 100% das respostas do pedido, para e-mail inexistente, desativado, ativo ou excedente de limite, têm o mesmo status, a mesma mensagem e o mesmo formato.
- **SC-003**: As telas de recuperação e de nova senha não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhum e-mail, link, token ou senha aparece nos registros (logs) em testes com sucesso e com falha.
- **SC-005**: 100% dos links usados, vencidos ou substituídos são recusados, e depois da redefinição nenhuma sessão anterior da conta continua válida.

## Premissas

- O e-mail depende de um servidor SMTP definido na implantação (variáveis `SMTP_*` em `.env` da `vidro-infra`, fora do git). Sem SMTP configurado, o pedido responde igual e nada é enviado; o caminho alternativo é o outro administrador redefinir a senha na tela de usuários (HU-04).
- A validade de 30 minutos, o uso único e o limite de 3 pedidos por hora foram adotados como decisão recomendada (ver `analise.md`, Decisões tomadas).
- As regras de senha e o componente de checklist vêm da HU-02; o login, as sessões e o bloqueio vêm da HU-01; a tela de usuários vem da HU-04.
- O endereço público do app para montar o link vem da variável `APP_URL_PUBLICA`.
- O protótipo `vidro-docs/prototipo/components/Login.tsx` (modo "recuperar") traz os textos de referência.
- Não há backup: pedidos de recuperação perdidos com o banco simplesmente deixam de valer.

## Fora do escopo

- Recuperação por WhatsApp ou SMS.
- Perguntas de segurança.
- Troca voluntária de senha por quem já tem conta e está logado.
