# HU-03: Recuperar a senha

**Como** Administrador,
**quero** pedir a recuperação da minha senha quando eu a esquecer,
**para** voltar a entrar no sistema sem depender de ninguém.

**Módulo:** Acesso
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela de login, **quando** o usuário tocar em "Esqueci minha senha", **então** vê a tela "Recuperar senha" com o campo de e-mail.
2. **Dado** um e-mail em formato inválido, **quando** ele pedir o link, **então** vê "Informe um e-mail válido.".
3. **Dado** qualquer e-mail válido, **quando** ele pedir o link, **então** vê sempre a mesma mensagem: "Se o e-mail estiver cadastrado, você receberá o link em instantes.", sem revelar se o e-mail existe.
4. **Dado** um e-mail de usuário ativo, **quando** o pedido for feito, **então** o usuário recebe um link para definir uma nova senha, com as mesmas regras da HU-02.
5. **Dado** um link já usado ou vencido, **quando** a pessoa abrir, **então** é avisada e orientada a pedir outro.
6. **Dado** a tela de recuperação, **quando** o usuário tocar em "Voltar para o login", **então** volta ao login.

## Regras e observações
- A confirmar: o sistema enviará e-mail (exige servidor de e-mail)? A alternativa é o administrador redefinir a senha na tela de usuários (HU-04), sem e-mail.
- A confirmar: validade do link.

## Fora do escopo
- Recuperação por WhatsApp ou SMS.

## Dependências
- HU-01, HU-02 e HU-04.
