# Pesquisa e decisões: HU-04 Gerenciar usuários

## D1. Usuário nunca é excluído
- **Decisão**: não existe exclusão; só `ativo = false` (exclusão lógica do `BaseModel`). Rotas de exclusão herdadas do controlador genérico ficam sem efeito (405).
- **Por quê**: preserva o vínculo com dados futuros (quem criou orçamento, quem assinou) e atende o "A confirmar" da HU com a opção mais simples e segura.

## D2. Rotas explícitas além das herdadas
- **Decisão**: `UsuarioController` em `/api/usuarios` com `@PreAuthorize("hasRole('ADMIN')")` na classe: `GET /` (lista), `POST /` (criar), `POST /{id}/redefinir-senha`, `POST /{id}/desativar`, `POST /{id}/reativar`. A rota herdada `toggle-status` passa pela mesma regra de negócio do serviço (não desativar a si mesmo).
- **Por quê**: ações com efeito colateral (revogar sessões, gerar senha) não cabem em um alternador genérico; o `PerfilHerdadoConfig` da HU-01 já protege as rotas herdadas.

## D3. Quem gera a senha
- **Decisão**: na criação, o administrador digita ou usa "Gerar" (feito no app com `crypto.getRandomValues`); a API só recebe a senha, guarda o hash e NÃO a devolve. Na redefinição, a API gera com `SecureRandom` e devolve uma vez.
- **Alfabeto** (igual no app e na API): letras e números sem os ambíguos (`0 O 1 l I`), 10 caracteres, com ao menos 1 letra e 1 número (garantido por sorteio de uma posição para cada).
- **Por quê**: o protótipo usa `Math.random`, inadequado para senha; sem eco da senha na criação, ela não passa de novo pelo servidor.

## D4. Desativação imediata
- **Decisão**: o filtro JWT (HU-01) consulta, a cada requisição, `ativo` e `senha_provisoria` do usuário do token e responde 401 se `ativo = false` ou se o token de sessão completa pertence a conta com senha provisória. Ao desativar ou redefinir, as sessões (`sessoes`) também são revogadas.
- **Por quê**: o token de acesso dura 15 minutos; sem a consulta, o desativado continuaria operando por esse tempo, contra a constituição (Princípio V). Com poucos usuários, uma consulta por requisição é desprezível.
- **Alternativa descartada**: lista de tokens revogados em memória (perde-se ao reiniciar a API).

## D5. Redefinir a própria senha
- **Decisão**: não permitido por esta tela; o caminho é "Esqueci minha senha" (HU-03).
- **Por quê**: o critério de aceite fala em "outro usuário"; redefinir a própria conta derrubaria a sessão em uso sem benefício.

## D6. Situação exibida
- **Decisão**: calculada na API: `DESATIVADO` se `ativo = false`; senão `AGUARDANDO_PRIMEIRO_ACESSO` se `senha_provisoria = true`; senão `ATIVO`. O DTO traz `provisoriaVencida` (booleano) para a etiqueta "Provisória vencida".
- **Por quê**: a regra fica em um lugar e o app só exibe.

## D7. Duplicidade de e-mail
- **Decisão**: normaliza (`trim` e minúsculas), confere antes de inserir e também trata a violação da restrição `uk_usuarios_email` (HU-01) como "Já existe um usuário com esse e-mail.".
- **Por quê**: cobre a corrida entre dois administradores.

## D8. Uso offline
- **Decisão**: a gestão de usuários exige conexão (constituição, Princípio II); sem rede a tela avisa e não usa cache. O service worker não guarda `/api/usuarios`.
- **Por quê**: senha provisória e lista de contas não devem ficar no aparelho.

## D9. Estrutura do código
- **API**: completa `business/usuarios` (criado mínimo na HU-01): `UsuarioController`, `UsuarioService`, `UsuarioValidation`, `UsuarioMapper`, `UsuarioCriarRequest`, `UsuarioListaDTO`, `SenhaProvisoriaDTO`, `GeradorSenhaProvisoria`. Sem migração nova: usa `usuarios` (V1) e a validade da provisória (V2_1, HU-02).
- **App**: rota `app/sistema/usuarios`, componente `Usuarios.tsx` (porte do protótipo), `lib/usuarios/` (cliente da API e gerador de senha); atalho no menu "Mais" já previsto no protótipo.
