# Análise: HU-24 Apresentar a Arte Vidros no site

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/site.md`, `research.md`, `quickstart.md`, `tasks.md` e o protótipo do site, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`; leitura cruzada de rotas, âncoras e variáveis entre contrato, modelo, quickstart e tarefas; comparação com `vidro-docs/prototipo/app/page.tsx` e `site.css`.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 21 FR, 5 CA e 7 SC, todos presentes em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | O CSS do protótipo esconde os links do menu abaixo de 820 px (`.s-head nav a:not(.s-btn){display:none}`), o que quebraria o CA-1 no celular | Alta | Cabeçalho em duas linhas (FR-019) e tarefa T012 removendo essa regra |
| 1.3 | O protótipo tem um terceiro "Entrar (equipe)" no banner, que a HU não pede | Baixa | Removido do banner; "Entrar" fica no topo e na área da equipe (research D2) |
| 1.4 | O cabeçalho fixo de duas linhas cobriria o título das seções ao usar o menu | Média | `scroll-margin-top` em T012 |
| 1.5 | O CSS `.s-cut` do protótipo não é usado pelo site | Baixa | Remoção em T012 |
| 1.6 | A spec citava "CA-8" da HU-01 como se fosse desta HU, criando requisito sem tarefa | Baixa | Referência trocada para HU-01, FR-008; teste de volta em T022 |
| 1.7 | Variáveis `SITE_*` precisam chegar ao contêiner `app` | Média | T028 repassa as variáveis no `docker-compose.yml` |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa; nomes de variáveis, âncoras e rotas iguais em todos os arquivos.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Os textos poderiam sugerir produto para outras empresas | I e III | Teste de termos proibidos (T001, T027) e texto só da Arte Vidros (FR-009) |
| 2.2 | Contatos reais não podem entrar no git | V | Variáveis de ambiente, exemplo fictício em `.env.exemplo` (FR-011, T028, T032) |
| 2.3 | Valor inválido de contato poderia ir para o log | V | Log só do nome da variável (T003) |
| 2.4 | Site poderia definir cookies ou chamar terceiros | V e LGPD | FR-016, T026 e SC-007 |
| 2.5 | Links externos sem `noopener` | V | FR-016 e T006 |
| 2.6 | Larguras 320, 390, 820 e desktop | II | T021, T030 e FR-008 |
| 2.7 | Uso offline do site | II | Site público fora do escopo offline (HU-22), registrado em research D9 |
| 2.8 | Logo e cores oficiais | III | FR-010 e T009, T012 |
| 2.9 | Sem API, banco ou migração: nada a violar nas convenções de Flyway e `ApiResponse` | Arquitetura | Declarado em `data-model.md` e `plan.md` |
| 2.10 | Coerência com a HU-01 (`/sistema` e "Voltar ao site") | Vizinhas | Rota `/sistema` e teste T022; suposição registrada abaixo |
| 2.11 | Emoji e menção a IA | III e Fluxo | Varredura nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Slogan, rótulos do menu, âncoras (`#servicos`, `#como`, `#esquadria`, `#contato`, `#equipe`), variáveis `SITE_*` e mensagens iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas: testes e configuração de conteúdo antes dos componentes; e2e escritos antes e verdes ao final; infra e medição por último.
- Suposição: o app base e a rota `/sistema` serão criados pela HU-01; se a HU-01 usar outra rota de login, só o destino do botão "Entrar" muda (T013 e T017).
- Os contatos reais e a revisão final dos textos pelos donos não bloqueiam a especificação: o site funciona sem eles e os textos mudam em um arquivo.

## Decisões tomadas (recomendação adotada)

1. **Contatos**: configuração por variáveis de ambiente lidas no servidor, todas opcionais; seção de contato e rodapé mostram só o que estiver informado e válido; valores do repositório são fictícios.
2. **"Pedir orçamento"**: botão que abre o WhatsApp com mensagem pronta, exibido somente com WhatsApp válido; sem formulário de contato.
3. **Redes sociais**: Instagram e Facebook opcionais por URL.
4. **Textos de serviços e atendimento**: textos do protótipo adotados como texto inicial, em arquivo único para revisão dos donos, protegidos por teste de termos proibidos.
5. **Menu em telas estreitas**: duas linhas, sem menu recolhível.
6. **Privacidade**: sem cookies, sem analytics e sem terceiros.
7. **Offline**: site fora do escopo offline.

## Lacunas em aberto

Nenhuma.
