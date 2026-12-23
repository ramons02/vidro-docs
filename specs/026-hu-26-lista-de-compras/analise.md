# Análise: HU-26 Gerar a lista de compras por fornecedor

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/lista-compras.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC da `spec.md` e confere se cada identificador aparece em `tasks.md`, mais leitura cruzada de campos, rotas e mensagens.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 17 FR, 5 CA e 5 SC, todos presentes em `tasks.md` (sem falta) | Informativo | Nenhuma necessária |
| 1.2 | Com "Abater do estoque" desligado, o modelo mostrava `emEstoque` como 0, mas a spec e o contrato não diziam como a tela e o Excel se comportam | Média | FR-007 e o contrato passam a ocultar as colunas Em estoque e A comprar nos dois lugares quando a chave está desligada |
| 1.3 | O contrato lista `avisos` (contagem sem fornecedor e lembrete de reserva), mas o texto exato só estava na pesquisa e no modelo | Baixa | Mantido no modelo de dados e coberto por T011, T023 e T024 |
| 1.4 | Esta HU não tem `Model` nem migração, mas o gabarito de módulos (HU-01) sempre tem; podia parecer omissão | Baixa | `data-model.md` e `research.md` (D1 e D8) declaram a ausência de tabelas; T001 a T004 não criam migração |
| 1.5 | Rota de escolha de orçamento Aprovado pertence à HU-15 | Baixa | Registrada como suposição em "Rotas auxiliares" do contrato e na Rodada 3 |

Depois das conferências: todos os FR, CA e SC têm ao menos uma tarefa; 36 tarefas.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Valores e quantidades em `double` gerariam diferença de centavos nos totais | IV | `BigDecimal`, arredondamentos definidos (FR-003, FR-005) e teste de soma exata (T009) |
| 2.2 | O arquivo é encaminhado a fornecedores e poderia expor o nome do cliente | V (LGPD) | FR-015, D6 e testes T015 (nem .xlsx nem JSON trazem dados pessoais) |
| 2.3 | Guardar o .xlsx no servidor criaria arquivo gerado sem backup e com dado de obra | V e Backup | FR-011: gerado na hora, sem gravar em disco |
| 2.4 | Link direto para o download não envia o token de acesso | V | D6: download por `fetch` com o cabeçalho, em T026 |
| 2.5 | Offline: depende de plano, estoque e preços no servidor; a constituição só exige offline para a visita técnica | II | FR-012, T032: aviso e sem cache de `/api/lista-compras` |
| 2.6 | Controlador de consulta não estende `GenericController`, então não herda rotas, mas ainda precisa de `@PreAuthorize` na classe | V e arquitetura | T020 e T016 (`ControllersProtegidosTest`) |
| 2.7 | Sem migração: nenhuma chave estrangeira para tabela de HU maior; as leituras são de HU 6, 11, 15, 16, 17, 21 e 25, todas menores que 26 | Arquitetura | Conferido |
| 2.8 | Preço de compra usa o preço atual, diferente da regra de congelar preço em orçamento enviado (HU-06) | Coerência com HU vizinhas | Decisão D3 explicitada em FR-010 para não gerar dúvida |
| 2.9 | Emoji, travessões e menção a ferramenta de geração | III e Fluxo | Varredura por script nas nove peças: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Documentos coerentes: rotas, campos, mensagens, arredondamentos e nomes iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas revista: dependência e interfaces primeiro, testes antes da implementação, app depois da API.
- Suposições sobre HU sem spec no momento da escrita (registradas para conferir quando as specs existirem):
  1. HU-17 expõe barras de 6 m por perfil e HU-16 expõe m² por vidro, ambos identificados por `materialId` do cadastro de materiais. Se identificarem por linha de alumínio (preço por metro, HU-07), o adaptador do plano de corte procura o material de perfil correspondente; sem correspondência, a linha sai como "Material não cadastrado" (FR-017).
  2. HU-15 expõe a listagem `GET /api/orcamentos?status=APROVADO`, o número e a situação do orçamento.
  3. HU-11 e HU-12 expõem ferragens e acessórios do orçamento com material e quantidade.
  4. HU-06: `materiais.preco` é o preço unitário por unidade (por barra nos perfis); HU-21: `materiais.fornecedor_id`; HU-25: `estoque_itens.material_id` e `quantidade`.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Abater do estoque** (item "A confirmar" da HU): abater por padrão, com chave para desligar; `a comprar = max(necessário - estoque, 0)`; sem reserva entre orçamentos (a tela avisa).
2. **Preço**: preço atual do cadastro de materiais na hora da geração.
3. **Arredondamentos**: vidro em m² para cima com 2 casas; subtotais meio para cima com 2 casas; barras inteiras.
4. **Persistência**: lista não gravada, Excel gerado na hora, sem arquivo no servidor.
5. **Uso offline**: só online.
6. **Biblioteca de planilha**: `fastexcel`, com possibilidade de troca sem mudar o contrato.
7. **Privacidade do arquivo**: sem nome, telefone ou endereço do cliente; só o número do orçamento.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

Verificar na implementação: HU-16 e HU-17 expõem as quantidades por `material_id` (HU-16 usa `orcamento_itens.material_id`); a HU-17 expõe perfis por nome e cor, então o adaptador da HU-26 deve mapear o perfil ao material do cadastro pela linha de alumínio.
