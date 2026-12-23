# Análise: HU-21 Cadastrar fornecedores

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/fornecedores.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`; leitura cruzada de rotas, tabelas e campos entre contrato, modelo e tarefas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 15 FR, 4 CA e 5 SC, todos presentes em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | FR-014 (link `wa.me`) só tinha tarefa de implementação, sem teste prévio | Média | FR-014 incluído no teste T022 |
| 1.3 | O campo `emUso` do DTO poderia gerar uma consulta por linha na lista (SC-005) | Média | T018 passa a exigir subconsulta na listagem |
| 1.4 | Reativar fornecedor com nome já usado por outro ativo violaria o índice único | Média | Mensagem 422 no contrato, teste em T011 |
| 1.5 | Rotas `inativar` e `reativar` do contrato precisavam de teste explícito | Baixa | Cobertas por T011 |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa; todas as rotas do contrato têm teste.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A FK de `materiais` para `fornecedores` ficaria numa migração da HU-06 (número menor), violando a regra de ordem | Arquitetura | FK criada em `V21_2`, na HU maior |
| 2.2 | Cadastro de fornecedor fora do escopo offline da HU-22 | II | Exige conexão, com aviso e dados mantidos (T026) |
| 2.3 | Rotas herdadas do `GenericController` ignoram `@PreAuthorize` | V e arquitetura | Cobertas pelo `PerfilHerdadoConfig` (HU-01) e por T013 |
| 2.4 | Telefone é dado pessoal indireto | V (LGPD) | Dígitos apenas, sem log, teste T012 |
| 2.5 | A spec da HU-16 (já escrita) deixa `envios_tempera.fornecedor_id` sem FK e pede que a HU-21 a adicione | Coerência com vizinhas | `fk_envios_tempera_fornecedor` em `V21_2`; envios contam como uso; HU-26 fica como ponto de extensão |
| 2.6 | Alguma categoria da HU-06 ("perfil") difere de "Alumínio" | Coerência | Mapeamento documentado em `research.md` D1 |
| 2.7 | Emoji e menção a IA | III e Fluxo | Varredura nesta pasta: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes de tabelas, colunas, rotas, mensagens e limites (120 caracteres, 0 a 365 dias, 10 ou 11 dígitos) iguais em spec, modelo, contrato, pesquisa, quickstart e tarefas.
- Ordem das tarefas: migrações e módulo antes dos testes de integração; testes antes da implementação em API e app.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.
- Conferido contra a spec da HU-16: tabela `envios_tempera`, coluna `fornecedor_id` e uso de `nome` e `whatsapp` do fornecedor batem com este modelo.
- Suposição: a HU-06 expõe `MaterialModel`, `MaterialRequest`, `MaterialDTO` e `MaterialRepository` em `business/materiais` e a tabela `materiais` (migração `V6_1`); se os nomes forem outros, só T021 muda.

## Decisões tomadas (recomendação adotada)

1. **O que fornece**: categorias fixas (Vidro, Alumínio, Ferragem, Acessório), uma ou mais, mais descrição livre opcional.
2. **Contato**: telefone ou WhatsApp, ao menos um; só dígitos, 10 ou 11.
3. **Prazo médio**: inteiro em dias, de 0 a 365.
4. **Vínculo**: um fornecedor por material, opcional.
5. **Remoção**: sem uso, exclusão lógica com confirmação; em uso, recusa e oferta de inativar; reativação permitida.
6. **Em uso**: material ativo vinculado ou envio de têmpera registrado (HU-16); a HU-26 soma seu uso depois, se houver.
7. **Offline**: cadastro de fornecedores exige conexão.

## Lacunas em aberto

Nenhuma.
