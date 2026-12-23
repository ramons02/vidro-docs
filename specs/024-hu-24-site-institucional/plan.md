# Plano de implementação: HU-24 Apresentar a Arte Vidros no site

**Branch**: `024-hu-24-site-institucional` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Site institucional da Arte Vidros na rota `/` do app Next.js: cabeçalho com logo e menu, banner com o slogan, serviços, como atendemos, esquadrias, área da equipe com "Entrar" para o login, e contato configurável. É uma página pública de renderização no servidor, sem API e sem banco; o conteúdo fica em um arquivo único e os contatos vêm de variáveis de ambiente, com valores fictícios de exemplo.

## Contexto técnico

- **Linguagem**: TypeScript estrito (app); sem mudanças na API Java.
- **Dependências**: Next.js (App Router) já usado pelo app; nenhuma biblioteca nova de interface; Playwright com axe para a verificação de acessibilidade.
- **Armazenamento**: nenhum; contatos em variáveis de ambiente.
- **Testes**: Vitest e Testing Library (conteúdo, contatos, componentes); Playwright em 320, 390, 820 e 1280 px (largura, links, acessibilidade, cookies).
- **Plataforma**: Docker Compose; navegadores de celular, tablet e desktop.
- **Tipo**: aplicação web (somente app).
- **Desempenho**: banner em 2,5 s (SC-001).
- **Restrições**: HTTPS; sem cookies e sem rastreadores; sem emoji; sem menção a IA; dados fictícios.
- **Escala**: tráfego baixo; página única.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: texto só da Arte Vidros, sem multiempresa nem planos; teste de termos proibidos. |
| II Celular e tablet, offline | Atende: verificado em 320/390/820/desktop; site público fora do escopo offline (HU-22). |
| III Identidade e pt-BR | Atende: logo oficial, índigo e ciano, slogan, português, sem emoji. |
| IV Cálculos testados | Não se aplica (sem cálculo). |
| V Segurança e privacidade | Atende: sem cookies nem coleta de dados; contatos fora do git; links com `noopener`. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/024-hu-24-site-institucional/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/site.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-app/
├── public/                         (logo.png, logo-completa-branca.png)
├── next.config.mjs                 (cabeçalhos de segurança)
└── src/
    ├── app/(site)/                 (page.tsx, layout.tsx, site.css, not-found.tsx)
    ├── components/site/            (Cabecalho, Banner, Servicos, ComoAtendemos, Esquadrias, Contato, AreaEquipe, Rodape)
    ├── config/                     (conteudo.ts, contatos.ts)
    └── tests/ e e2e/

vidro-infra/
├── .env.exemplo                    (variáveis SITE_* com valores fictícios)
└── docker-compose.yml              (repassa SITE_* ao serviço app) e proxy: `/` público
```

`vidro-api` não muda. **Decisão de estrutura**: dois repositórios tocados, mais a documentação.

## Fases

1. **Base do site**: ativos, configuração de conteúdo e contatos, testes de regra.
2. **Componentes e página**: porte do protótipo, seções, contato condicional.
3. **Qualidade**: responsividade, acessibilidade, metadados, 404, cabeçalhos.
4. **Infra e verificação**: variáveis, proxy, quickstart.

## Riscos

- Textos são rascunho: a revisão dos donos pode alterar `conteudo.ts`; o teste de termos protege a regra de uso próprio.
- Contatos reais ainda não existem: sem eles, o site não mostra contato nem "Pedir orçamento"; resolvido por configuração.
- O botão "Entrar" depende da rota `/sistema` da HU-01 já existir.
