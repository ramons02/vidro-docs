# Especificação: HU-01 Entrar no sistema

**Branch**: `001-hu-01-entrar-no-sistema`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-01-entrar-no-sistema.md](../../HUs/HU-01-entrar-no-sistema.md)
**Módulo / Fase**: Acesso / MVP

## Cenários de usuário e testes

### Cenário 1: Entrar com e-mail e senha (Prioridade: P1)

O Administrador abre a área da equipe, informa e-mail e senha e chega à tela Início.

**Por que P1**: sem entrar não existe nenhum outro recurso; é a porta de todo o sistema.

**Teste independente**: com um usuário ativo cadastrado, entrar pela tela de login e ver a tela Início, no celular e no tablet.

**Cenários de aceite**:

1. **Dado** um usuário ativo com e-mail e senha corretos, **quando** ele entrar, **então** é levado à tela Início (CA-1).
2. **Dado** um e-mail e uma senha que não conferem, **quando** ele tentar entrar, **então** vê "E-mail ou senha inválidos.", sem dizer qual dos dois está errado (CA-2).
3. **Dado** um e-mail em formato inválido, **quando** ele tentar entrar, **então** vê "Informe um e-mail válido." sem consultar o servidor (CA-3).
4. **Dado** um usuário desativado, **quando** ele tentar entrar, **então** o acesso é negado com "Usuário desativado. Fale com um administrador." (CA-4).
5. **Dado** uma conta com senha provisória, **quando** a pessoa entrar com ela, **então** é levada à troca de senha antes de usar o sistema (CA-5, tela da HU-02).

### Cenário 2: Mostrar e ocultar a senha (Prioridade: P2)

**Por que P2**: reduz erro de digitação no celular, mas não bloqueia o acesso.

**Teste independente**: digitar uma senha e alternar Mostrar e Ocultar.

1. **Dado** o campo de senha, **quando** o usuário tocar em "Mostrar", **então** os caracteres aparecem; ao tocar em "Ocultar", voltam a ficar escondidos (CA-6).

### Cenário 3: Sair do sistema (Prioridade: P1)

**Por que P1**: encerrar a sessão em aparelho compartilhado ou perdido é requisito de segurança.

**Teste independente**: logado, abrir o menu da conta, tocar em "Sair" e confirmar que voltar à tela anterior não reabre o sistema.

1. **Dado** um usuário logado, **quando** ele abrir o menu da conta e tocar em "Sair", **então** a sessão é encerrada e ele volta ao login (CA-7).

### Cenário 4: Caminhos de saída do login (Prioridade: P3)

1. **Dado** a tela de login, **quando** o usuário tocar em "Esqueci minha senha", **então** vai para a recuperação de senha (HU-03); em "Voltar ao site", vai para o site (HU-24) (CA-8).

### Casos de borda

- Sem conexão na tela de login: avisar "Sem conexão. Conecte-se para entrar." e não enviar o pedido (a constituição exige conexão para o login).
- E-mail com maiúsculas ou espaços nas pontas: normalizar (remover espaços, comparar sem diferenciar maiúsculas).
- Várias tentativas erradas seguidas: bloquear temporariamente a conta e avisar quanto tempo falta (ver FR-009).
- Usuário desativado com senha errada: responder como credencial inválida, sem revelar que a conta existe ou está desativada.
- Sessão expirada com o app aberto e online: renovar em segundo plano; se não for possível, voltar ao login sem perder rascunhos locais.
- Sessão já iniciada e aparelho offline: o app continua utilizável com a sessão guardada (regra de uso offline, HU-22); a renovação acontece quando a conexão voltar.
- Sair sem conexão: limpar o aparelho e adiar a revogação no servidor para quando a rede voltar; antes, avisar se houver rascunhos ainda não sincronizados, para que nada se perca.
- Duplo toque em "Entrar": enviar o pedido uma única vez (botão desabilitado durante o envio).
- Usuário desativado depois de já estar logado: a próxima requisição à API é negada, porque o filtro consulta a situação do usuário a cada requisição (HU-04).

## Requisitos

### Requisitos funcionais

- **FR-001**: O sistema DEVE autenticar por e-mail e senha e, em caso de sucesso, abrir a tela Início (CA-1).
- **FR-002**: O sistema DEVE responder "E-mail ou senha inválidos." para e-mail inexistente ou senha errada, com a mesma mensagem e sem pistas de qual dado falhou (CA-2).
- **FR-003**: O formulário DEVE validar o formato do e-mail no aparelho e mostrar "Informe um e-mail válido." sem chamar o servidor; a API DEVE validar de novo (CA-3).
- **FR-004**: O sistema DEVE negar o acesso de usuário desativado com a mensagem "Usuário desativado. Fale com um administrador.", mostrada somente quando a senha informada está correta (CA-4).
- **FR-005**: Conta com senha provisória DEVE receber uma sessão restrita, que só permite a troca de senha (HU-02), e o app DEVE levar a pessoa à tela de troca antes de qualquer outra tela (CA-5). A senha provisória vence em 7 dias (HU-02): vencida e correta, o login é recusado com a mensagem definida na HU-02.
- **FR-006**: O campo de senha DEVE ter o controle Mostrar e Ocultar (CA-6).
- **FR-007**: O sistema DEVE oferecer "Sair" no menu da conta; sair DEVE invalidar a sessão no servidor e apagar do aparelho os dados de sessão, voltando ao login (CA-7).
- **FR-008**: A tela de login DEVE ter "Esqueci minha senha" (HU-03) e "Voltar ao site" (HU-24) (CA-8).
- **FR-009**: Após 5 tentativas erradas seguidas para o mesmo e-mail, o sistema DEVE bloquear novas tentativas por 15 minutos e informar o tempo restante. Valor adotado como decisão recomendada.
- **FR-010**: A sessão DEVE usar token de acesso de curta duração (15 minutos) e token de renovação. Sem "Manter conectado" a renovação vale 12 horas; com "Manter conectado", 30 dias. Valor adotado como decisão recomendada.
- **FR-011**: O sistema NÃO DEVE ter cadastro aberto nem recuperar contas por esta tela; contas são criadas só por um Administrador (HU-04).
- **FR-012**: Senhas DEVEM ser guardadas só com hash forte e NUNCA aparecer em log, resposta ou mensagem de erro; e-mails e tokens também não DEVEM ser gravados em log.
- **FR-013**: Todo o tráfego DEVE ser por HTTPS e o token de renovação DEVE ser enviado em cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- **FR-014**: Cada rota protegida da API DEVE exigir sessão válida e perfil Administrador, inclusive as rotas herdadas do controlador genérico.
- **FR-015**: Sem conexão, o login DEVE avisar que precisa de conexão e manter o que foi digitado; o app já autenticado DEVE continuar utilizável offline com a sessão guardada.

### Entidades principais

- **Usuário**: pessoa com acesso (nome, e-mail único, hash da senha, indicador de senha provisória, ativo, contagem de falhas, bloqueio até). Perfil único: Administrador. Cadastro e edição na HU-04.
- **Sessão (token de renovação)**: registro da sessão em um aparelho, com validade, indicador de "manter conectado" e situação (ativa ou revogada).

## Critérios de sucesso

- **SC-001**: Um usuário com credenciais corretas chega ao Início em até 3 segundos em rede 4G comum.
- **SC-002**: 100% das respostas de falha de credencial têm a mesma mensagem e formato, para e-mail inexistente e senha errada.
- **SC-003**: A tela de login não tem rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhuma senha, e-mail ou token aparece nos registros (logs) em testes de entrada com sucesso e com falha.
- **SC-005**: Depois de "Sair", nenhuma rota protegida responde com o token antigo.

## Premissas

- Limite de tentativas, duração da sessão e do "Manter conectado" usam os valores de FR-009 e FR-010, adotados como decisão recomendada (ver `analise.md`, Decisões tomadas); podem ser alterados depois sem mudar a estrutura.
- A implantação cria um único administrador padrão, `admin@artevidros.com`, com senha provisória vinda de variável de ambiente (`ADMIN_INICIAL_SENHA`, fora do git); os dois donos criam os seus próprios logins pela tela de usuários (HU-04). Recomendação de segurança: depois que os donos criarem os seus logins, desativem o `admin@artevidros.com` na tela de usuários, porque o e-mail é previsível.
- Recuperação de senha por e-mail (HU-03) e troca no primeiro acesso (HU-02) são outras entregas; aqui só existe o encaminhamento para elas.
- O protótipo `vidro-docs/prototipo` já traz a tela e o comportamento de referência (`components/Login.tsx`).
- Não há backup: um banco perdido exige recriar as contas (decisão dos donos, constituição).

## Fora do escopo

- Entrar por telefone ou código de WhatsApp.
- Vários perfis de acesso.
- Autenticação em dois fatores.
