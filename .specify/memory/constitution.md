# Arte Vidros Constitution

Sistema interno de gestão da vidraçaria Arte Vidros ("Tudo em vidros em um só lugar"):
orçamentos, esquadrias, plano de corte, obras, clientes e financeiro, usado em celular e
tablet, com site institucional e área da equipe. Esta constituição vale para os quatro
repositórios do projeto: `vidro-api`, `vidro-app`, `vidro-docs` e `vidro-infra`.

## Core Principles

### I. Uso próprio e escopo enxuto
O sistema atende uma única empresa, a Arte Vidros. É PROIBIDO introduzir multiempresa
(tenant), cadastro aberto de empresas, planos, cobrança ou qualquer recurso voltado a vender o
sistema a terceiros. Existe um único perfil de acesso, **Administrador**, usado pelos dois
donos; novos perfis só entram por emenda a esta constituição e especificação própria.
Toda funcionalidade DEVE nascer de uma necessidade real da vidraçaria registrada na
especificação (YAGNI): sem recurso especulativo, sem complexidade de escala.
*Racional:* o volume é de poucos usuários, e complexidade desnecessária custa tempo e erro.

### II. Celular e tablet primeiro
Toda tela DEVE funcionar sem rolagem horizontal em 320 px, 390 px (celular), 820 px (tablet) e
em desktop. Celular usa navegação inferior; tablet, menu lateral e duas colunas. Alvos de toque
DEVEM ser confortáveis para uso em obra, com campos numéricos e teclado adequados às medidas.
Uma tela só é considerada pronta depois de verificada nessas larguras. O app DEVE funcionar **offline** (PWA com
cache e fila de sincronização): a visita técnica (calculadora, consulta de clientes e criação
de rascunho de orçamento) DEVE continuar utilizável sem conexão, e o que foi feito sem rede
DEVE sincronizar automaticamente quando a conexão voltar, sem perda de dados. Login, gestão de
usuários e envio de proposta exigem conexão. O escopo detalhado e a resolução de conflitos de
sincronização são definidos na especificação de cada funcionalidade.
*Racional:* a medição acontece na casa do cliente e na obra, onde o sinal pode falhar.

### III. Identidade Arte Vidros e idioma pt-BR
O nome oficial é **Arte Vidros** (singular) e o slogan é "Tudo em vidros em um só lugar". Toda
interface, mensagem, documento gerado (proposta, contrato, recibo) e documentação DEVE estar em
português do Brasil: moeda em R$ com vírgula decimal, medidas em cm, áreas em m², datas
dd/mm/aaaa. A identidade visual DEVE usar a logo oficial e as cores índigo `#100072` e ciano de
vidro `#27B4D8`. Textos NÃO DEVEM sugerir que o sistema é um produto para outras empresas. É PROIBIDO usar
emoji na interface, nos documentos gerados e na documentação; símbolos tipográficos comuns
(setas, ponto médio, grau, sinal de visto) são permitidos.
*Racional:* consistência de marca e clareza para quem usa e para os clientes.

### IV. Cálculos corretos e testados (NON-NEGOTIABLE)
Área, valor, descontos de folga por linha de alumínio, ângulos (90° ou meia esquadria 45°),
lista de corte e encaixe em barras de 6 m são regra de negócio crítica. Essas regras DEVEM ser
escritas primeiro como testes automatizados (teste falhando, depois implementação) e DEVEM ser
parametrizadas por linha de perfil e por tipologia, nunca fixas no código. Valores monetários
DEVEM usar tipo decimal exato (`BigDecimal` na API; nunca `double` ou `float`) com
arredondamento definido na especificação. Mudar fórmula ou parâmetro exige atualizar os testes na mesma entrega.
*Racional:* um erro de medida vira vidro ou perfil cortado errado e prejuízo direto.

### V. Segurança e privacidade
O acesso é por e-mail e senha. Não existe cadastro aberto: somente um Administrador cria contas,
com senha provisória que o usuário DEVE trocar no primeiro acesso (mínimo de 8 caracteres, com
ao menos 1 letra e 1 número, diferente da provisória). Senhas DEVEM ser guardadas apenas com
hash forte (argon2 ou bcrypt) e NUNCA registradas em log ou exibidas depois da criação. Usuário
desativado NÃO DEVE conseguir entrar, e um Administrador NÃO PODE desativar a si mesmo. O
tráfego DEVE usar HTTPS. Dados pessoais de clientes (nome, telefone, endereço) são tratados
conforme a LGPD (Lei 13.709/2018): coletar só o necessário e não registrá-los em log. Segredos
(`.env`, chaves, senhas) e dados reais de clientes NUNCA entram no git, inclusive em repositórios
públicos.

Proteção por criptografia (LGPD). Dados pessoais (CPF, CNPJ, telefone, e-mail, endereço e demais
dados de identificação do cliente) DEVEM ser criptografados no banco de dados, em nível de campo,
com algoritmo autenticado (AES-256-GCM ou equivalente), de modo que um vazamento do banco ou de
uma cópia dele não exponha o conteúdo. A chave DEVE vir do ambiente, NUNCA do git, e DEVE poder
ser trocada sem perda de dados. Busca e unicidade sobre campo criptografado DEVEM usar um índice
cego (HMAC com chave própria), nunca o valor em claro. O sistema DEVE proteger os dados também
fora do banco: tráfego só por HTTPS, nenhum dado pessoal em log, em URL, em mensagem de erro, em
cache do service worker nem em arquivo exportado sem necessidade, e dados guardados no aparelho
(modo offline) DEVEM ser apagados ao sair e protegidos contra leitura por outros usuários do
aparelho. Respostas e telas DEVEM mostrar o mínimo (por exemplo, CPF mascarado quando o dado
completo não for necessário). O titular pode pedir acesso, correção e eliminação de seus dados, e
o sistema DEVE permitir atendê-los. Cada especificação que trate dado pessoal DEVE declarar como
atende este princípio.
*Racional:* o sistema guarda dados de clientes e valores do negócio, e a LGPD responsabiliza o
controlador por vazamento e por tratamento além do necessário.

### VI. Especificação antes do código
Cada funcionalidade segue o rito do Spec Kit: especificar, esclarecer, planejar, gerar tarefas
e só então implementar. As especificações (`specs/`), o esboço (`ESBOCO.md`) e as decisões do
projeto vivem no repositório `vidro-docs`, que é a fonte da verdade. Mudança de escopo DEVE
atualizar a documentação na mesma entrega. Decisão de negócio sem resposta nos documentos DEVE
ser perguntada aos donos, com recomendação, em vez de assumida.
*Racional:* com quatro repositórios, a documentação central evita divergência entre eles.

## Tecnologia e Restrições

- **vidro-app**: Next.js (App Router) com TypeScript em modo estrito; aplicação responsiva e
  instalável (PWA). O protótipo atual fica em `vidro-docs/prototipo` até virar o app.
- **vidro-api**: Java 25 com Spring Boot, API REST com autenticação por JWT e PostgreSQL,
  empresa única. Nenhuma outra linguagem ou banco de dados DEVE ser usado no back-end sem
  emenda a esta constituição.
- **vidro-infra**: produção com o app publicado no Vercel e a API e o banco em Docker Compose na
  VPS Contabo, atrás do proxy HTTPS comum da VPS. O app repassa `/api` para a API, mantendo a
  mesma origem. Variáveis em `.env` por ambiente, fora do git.
- **Backup**: decisão dos donos de NÃO manter rotina de backup. A perda do banco ou dos
  arquivos gerados é risco aceito por eles. Nenhuma funcionalidade DEVE depender de dados
  recuperáveis por backup, e a documentação não DEVE prometer recuperação de dados.
- Integrações previstas: link/API de WhatsApp. Não estão no escopo: emissão de nota fiscal e
  anúncio para clientes finais.
- Dimensionamento: poucos usuários simultâneos; NÃO complicar a arquitetura por escala.

## Fluxo de Desenvolvimento e Qualidade

- Branches: `main` é produção e `dev` é integração. É PROIBIDO commit direto em `main` ou
  `dev`: todo trabalho acontece em branch própria e entra por pull request.
- O pull request para a `dev` é aberto e mesclado pelo desenvolvedor da mudança. O pull
  request da `dev` para a `main` (produção) é aberto e mesclado somente pelo dono Ramon.
- É PROIBIDA qualquer assinatura ou menção a ferramentas de IA em commits, pull requests e
  arquivos versionados (por exemplo, `Co-Authored-By` de IA ou textos "gerado por").
- É PROIBIDO usar emoji em commits, pull requests, código, comentários e arquivos versionados.
- Mensagens de commit em português, objetivas, no imperativo ou descrevendo a mudança.
- Antes de abrir o pull request: `tsc --noEmit` e o build do projeto DEVEM passar, os testes
  das regras de cálculo (Princípio IV) DEVEM passar e as telas alteradas DEVEM ser verificadas
  em 320 px, 390 px e 820 px (Princípio II).
- Um pull request que viola um princípio DEVE justificar a exceção na descrição e ser aprovado
  por um dos donos; sem justificativa aprovada, não é mesclado.

## Governance

Esta constituição prevalece sobre qualquer outra prática do projeto. Emendas DEVEM ser
propostas por pull request que altere este arquivo, descreva o motivo, o impacto nos
repositórios e, se houver, o plano de migração, e DEVEM ser aprovadas por um dos donos. A
versão segue versionamento semântico: MAJOR para remoção ou redefinição incompatível de
princípios; MINOR para novo princípio ou seção, ou ampliação relevante; PATCH para
esclarecimentos e correções de redação. Toda revisão de pull request DEVE verificar a
conformidade com estes princípios, e complexidade extra DEVE ser justificada na especificação.
O guia de uso diário é o `ESBOCO.md` em `vidro-docs`.

**Version**: 1.5.0 | **Ratified**: 2026-12-23 | **Last Amended**: 2026-12-24
