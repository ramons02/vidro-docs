# HU-04: Gerenciar usuários

**Como** Administrador,
**quero** criar, redefinir a senha e desativar usuários administradores,
**para** controlar quem entra no sistema.

**Módulo:** Acesso
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Usuários, **quando** o administrador abri-la, **então** vê todos os usuários com nome, e-mail, perfil Administrador, situação (Ativo, Desativado ou Aguardando 1º acesso), e o próprio usuário marcado como "(você)".
2. **Dado** o botão "+ Novo administrador", **quando** o administrador preencher nome, e-mail e senha provisória e tocar em "Criar", **então** o usuário é criado como Aguardando 1º acesso.
3. **Dado** o formulário de novo usuário, **quando** o nome estiver vazio, o e-mail for inválido ou já existir, ou a senha provisória tiver menos de 8 caracteres, **então** o sistema mostra a mensagem do erro e não cria o usuário.
4. **Dado** o campo de senha provisória, **quando** o administrador tocar em "Gerar", **então** o sistema preenche uma senha aleatória de 10 caracteres.
5. **Dado** um usuário criado, **quando** a criação terminar, **então** a senha provisória é mostrada uma única vez, com o aviso de que será pedida a troca no primeiro acesso.
6. **Dado** outro usuário, **quando** o administrador tocar em "Redefinir senha", **então** o sistema gera uma nova senha provisória, mostrada uma vez, e exige a troca no próximo acesso.
7. **Dado** outro usuário, **quando** o administrador tocar em "Desativar", **então** ele não consegue mais entrar; ao tocar em "Reativar", volta a entrar.
8. **Dado** o próprio usuário, **quando** o administrador olhar suas ações, **então** não existe a opção de desativar a si mesmo.

## Regras e observações
- O perfil é sempre Administrador e o campo aparece travado.
- A confirmar: usuário nunca é excluído, só desativado.

## Fora do escopo
- Outros perfis de acesso.
- Histórico de acessos por usuário.

## Dependências
- HU-01 e HU-02.
