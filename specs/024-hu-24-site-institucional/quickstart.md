# Guia rápido de validação: HU-24 Apresentar a Arte Vidros no site

Serve para conferir a HU depois de implementada.

## Preparar

1. Ter o app rodando: `npm run dev` em `vidro-app` (ou build de produção).
2. Para ver os contatos, definir no ambiente do app as variáveis de exemplo (fictícias) de `vidro-infra/.env.exemplo`: `SITE_WHATSAPP=31900000000`, `SITE_TELEFONE=3133334444`, `SITE_EMAIL=contato@exemplo.com.br`, `SITE_ENDERECO=Rua Exemplo, 123, Bairro Exemplo, Cidade Exemplo`, `SITE_INSTAGRAM=https://www.instagram.com/exemplo`.
3. Para ver o site sem contatos, remover essas variáveis e reiniciar.

## Conferir pela interface (320, 390, 820 px e desktop)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir `/` sem login | Cabeçalho com logo, "Arte Vidros", menu (Serviços, Como atendemos, Esquadrias) e "Entrar" (CA-1) |
| 2 | Ver o banner | Slogan "Tudo em vidros em um só lugar" (CA-2) |
| 3 | Rolar a página | Serviços, Como atendemos, Esquadrias e Área da equipe aparecem (CA-2) |
| 4 | Tocar em cada item do menu | Rola até a seção (CA-1) |
| 5 | Tocar em "Entrar" no topo | Abre o login `/sistema` (CA-3) |
| 6 | Voltar e tocar em "Entrar" na área da equipe | Abre o login (CA-3) |
| 7 | No login, tocar em "Voltar ao site" | Volta a `/` |
| 8 | Em 320, 390, 820 px e desktop, rolar toda a página | Sem rolagem horizontal; conteúdo se reorganiza (CA-4) |
| 9 | Em 320 px, observar o cabeçalho | Duas linhas: marca e Entrar; menu embaixo |
| 10 | Ler todos os textos | Só falam da Arte Vidros (CA-5) |
| 11 | Com contatos configurados, tocar em "Pedir orçamento" | Abre a conversa do WhatsApp com a mensagem pronta |
| 12 | Ver "Fale com a gente" e o rodapé | Telefone, WhatsApp, e-mail, endereço e rede social, cada um com link correto |
| 13 | Sem contatos configurados | Sem seção de contato, sem "Pedir orçamento" e sem link vazio |
| 14 | Colocar um WhatsApp inválido (`abc`) | Item ignorado; o log mostra só `SITE_WHATSAPP` |
| 15 | Abrir `/pagina-que-nao-existe` | 404 em português com "Voltar ao site" |

## Conferir qualidade e privacidade

- DevTools, Application: nenhum cookie definido pelo site (SC-007).
- Verificação de acessibilidade (axe no Playwright): sem violação crítica ou séria (SC-003).
- Medir o LCP no Lighthouse em rede 4G simulada: até 2,5 s (SC-001).
- Rodar `conteudo.test.ts`: nenhum termo proibido (SC-004).

## Testes automatizados

`npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e build antes do pull request.
