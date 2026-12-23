# Pesquisa e decisões: HU-03 Recuperar a senha

## D1. E-mail ou redefinição pelo administrador
- **Decisão**: o sistema envia o e-mail com o link, por SMTP configurado na implantação. A redefinição pelo outro administrador (HU-04) permanece como caminho alternativo.
- **Por quê**: o `ESBOCO.md` prevê "recuperação de senha por e-mail" e o critério de aceite pede um link; com dois donos, a alternativa manual não atende o dono que está sozinho. Item "A confirmar" da HU resolvido como decisão recomendada.
- **Alternativas**: só redefinição pelo administrador (descartada: contraria CA-4); serviço de e-mail de terceiros por API (descartada: SMTP simples basta para dois usuários e não cria dependência de produto).
- **Requisito de infra**: `SMTP_HOST`, `SMTP_PORTA`, `SMTP_USUARIO`, `SMTP_SENHA`, `SMTP_REMETENTE` e `APP_URL_PUBLICA` em `vidro-infra/.env.exemplo` (sem valores reais).

## D2. Token e validade
- **Decisão**: token de 256 bits (`SecureRandom`, base64url), guardado só como SHA-256 em `recuperacoes_senha`; validade de 30 minutos; uso único; pedido novo invalida os anteriores.
- **Por quê**: o link é equivalente a uma senha temporária; curto e de uso único reduz o dano de um e-mail lido por outra pessoa. Item "A confirmar" (validade) resolvido.

## D3. Não revelar contas
- **Decisão**: resposta idêntica (200 com a mesma mensagem) para e-mail inexistente, desativado, ativo ou acima do limite; a consulta da conta, a gravação do pedido e o envio do e-mail rodam em `@Async` depois de a resposta ser devolvida, para que o tempo de resposta não revele a existência da conta (a escrita no banco existe só para conta ativa).
- **Por quê**: CA-3 e Princípio V.

## D4. Limite de pedidos
- **Decisão**: no máximo 3 pedidos por e-mail por hora, contados na própria tabela `recuperacoes_senha` (pedidos criados na última hora); excedentes respondem igual, sem e-mail.
- **Por quê**: impede usar o sistema para inundar a caixa de entrada de um dono; sem cache distribuído (YAGNI). Pedidos de e-mail inexistente não geram linha; o limite aplica-se só a contas ativas e a resposta continua igual.

## D5. Rotas públicas e proteção
- **Decisão**: `RecuperacaoSenhaController` novo, em `/api/auth`, público de propósito, e incluído em `PUBLICOS` do `ControllersProtegidosTest`. Três rotas: pedir, validar o link, redefinir. Respostas com `Cache-Control: no-store`.
- **Por quê**: a convenção exige `@PreAuthorize("hasRole('ADMIN')")` em todo controlador; esta é exceção explícita e testada, como o `AuthController`.
- **Link com token na consulta** (`?token=`): a página do app lê o token, envia por POST e troca a URL (`history.replaceState`) para não deixar o token na barra de endereço; página com `Referrer-Policy: no-referrer`.

## D6. Efeitos da redefinição
- **Decisão**: ao redefinir, grava o hash, `senha_provisoria = false`, validade nula, zera `tentativas_falhas` e `bloqueado_ate`, marca o pedido como usado, invalida os demais pedidos e revoga todas as sessões. Não abre sessão: leva ao login.
- **Por quê**: quem recupera por e-mail prova posse da caixa, não da senha; exigir novo login confirma que a senha nova funciona e evita sessão aberta a partir de um link de e-mail.

## D7. Regras da nova senha
- **Decisão**: `SenhaPolitica` da HU-02 (8 a 128 caracteres, letra e número, confirmação igual); a regra "diferente da provisória" não se aplica. Também não se exige senha diferente da atual (YAGNI): trocar para a mesma senha não cria risco novo.
- **Por quê**: coerência com a constituição (Princípio V) e com a HU-02.

## D8. Uso offline
- **Decisão**: exige conexão (constituição, Princípio II); nada é enfileirado nem guardado no aparelho.

## D9. Estrutura do código
- **API**: módulo `business/auth` (`RecuperacaoSenhaController`, `RecuperacaoSenhaService`, `RecuperacaoSenhaRepository`, `EmailService`); dependência `spring-boot-starter-mail`; migração `V3_1__criar_recuperacoes_senha.sql`.
- **App**: rotas `app/sistema/recuperar-senha` e `app/sistema/redefinir-senha`, componentes `RecuperarSenha.tsx` e `RedefinirSenha.tsx`, reutilizando `RegrasSenha.tsx` e `politicaSenha.ts` da HU-02.
