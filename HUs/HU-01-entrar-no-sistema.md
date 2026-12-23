# HU-01: Entrar no sistema

**Como** Administrador,
**quero** entrar com o meu e-mail e a minha senha,
**para** acessar o sistema da Arte Vidros.

**Módulo:** Acesso
**Fase:** MVP

## Critérios de aceite
1. **Dado** um usuário ativo com e-mail e senha corretos, **quando** ele entrar, **então** é levado à tela Início.
2. **Dado** um e-mail e uma senha que não conferem, **quando** ele tentar entrar, **então** vê "E-mail ou senha inválidos.", sem dizer qual dos dois está errado.
3. **Dado** um e-mail em formato inválido, **quando** ele tentar entrar, **então** vê "Informe um e-mail válido." sem consultar o servidor.
4. **Dado** um usuário desativado, **quando** ele tentar entrar, **então** o acesso é negado com "Usuário desativado. Fale com um administrador.".
5. **Dado** uma conta com senha provisória, **quando** a pessoa entrar com ela, **então** é levada à troca de senha antes de usar o sistema (HU-02).
6. **Dado** o campo de senha, **quando** o usuário tocar em "Mostrar", **então** os caracteres aparecem; ao tocar em "Ocultar", voltam a ficar escondidos.
7. **Dado** um usuário logado, **quando** ele abrir o menu da conta e tocar em "Sair", **então** a sessão é encerrada e ele volta ao login.
8. **Dado** a tela de login, **quando** o usuário tocar em "Esqueci minha senha", **então** vai para a recuperação de senha (HU-03); em "Voltar ao site", vai para o site (HU-24).

## Regras e observações
- Não existe cadastro aberto: só um Administrador cria contas (HU-04).
- Existe um único perfil, Administrador, com acesso total (constituição).
- Entrar exige conexão; depois de logado, o app segue a regra de uso offline (HU-22).
- Senha guardada apenas com hash forte, nunca exibida nem registrada em log.
- A confirmar: limite de tentativas erradas seguidas e tempo de bloqueio.
- A confirmar: duração da sessão e do "Manter conectado".

## Fora do escopo
- Entrar por telefone ou código de WhatsApp.
- Vários perfis de acesso.

## Dependências
- Nenhuma.
