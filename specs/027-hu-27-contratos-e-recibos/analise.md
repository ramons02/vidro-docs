# Análise: HU-27 Gerar contratos e recibos

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/documentos.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere se cada identificador aparece em `tasks.md`, mais leitura cruzada de tabelas, campos, rotas e mensagens.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 19 FR, 5 CA e 6 SC, todos presentes em `tasks.md` (sem falta) | Informativo | Nenhuma necessária |
| 1.2 | O contrato da API permite reativar recibo (`toggle-status`), mas FR-007 só falava em cancelar | Média | FR-007 passa a dizer "cancelado e reativado"; T020 já testa a reativação com o limite da soma |
| 1.3 | T030 mencionava o código 409, que não existe nos contratos desta HU | Baixa | T030 ajustada para 404 e 422 |
| 1.4 | A spec não dizia onde o administrador edita o modelo (CA-5), embora T041 criasse o editor | Média | FR-010 passa a citar o botão "Editar modelo" na aba Contrato |
| 1.5 | A interface de consulta de orçamento fica em `contratos/fonte` mas o módulo `recibos` também a usa | Baixa | T006 registra o uso compartilhado |
| 1.6 | Mensagens (orçamento não aprovado, soma de recibos, campo desconhecido) iguais em spec, contrato, quickstart e tarefas | Informativo | Conferido |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa; 47 tarefas.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Entrada e restante calculados separadamente podiam somar 1 centavo a mais ou a menos | IV | Restante por subtração (FR-014) e teste de vários percentuais (T015, SC-002) |
| 2.2 | Editar o modelo poderia alterar contratos antigos se o texto fosse montado na hora | IV e integridade | Texto preenchido gravado no contrato (D2, FR-004) e teste T016 (SC-005) |
| 2.3 | Link público do PDF exporia dados do cliente | V (LGPD) | Sem link público (FR-009); compartilhamento do aparelho ou baixar e abrir `wa.me` (D8) |
| 2.4 | Telefone do cliente gravado nos documentos ampliaria a coleta de dados | V | Telefone só lido na hora para o link; não gravado (FR-018, T022) |
| 2.5 | PDFs guardados no servidor seriam arquivos gerados sem backup, com dado de cliente | V e Backup | PDF gerado sob demanda, sem gravar em disco (FR-008) |
| 2.6 | Dois recibos simultâneos poderiam estourar o valor do orçamento | IV e integridade | Trava `pg_advisory_xact_lock` por orçamento e teste (T018) |
| 2.7 | Texto jurídico inventado seria risco para o negócio | Escopo e V | FR-012: modelo de exemplo com as cláusulas do protótipo, aviso na tela, sem documento, foro ou multa inventados |
| 2.8 | Offline: documentos e envio exigem conexão; a constituição só exige offline para a visita técnica | II | FR-015, T034 e T043 (aviso, sem cache de `/api/contratos` e `/api/recibos`) |
| 2.9 | Migrações referenciam só `usuarios` (HU-01) e `orcamentos` (HU-11), ambas de número menor que 27; `contratos` referencia `modelos_contrato` da própria HU | Arquitetura | Conferido |
| 2.10 | Rotas herdadas do `GenericController` (por exemplo `toggle-status` de recibo) ignoram `@PreAuthorize` | V e arquitetura | `PerfilHerdadoConfig` da HU-01 e T024 |
| 2.11 | Coerência com HU vizinhas: HU-14 (assinatura só da proposta) e HU-19 (financeiro) | Coerência | Sem assinatura eletrônica do contrato (fora do escopo); recibo não lança no financeiro, para não duplicar receita |
| 2.12 | Emoji, travessões e menção a ferramenta de geração | III e Fluxo | Varredura por script nas nove peças: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Documentos coerentes: tabelas, campos, rotas, mensagens, arredondamentos e valores padrão iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas revista: migrações e consulta de orçamento primeiro, testes antes da implementação, app depois da API.
- Suposições sobre HU sem spec no momento da escrita (conferir quando as specs existirem):
  1. HU-13 oferece gerador de PDF com logo e usa o link do WhatsApp (não a API oficial). Se o componente não for reutilizável, T005 o extrai para `core/pdf`.
  2. HU-11 e HU-15 expõem a tabela `orcamentos` (`id`, número, situação `APROVADO`, valor total) e a descrição dos itens para o campo `{{objeto}}`; HU-05 expõe nome e telefone do cliente.
  3. HU-19 não exige lançamento automático a partir do recibo; o parcelamento 50% e 50% é só o padrão inicial do modelo.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Valores do protótipo** (50% de entrada, 15 dias úteis, 12 meses; item "A confirmar" da HU): viram padrões editáveis do modelo e ajustáveis em cada contrato.
2. **Revisão jurídica do modelo** (item "A confirmar" da HU): o sistema entrega um exemplo, avisa na tela e não bloqueia; a revisão por advogado fica com os donos, no editor. Nenhum dado jurídico é inventado.
3. **Contrato guarda o texto preenchido**; um contrato vigente por orçamento, e gerar de novo substitui.
4. **Modelo versionado**: salvar cria nova versão; contratos antigos não mudam.
5. **Recibo**: numeração sequencial, soma limitada ao valor do orçamento, cancelamento por exclusão lógica, sem lançamento automático no financeiro.
6. **PDF**: gerado sob demanda e não guardado; contrato com linhas de assinatura em papel.
7. **WhatsApp**: compartilhamento do aparelho com o PDF ou baixar e abrir o link do WhatsApp; sem link público.
8. **Uso offline**: só online.
9. **Contratante**: nome do cliente mais complemento opcional (documento e endereço) digitado ao gerar.

## Lacunas em aberto

Nenhuma.
