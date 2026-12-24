# Entrada em produção da Arte Vidros

Roteiro para colocar o sistema no ar pela primeira vez, com o banco vazio. Cada passo cita o arquivo em que está o detalhe. Valores de variáveis nunca entram neste documento nem no git.

Decisão dos donos: **não há cópia de segurança** (banco, PDFs e chave). O que se perde não volta. Por isso a guarda da chave (passo 2) e o ensaio dela (passo 10) são obrigatórios.

## 1. O que o banco novo já traz

O banco nasce vazio de dados de teste. As migrações do Flyway criam a estrutura e só estes dados:

| Migração | Tabela | O que grava | Tipo |
|---|---|---|---|
| `V8_2` | `tipologias` | 12 tipos de esquadria e de vidro da biblioteca inicial (box, porta pivotante, sacada, guarda-corpo e semelhantes) | catálogo estrutural |
| `V12_1` | `cores_aluminio` | Branco, Preto, Bronze, Natural anodizado | catálogo estrutural |
| `V17_1` | `parametros_producao` | 1 linha com os padrões de produção | parâmetros |
| `V27_1` | `modelos_contrato` | 1 modelo de contrato, versão 1, com texto genérico e variáveis `{{...}}` | modelo |
| `V31_1` | `limites_mei` | limites anuais do MEI: 2026 (R$ 81.000,00), 2027 (R$ 110.000,00) e 2028 (R$ 140.000,00) | parâmetros legais |
| `V34_4` | `lgpd_controle` | 1 linha de controle (o canário da chave é gravado na primeira subida) | controle |

Fora das migrações, a API cria na subida o **administrador padrão** (`CargaInicialAdministradores`): `admin@artevidros.com`, com a senha de `ADMIN_INICIAL_SENHA`, marcada como provisória.

Conferido em banco vazio (ensaio integrado de 24/12/2026): as 55 migrações aplicam do zero, inclusive a `V34_6` (contração), e as únicas linhas existentes são as listadas acima, mais 1 usuário (o administrador padrão). Nenhuma migração nem carga cria cliente, orçamento, material, fornecedor, vidraçaria, lançamento ou qualquer dado de exemplo. Os dados de negócio (vidraçaria, usuários, materiais, linhas de alumínio, fornecedores) entram só pelo cadastro dos donos.

Os campos pessoais (documento, telefone, e-mail, endereço, nome e número, bairro e CEP do cliente; e-mail dos usuários; telefone do fornecedor; dados da vidraçaria) são gravados cifrados com a chave dos dados. Em banco novo não existe coluna em claro: `lgpd.sh preencher` e `lgpd.sh verificar` **não** fazem parte da implantação; valem só para um banco legado com dados em claro.

## 2. Variáveis de ambiente

Só os nomes. Quem grava o `.env` da produção é o `gravar-env.sh`, que gera sozinho as senhas e a chave e pergunta o resto. O modelo está em `env/producao.env.example` do `vidro-infra`.

API e banco (`/opt/artevidros/prod/.env`, fora do git):

- `DB_URL`, `DB_USER`, `DB_PASS`
- `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`
- `SERVER_PORT`, `TZ`
- `JWT_SECRET` (mínimo de 32 caracteres)
- `ARTE_VIDROS_CHAVE_DADOS` (mínimo de 32 caracteres; sem ela a API não sobe)
- `ARTE_VIDROS_CHAVE_DADOS_ANTERIOR` (vazia; só preenchida durante uma troca de chave)
- `ARTE_VIDROS_CANARIO` (opcional; texto do canário. Sem ele a API usa um texto interno)
- `COOKIE_SEGURO` (`true` em produção)
- `APP_URL_PUBLICA` (link dos e-mails de recuperação de senha)
- `ARTE_VIDROS_URL_PUBLICA` (link da proposta e do projeto 3D enviados ao cliente; no `producao/compose.yaml`, deve apontar para o endereço real do app)
- `ADMIN_INICIAL_EMAIL`, `ADMIN_INICIAL_SENHA`
- `SMTP_HOST`, `SMTP_PORTA`, `SMTP_USUARIO`, `SMTP_SENHA`, `SMTP_REMETENTE` (sem `SMTP_HOST` a API não envia e-mail)

Site público no Vercel (projeto `artevidros`; todas opcionais, item ausente ou inválido simplesmente não aparece):

- `SITE_WHATSAPP`, `SITE_TELEFONE`, `SITE_EMAIL`, `SITE_ENDERECO`, `SITE_INSTAGRAM`, `SITE_FACEBOOK`, `SITE_URL`

Publicação (segredos do GitHub, ambiente `producao`): `VPS_HOST`, `VPS_CHAVE_PUBLICACAO`, `VPS_KNOWN_HOSTS` no `vidro-api`; `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` no `vidro-app`.

## 3. Chave dos dados: geração e guarda em dois lugares

A chave cifra os dados pessoais. **Perdê-la torna esses dados ilegíveis para sempre**, e não há backup.

1. O `gravar-env.sh` gera a chave na primeira execução, com fonte aleatória (48 bytes em base64), e a mantém nas regravações seguintes. Ninguém digita nem inventa a chave.
2. Antes de subir a API, copiar a chave do `.env` para **dois lugares independentes**: um gerenciador de senhas e uma cópia impressa em local físico seguro, cada um sob a responsabilidade de uma pessoa diferente.
3. Nunca colocar a chave em git, chat, e-mail, imagem ou log.
4. Depois da primeira subida, anotar o `idChave` mostrado em `GET /api/privacidade/situacao` junto à guarda (identifica a chave sem revelá-la).

## 4. Ordem de implantação

O detalhe de cada comando está na seção Produção do `README.md` do `vidro-infra`. Ordem:

1. **Preparação**: promover a `dev` para a `main` de cada repositório (só os donos mesclam na `main`).
2. **Servidor**: enviar a `main` do `vidro-infra` para a VPS e rodar `instalar.sh`.
3. **Ambiente**: rodar `gravar-env.sh` (gera senhas, JWT e a chave; pede a senha provisória do administrador e o e-mail). Fazer agora a guarda da chave (passo 3).
4. **Proxy**: rodar `vps/caddy.sh` para registrar o domínio da API no Caddy comum.
5. **Banco**: subir só o `vidro-banco` do compose `vidro-prod`.
6. **API**: a primeira publicação do fluxo do `vidro-api` baixa a imagem e sobe a API. O Flyway aplica as 55 migrações em banco vazio, o canário da chave é gravado e o administrador padrão é criado. Se o pacote do `ghcr.io` nascer privado, torná-lo público e repetir o job de publicação.
7. **App no Vercel**: criar o projeto `artevidros` e configurar as variáveis `SITE_*` **antes** da publicação do app (a página `/` lê as variáveis no servidor e foi gerada na construção; depois de mudá-las, publique de novo). Em seguida, o fluxo do `vidro-app` publica a partir da `main`. O arquivo `vercel.producao.json` repassa `/api/*` para a API na mesma origem, necessária ao cookie `SameSite=Strict`.
8. **Verificação externa**: abrir o endereço do app, a página `/`, e entrar com o administrador padrão (passo 5). `GET /api/privacidade/situacao` deve mostrar fase `CONTRAIDO`, nenhum valor pendente e o `idChave` anotado.

## 5. Primeiro login e desativação do administrador padrão

1. Entrar com `admin@artevidros.com` e a senha provisória. O sistema obriga a trocar a senha (mínimo de 8 caracteres) antes de qualquer outra tela.
2. Na tela de usuários, cada dono cria o seu próprio login, com senha provisória que a própria pessoa troca no primeiro acesso.
3. Entrar com o login novo e **desativar `admin@artevidros.com`**, porque o e-mail é previsível. Confirmar que a conta ficou inativa e que o novo login continua entrando.
4. Rodar `gravar-env.sh --remover-contas-iniciais` na VPS para retirar `ADMIN_INICIAL_SENHA` do `.env`, e reiniciar a API na próxima publicação.

## 6. Cadastro inicial feito pelos donos

O sistema não traz nada disso pronto. Os donos cadastram, nesta ordem:

1. **Vidraçaria** (tela Vidraçaria): nome, CNPJ, endereço, CEP, telefone e e-mail. Aparece nas propostas, contratos e recibos.
2. **Usuários**: os logins de cada dono e funcionário (passo 5).
3. **Materiais e preços**: vidros, ferragens, perfis e demais itens, com unidade e preço. Sem material não há orçamento.
4. **Linhas de alumínio** (descontos e trespasse) e, se usarem, **tipologias próprias** além das 12 da biblioteca.
5. **Fornecedores**, quando for usar lista de compras.
6. **Modelo de contrato**: conferir o texto padrão e ajustar ao jurídico dos donos.
7. **Configuração do MEI** (tela de faturamento): conferir o limite do ano e a data de abertura, se o MEI começou no meio do ano.

Só depois cadastrar clientes e começar a orçar.

## 7. Contatos do site (`SITE_*`)

Configurar no Vercel, em Settings, Environment Variables, ambiente Production: `SITE_WHATSAPP` e `SITE_TELEFONE` (10 ou 11 dígitos com DDD), `SITE_EMAIL`, `SITE_ENDERECO` (até 200 caracteres), `SITE_INSTAGRAM` e `SITE_FACEBOOK` (URL `https://`), `SITE_URL` (endereço público, usado ao compartilhar). Depois de mudar qualquer uma, publicar o app de novo. Os valores reais ficam só no Vercel, nunca no git.

## 8. Sem cópia de segurança

Decisão dos donos, registrada: não há backup do banco, dos PDFs (volume `vidro_prod_arquivos`) nem da chave além da guarda do passo 3. Consequências práticas:

- Uma falha de disco ou a remoção do volume apaga os dados. Nunca rodar `down -v` na produção.
- A volta automática de uma publicação troca só a imagem; uma migração já aplicada continua aplicada.
- Os donos podem exportar os dados de um titular pela tela de privacidade quando precisarem de uma cópia pontual, mas isso não substitui um backup.

## 9. Pedidos de titulares (LGPD)

A tela de privacidade registra pedidos de acesso, correção e eliminação, com prazo de 15 dias. Cliente com orçamento aprovado é anonimizado (e não apagado) e fica retido até a data mostrada, por obrigação fiscal.

## 10. Ensaio da chave

Sem backup, a chave é o ponto único de falha. Ensaiar:

1. **No dia da entrada**, logo depois do passo 3: rodar `sudo /opt/artevidros/bin/lgpd.sh guarda`, digitar a chave tirada de **cada** guarda (gerenciador e cópia impressa) e conferir a mensagem "Guarda conferida". Registrar a data.
2. **A cada 3 meses e a cada troca de chave**: repetir o `guarda`. O quickstart da especificação 032 também descreve o ensaio em ambiente de teste, com dados sintéticos: subir a API com a chave de cada guarda e conferir que o `idChave` é o da produção e que o canário abre.
3. **Troca de chave** (quando houver motivo): chave antiga em `ARTE_VIDROS_CHAVE_DADOS_ANTERIOR`, nova em `ARTE_VIDROS_CHAVE_DADOS`, reiniciar a API, rodar `lgpd.sh regravar` e `lgpd.sh verificar`, conferir em `situacao` que `valoresPorChave` só tem o `idChave` novo, retirar a anterior e reiniciar. Guardar a nova chave nos dois lugares **antes** de começar.

Se a API se recusar a subir com a mensagem "A chave de proteção dos dados não confere", a chave do `.env` não é a que gravou o canário: **não** apagar o banco; recuperar a chave certa em uma das guardas.
