# Especificação: HU-04 Gerenciar usuários

**Branch**: `004-hu-04-gerenciar-usuarios`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-04-gerenciar-usuarios.md](../../HUs/HU-04-gerenciar-usuarios.md)
**Módulo / Fase**: Acesso / MVP

## Cenários de usuário e testes

### Cenário 1: Ver os usuários (Prioridade: P1)

O Administrador abre a tela Usuários e vê quem tem acesso, em que situação, e qual linha é a sua.

**Por que P1**: é a base de todas as outras ações e o único lugar onde se controla quem entra.

**Teste independente**: com 3 usuários (ativo, desativado e aguardando o 1º acesso), abrir a tela e conferir nomes, e-mails, perfil, situação e o marcador "(você)".

**Cenários de aceite**:

1. **Dado** a tela Usuários, **quando** o administrador abri-la, **então** vê todos os usuários com nome, e-mail, perfil Administrador, situação (Ativo, Desativado ou Aguardando 1º acesso), e o próprio usuário marcado como "(você)" (CA-1).

### Cenário 2: Criar um administrador (Prioridade: P1)

**Por que P1**: sem cadastro aberto, é o único caminho para um novo administrador entrar no sistema (constituição, Princípio V).

**Teste independente**: criar um usuário, copiar a provisória exibida e entrar com ela (levando à troca da HU-02).

1. **Dado** o botão "+ Novo administrador", **quando** o administrador preencher nome, e-mail e senha provisória e tocar em "Criar", **então** o usuário é criado como Aguardando 1º acesso (CA-2).
2. **Dado** o formulário de novo usuário, **quando** o nome estiver vazio, o e-mail for inválido ou já existir, ou a senha provisória tiver menos de 8 caracteres, **então** o sistema mostra a mensagem do erro e não cria o usuário (CA-3).
3. **Dado** o campo de senha provisória, **quando** o administrador tocar em "Gerar", **então** o sistema preenche uma senha aleatória de 10 caracteres (CA-4).
4. **Dado** um usuário criado, **quando** a criação terminar, **então** a senha provisória é mostrada uma única vez, com o aviso de que será pedida a troca no primeiro acesso (CA-5).

### Cenário 3: Redefinir a senha de outro usuário (Prioridade: P1)

**Por que P1**: é o caminho de recuperação quando o e-mail não funciona (HU-03) e a forma de socorrer o outro dono.

**Teste independente**: redefinir a senha de um usuário ativo, anotar a provisória e entrar com ela.

1. **Dado** outro usuário, **quando** o administrador tocar em "Redefinir senha", **então** o sistema gera uma nova senha provisória, mostrada uma vez, e exige a troca no próximo acesso (CA-6).

### Cenário 4: Desativar e reativar (Prioridade: P1)

**Por que P1**: é como se corta o acesso de uma conta sem perder o histórico; requisito de segurança da constituição.

**Teste independente**: desativar um usuário logado em outro aparelho e ver o acesso cair; reativar e entrar de novo.

1. **Dado** outro usuário, **quando** o administrador tocar em "Desativar", **então** ele não consegue mais entrar; ao tocar em "Reativar", volta a entrar (CA-7).
2. **Dado** o próprio usuário, **quando** o administrador olhar suas ações, **então** não existe a opção de desativar a si mesmo (CA-8).

### Casos de borda

- E-mail com maiúsculas ou espaços nas pontas: normalizar (remover espaços, guardar em minúsculas) antes de comparar a duplicidade.
- Dois administradores criam o mesmo e-mail ao mesmo tempo: a restrição única do banco impede o segundo, que recebe "Já existe um usuário com esse e-mail.".
- Tentar desativar a si mesmo por chamada direta à API (sem passar pela tela): recusar com "Você não pode desativar a si mesmo.".
- Tentar redefinir a própria senha por esta tela: recusar com "Para trocar a sua própria senha, use Esqueci minha senha no login."; a tela não mostra a ação para o próprio usuário.
- Usuário desativado que ainda tem sessão aberta: perde o acesso na próxima requisição à API, sem esperar o token expirar.
- Usuário em Aguardando 1º acesso desativado e depois reativado: volta a Aguardando 1º acesso; se a provisória venceu (7 dias, HU-02), a tela mostra "Provisória vencida" e a ação indicada é "Redefinir senha".
- Reativar um usuário bloqueado por tentativas erradas: o bloqueio é zerado.
- Sem conexão: a tela avisa "Sem conexão. A gestão de usuários exige conexão." e não mostra dados guardados.
- Duplo toque em "Criar", "Redefinir senha" ou "Desativar": enviar o pedido uma única vez (botão desabilitado durante o envio).
- Excluir usuário: não existe; qualquer tentativa de exclusão direta é recusada e o usuário permanece.
- Sempre sobra ao menos um administrador ativo: como ninguém desativa a si mesmo, quem desativa outro continua ativo.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Usuários DEVE listar todos os usuários com nome, e-mail, perfil Administrador, situação (Ativo, Desativado ou Aguardando 1º acesso) e a marca "(você)" no próprio usuário, que vem primeiro; os demais por data de criação (CA-1).
- **FR-002**: O botão "+ Novo administrador" DEVE abrir o formulário com nome, e-mail, perfil (campo travado em Administrador) e senha provisória; ao tocar em "Criar", o usuário DEVE nascer ativo, com senha provisória e validade de 7 dias (HU-02), na situação Aguardando 1º acesso (CA-2).
- **FR-003**: A criação DEVE ser recusada, com a mensagem do erro, quando o nome estiver vazio ("Informe o nome."), o e-mail for inválido ("Informe um e-mail válido."), o e-mail já existir ("Já existe um usuário com esse e-mail.") ou a senha provisória tiver menos de 8 caracteres ("A senha provisória deve ter pelo menos 8 caracteres."); a API DEVE validar de novo (CA-3).
- **FR-004**: O botão "Gerar" DEVE preencher uma senha aleatória de 10 caracteres, de alfabeto sem caracteres ambíguos, com ao menos 1 letra e 1 número, gerada com fonte criptograficamente segura (CA-4).
- **FR-005**: Concluída a criação, a tela DEVE mostrar a senha provisória uma única vez, com o aviso de que a troca será pedida no primeiro acesso e de que a senha não será mostrada de novo; a senha DEVE existir só na memória da tela, nunca em armazenamento local, cache ou log (CA-5).
- **FR-006**: "Redefinir senha" DEVE gerar, na API, nova senha provisória de 10 caracteres, gravá-la com hash, marcar a conta como Aguardando 1º acesso com validade de 7 dias, revogar as sessões da conta e mostrar a senha uma única vez (CA-6). Só vale para outro usuário.
- **FR-007**: "Desativar" DEVE impedir novas entradas, revogar as sessões da conta e fazer a API recusar o token de acesso já emitido na próxima requisição; "Reativar" DEVE devolver o acesso e zerar o bloqueio por tentativas (CA-7).
- **FR-008**: A opção "Desativar" NÃO DEVE existir para o próprio usuário e a API DEVE recusar a desativação de si mesmo, inclusive pela rota herdada de alteração de situação (CA-8).
- **FR-009**: O perfil DEVE ser sempre Administrador, travado na tela e fixado pela API; o campo de perfil enviado pelo cliente DEVE ser ignorado.
- **FR-010**: Usuário NUNCA DEVE ser excluído, só desativado; nenhuma rota de exclusão de usuário DEVE funcionar.
- **FR-011**: Toda rota de usuários DEVE exigir sessão de Administrador (`@PreAuthorize("hasRole('ADMIN')")` na classe), inclusive as rotas herdadas do controlador genérico; as respostas DEVEM enviar `Cache-Control: no-store`.
- **FR-012**: A API NUNCA DEVE devolver, listar ou registrar em log o hash ou a senha de um usuário; a senha provisória sai apenas na resposta da redefinição, uma única vez, e senhas e e-mails não DEVEM aparecer em log.
- **FR-013**: A tela DEVE sinalizar "Provisória vencida" quando a validade da senha provisória passou, indicando "Redefinir senha" como a ação.
- **FR-014**: A gestão de usuários exige conexão: sem rede a tela DEVE avisar e NÃO DEVE exibir nem enfileirar nada; o service worker NÃO DEVE guardar em cache as respostas de `/api/usuarios`.

### Entidades principais

- **Usuário**: pessoa com acesso (nome, e-mail único em minúsculas, hash da senha, indicador e validade da senha provisória, ativo, contagem de falhas, bloqueio até). Perfil único Administrador. Situação exibida: Ativo (ativo e sem provisória), Aguardando 1º acesso (ativo e com provisória) ou Desativado (inativo).
- **Sessão**: já existe (HU-01); é revogada ao desativar e ao redefinir a senha.

## Critérios de sucesso

- **SC-001**: A lista de usuários carrega em até 2 segundos em rede 4G comum e o administrador cria um usuário em menos de 1 minuto.
- **SC-002**: 100% das tentativas de o administrador desativar a si mesmo ou redefinir a própria senha pela tela são recusadas, na interface e na API.
- **SC-003**: As telas e formulários de usuários não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhuma senha provisória, senha ou e-mail aparece nos registros (logs), e a senha provisória não é recuperável por nenhuma listagem depois de mostrada.
- **SC-005**: Depois de "Desativar", 100% das requisições do usuário desativado, com token antigo ou cookie de renovação, são recusadas (401).

## Premissas

- Os valores de provisória (10 caracteres, validade de 7 dias, mínimo de 8) e a regra de nunca excluir usuários foram adotados como decisão recomendada (ver `analise.md`, Decisões tomadas).
- Os dois donos são criados na implantação por script (HU-01); esta tela cria os demais administradores.
- Trocar a própria senha segue pela recuperação (HU-03); a troca no primeiro acesso é da HU-02.
- O protótipo `vidro-docs/prototipo/components/Screens2.tsx` (`Usuarios`) traz o comportamento e os textos de referência; o gerador de senha do protótipo usa `Math.random` e NÃO deve ser copiado: o app usa `crypto.getRandomValues`.
- A senha provisória escolhida pelo administrador só precisa ter 8 caracteres, como na HU; "Gerar" é o caminho recomendado.
- Não há backup: usuários perdidos com o banco são recriados (decisão dos donos, constituição).

## Fora do escopo

- Outros perfis de acesso.
- Histórico de acessos por usuário.
- Edição de nome ou e-mail de usuário existente.
- Exclusão de usuários.
