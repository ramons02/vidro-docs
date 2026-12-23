# Análise: HU-28 Mostrar o projeto em 3D por QR Code

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/projeto-3d.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere se cada identificador aparece em `tasks.md`, mais leitura cruzada de tabela, rotas, mensagens, cabeçalhos e estados do link.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 19 FR, 4 CA e 7 SC, todos presentes em `tasks.md` (sem falta) | Informativo | Nenhuma necessária |
| 1.2 | Falha de lógica: a rota de QR Code "obtém ou cria" o link. Depois de o administrador desativar o link, abrir a proposta criaria outro sozinho, desfazendo a desativação | Alta | Regra nova: só cria quando o orçamento nunca teve link; com link desativado responde 422 "O link 3D está desativado. Gere um novo link."; novo `GET /api/projeto-3d/orcamento/{id}` consulta o estado sem efeito colateral. Ajustados spec (FR-002, FR-011, cenário 5), contrato, modelo de dados, quickstart e tarefas T008, T015, T016 e T035 |
| 1.3 | O PDF da proposta com link desativado: a spec dizia que o QR Code some dos próximos PDFs, mas o teste do PDF só cobria a falha na geração | Média | T016 passa a cobrir o link desativado (PDF sem QR Code) |
| 1.4 | O contrato público devolve `empresa`, mas a spec não dizia que o nome e a logo aparecem na página | Baixa | FR-009 já exige o nome e a logo; o DTO é referência de T034 |
| 1.5 | O nome das ações ("Desativar link 3D", "Gerar novo link") igual em spec, contrato (`/desativar`, `/renovar`), quickstart e tarefas | Informativo | Conferido |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa; 42 tarefas.

## Rodada 2: constituição, offline, segurança e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A rota pública é exceção ao `@PreAuthorize("hasRole('ADMIN')")` de classe e ao `ControllersProtegidosTest` | V e arquitetura | Exceção única, mínima (`GET /api/publico/projeto-3d/*`), com teste de rotas públicas (T019), `PUBLICOS` atualizado (T018) e justificativa no pull request (T042), como o `AuthController` da HU-01 |
| 2.2 | Token em URL pode vazar por log de acesso do proxy ou da API | V | FR-016, T017 (log da API) e T039 (proxy sem registro do caminho) |
| 2.3 | Resposta pública poderia expor dado do cliente ou valores | V (LGPD) | FR-005, D4, DTO fechado e teste de conteúdo (T011, SC-003) |
| 2.4 | Erros diferentes para token inexistente e desativado revelariam quais links existiram | V | 404 único com corpo igual (FR-010, T012) |
| 2.5 | Página poderia ser guardada em cache do navegador ou do service worker, ou indexada por buscadores | V | FR-013, T013 e T037; meta `noindex` em T034 |
| 2.6 | Referência (cabeçalho `Referer`) poderia vazar o link para sites externos | V | `Referrer-Policy: no-referrer` e sem scripts de terceiros (FR-013) |
| 2.7 | Offline: a HU diz que a visualização exige conexão; a constituição só exige offline para a visita técnica | II | FR-014, mensagens nos dois lados (T029, T034) e sem cache (T037) |
| 2.8 | Princípio IV: a geometria do modelo é cálculo visível ao cliente | IV | Função pura `montarModelo` com testes antes da implementação (T027, SC-007); espessuras ilustrativas declaradas (FR-008) |
| 2.9 | Migração `V28_1` referencia só `orcamentos` (HU-11) e `usuarios` (HU-01), de número menor que 28; itens do orçamento lidos por interface de consulta | Arquitetura | Conferido |
| 2.10 | Dependência `three` aumenta o pacote do app | I (YAGNI) e II | Importação dinâmica só na rota `/3d` (D5, T033); sem outras bibliotecas 3D |
| 2.11 | Coerência com HU vizinhas: a proposta (HU-13) ganha o QR Code, e o bloco fictício do protótipo é substituído | Coerência | T026 (PDF) e T036 (tela) |
| 2.12 | Emoji, travessões e menção a ferramenta de geração | III e Fluxo | Varredura por script nas nove peças: nenhuma ocorrência |

Conformidade: uma exceção declarada (rota pública); sem outra violação de princípio. A tabela de complexidade do plano não se aplica porque a exceção está justificada na verificação da constituição.

## Rodada 3: consolidação

- Documentos coerentes: tabela, estados do link, rotas, mensagens, cabeçalhos, geometria e nomes iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas revista: migração, dependências e consulta de itens primeiro; testes antes da implementação; app depois da API; infra e medições por último.
- Suposições sobre HU sem spec no momento da escrita (conferir quando as specs existirem):
  1. HU-12 expõe, por item, tipo, tipologia com número de folhas (HU-08 e HU-09), cor do perfil, tipo de vidro, largura, altura e quantidade; HU-11 expõe itens de vidro.
  2. HU-13 expõe `PropostaPdfService` e o componente de proposta (`Proposta.tsx`) como pontos de integração do QR Code; se os nomes forem outros, ajustar T026 e T036.
  3. O endereço público do app é definido na especificação da infraestrutura e chega por `APP_URL_PUBLICA`.
- Riscos registrados (ver `plan.md`): link vazado, token em log, ausência de limite de requisições, ilustração tomada como projeto técnico, aparelhos sem WebGL, link no PDF sem expiração automática.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Formato da visualização** (item "A confirmar" da HU): página pública que monta um modelo 3D no aparelho do cliente a partir das medidas do orçamento, somente leitura; sem arquivo 3D, sem imagem do ambiente.
2. **Quem a gera**: o app, no navegador do cliente, com `three`; o servidor só gera o token e a imagem do QR Code.
3. **Acesso**: link com token aleatório de 256 bits, sem login, um vigente por orçamento, sem expiração automática, desativável e renovável pelo administrador.
4. **Dados expostos**: só tipo, tipologia, folhas, cor do perfil, vidro, medidas e quantidade; nenhum dado pessoal, valor ou número do orçamento.
5. **QR Code**: PNG gerado pelo servidor (ZXing), igual na tela e no PDF; falha na geração não bloqueia o PDF.
6. **Desativar**: não é desfeito automaticamente; novo link só por "Gerar novo link".
7. **Uso offline**: a visualização e o QR Code exigem conexão.
8. **Proxy**: não registra o caminho das rotas com token.

## Lacunas em aberto

Nenhuma.
