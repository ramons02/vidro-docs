# Pesquisa e decisões: HU-24 Apresentar a Arte Vidros no site

## D1. Estrutura do site
- **Decisão**: página única na rota `/` do app Next.js (App Router), com seções ancoradas (`#servicos`, `#como`, `#esquadria`, `#contato`, `#equipe`), renderizada no servidor, sem chamada à API.
- **Por quê**: o `ESBOCO.md` define o site em `/` e o sistema em `/sistema`; página única atende a HU e é a mais simples (YAGNI). Blog, galeria e formulário estão fora do escopo.

## D2. Porte do protótipo
- **Decisão**: portar `vidro-docs/prototipo/app/page.tsx` e `app/site.css` para `vidro-app/src/app/(site)/`, separando em componentes (Cabecalho, Banner, Servicos, ComoAtendemos, Esquadrias, Contato, AreaEquipe, Rodape) e extraindo os textos para `src/config/conteudo.ts`.
- **Por quê**: o protótipo já traz o visual aprovado; separar texto de componente permite revisão dos donos sem mexer em código (FR-013).
- **Ajustes ao protótipo**: o botão "Entrar (equipe)" do banner sai (a HU pede "Entrar" no topo e na área da equipe); entra "Pedir orçamento" condicional; cabeçalho passa a ter duas linhas em telas estreitas.

## D3. Contatos como configuração
- **Decisão**: variáveis de ambiente lidas no servidor (`SITE_WHATSAPP`, `SITE_TELEFONE`, `SITE_EMAIL`, `SITE_ENDERECO`, `SITE_INSTAGRAM`, `SITE_FACEBOOK`), todas opcionais, validadas em `src/config/contatos.ts`; a página é dinâmica (`dynamic = "force-dynamic"`) para refletir o `.env` sem refazer a imagem.
- **Por quê**: os dados reais não existem hoje e não podem entrar no git (constituição V); variáveis de ambiente seguem o padrão do projeto (`.env` por ambiente, fora do git). Banco ou tela administrativa seriam especulativos.
- **Exemplo fictício** em `vidro-infra/.env.exemplo`: `SITE_WHATSAPP=31900000000`, `SITE_TELEFONE=3133334444`, `SITE_EMAIL=contato@exemplo.com.br`, `SITE_ENDERECO=Rua Exemplo, 123, Bairro Exemplo, Cidade Exemplo`, `SITE_INSTAGRAM=https://www.instagram.com/exemplo`, `SITE_FACEBOOK=https://www.facebook.com/exemplo`.

## D4. Botão "Pedir orçamento"
- **Decisão**: link `https://wa.me/55<dígitos>?text=<mensagem codificada>` com a mensagem "Olá, gostaria de pedir um orçamento.", exibido só com WhatsApp válido (10 ou 11 dígitos com DDD).
- **Por quê**: a constituição prevê integração por link de WhatsApp; sem formulário não há dado pessoal coletado pelo site (LGPD).

## D5. Textos
- **Decisão**: adotar os textos do protótipo como texto inicial, em `conteudo.ts`. O teste `conteudo.test.ts` reprova termos que sugiram produto para outras empresas (lista: "multiempresa", "para outras empresas", "para a sua empresa", "sua vidraçaria", "sistema de gestão", "software", "SaaS", "planos", "teste grátis", "cadastre sua empresa").
- **Por quê**: a HU marca os textos como rascunho para revisão; a revisão altera um único arquivo e o teste continua protegendo a regra (CA-5).

## D6. Responsividade
- **Decisão**: pontos de quebra em 820 px e 480 px (como o protótipo) mais regra específica do cabeçalho; grades com `auto-fit`; `overflow-wrap: anywhere` em textos de contato; teste e2e compara `scrollWidth` e `innerWidth` em 320, 390, 820 e 1280 px.

## D7. Acessibilidade e desempenho
- **Decisão**: `next/image` para a logo e a imagem da seção de esquadrias; fontes do sistema; sem biblioteca de interface; teste axe no Playwright; `prefers-reduced-motion` desliga rolagem suave.

## D8. Privacidade e segurança
- **Decisão**: sem cookies, sem analytics, sem terceiros; cabeçalhos `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Frame-Options: DENY` em `next.config.mjs`; links externos com `rel="noopener noreferrer"`; HTTPS pelo proxy (HU-01).
- **Por quê**: constituição V e III; site simples dispensa política de cookies.

## D9. Offline
- **Decisão**: o site não é requisito offline; o service worker (HU-22) pode servir a raiz do cache do shell, mas nenhuma tarefa depende disso.
