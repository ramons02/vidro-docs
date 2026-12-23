# Análise: HU-06 Cadastrar materiais e preços

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/materiais.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os identificadores FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`, mais leitura cruzada com as specs já escritas das HU-11, HU-21, HU-22 e HU-25.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: os 15 FR, 6 CA e 5 SC aparecem em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | A tabela da constituição no plano citava T003 (dependência ArchUnit) como teste das regras de preço; os testes são T004 e T021 | Média | Plano corrigido |
| 1.3 | SC-005 (100% das remoções em uso recusadas) só tinha o teste de API; faltava o lado do app | Baixa | T025 cobre a recusa com a oferta de "Inativar" e T039 confere no quickstart |
| 1.4 | CA-4 (orçamento congelado) depende da HU-11, mas a HU-06 não tinha prova própria | Alta | T012 (ArchUnit: sem dependência de orçamentos) e T013 (alterar preço só grava em `materiais`; orçamento congelado simulado mantém nome e preço) |
| 1.5 | `MaterialDTO.emUso` obriga consultar o verificador por item na listagem | Baixa | Aceito: poucas centenas de itens; o campo só é calculado na listagem; se pesar, passa a ser calculado só no detalhe |
| 1.6 | A migração `V6_1` não pode ter FK para HU maior (orçamentos, estoque, fornecedor) | Informativo | Conferido: sem FK; a HU-21 acrescenta `fornecedor_id` e a HU-11 e a HU-25 as chaves delas |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa e cada tarefa tem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Preço em `double` ou número JSON poderia perder centavos | IV | `NUMERIC(12,2)`, `BigDecimal` e texto decimal com ponto no JSON (D1, FR-004); testes antes da implementação (T004, T008, T021) |
| 2.2 | Arredondar em silêncio um preço com mais de 2 casas contraria "sem arredondamento errado" | IV | Recusar e avisar (FR-004, T004) |
| 2.3 | Confusão entre ponto de milhar e decimal na digitação brasileira (`1.234` e `1,234`) | III | Vírgula é o único decimal; ponto só como milhar antes da vírgula; `12.5` é recusado (D2, T021) |
| 2.4 | O rascunho e o preço: a HU-11 recalcula rascunho ao salvar e congela ao enviar | Coerência com HU vizinha | Spec e D3 alinhadas a HU-11 FR-011; a HU-06 só garante o isolamento |
| 2.5 | O rascunho offline precisa dos preços, mas editar preço offline exigiria resolução de conflito | II | Leitura offline pela base local da HU-22; edição exige conexão (FR-013, D8, T032, T033) |
| 2.6 | A HU-11 lista só "materiais ativos da categoria vidro com unidade m²"; categorias livres permitiriam vidro em outra unidade e quebrariam o cálculo de área | IV | Pareamento categoria e unidade na API e no banco (FR-003, T007, T008) |
| 2.7 | A convenção de exclusão lógica por `ativo` colide com o critério "oferecer inativar em vez de excluir" | Arquitetura | "Inativar" é a exclusão lógica; "Remover" físico só sem uso, com chave estrangeira como segunda proteção (D6, T014) |
| 2.8 | A remoção física não deixa marca para a sincronização incremental da HU-22 | II | Registrado como impacto na HU-22 (lista de ids ativos ou equivalente) |
| 2.9 | Rotas herdadas do `GenericController` ignoram `@PreAuthorize` | V | `PerfilHerdadoConfig` (HU-01) e T016 |
| 2.10 | Nome e preço em log expõem a política comercial | V | FR-014 e T015 |
| 2.11 | Preços fictícios em migração iriam para produção | V | Nenhuma carga em migração; script só de desenvolvimento (D9, T037) |
| 2.12 | Emoji e assinaturas automáticas | III e Fluxo | Verificado por varredura: nenhuma ocorrência |

Conformidade: sem violação de princípio; a única exceção à convenção (remoção física sem uso) está justificada.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: tabela `materiais`, `V6_1__criar_materiais.sql`, `MaterialController`, `VinculoMaterialVerificador`, códigos `VIDRO`, `FERRAGEM`, `PERFIL`, `ACESSORIO` e `M2`, `UN`, `KIT`, `BARRA`, coluna `preco`, mensagens e limites (120 caracteres, 2 casas, R$ 0,01 a R$ 999.999,99).
- Compatível com as specs vizinhas: HU-11 (`materiais` com `categoria`, `unidade`, `preco`, `ativo` e `id BIGINT`; `NUMERIC(12,2)`), HU-21 (`ALTER TABLE materiais ADD COLUMN fornecedor_id`), HU-22 (base com id, nome, categoria, unidade e preço em texto decimal), HU-25 (unidades `un`, `kit`, `barra`, `m²`).
- Ordem das tarefas revista: migração e módulo, testes da API, implementação, testes do app, implementação, offline, acabamento.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Preço**: decimal exato, 2 casas, de R$ 0,01 a R$ 999.999,99, com recusa (sem arredondamento) acima de 2 casas e entrada com vírgula (FR-004).
2. **Congelar o preço** (item "A confirmar"): o rascunho recalcula ao salvar; o orçamento enviado é congelado pela HU-11 e nunca muda; a HU-06 não escreve em orçamentos (FR-006).
3. **Categoria e unidade**: vidro só em m²; as demais categorias em un, kit ou barra (FR-003).
4. **Nome único** sem acento nem caixa, inclusive entre inativos (FR-010).
5. **Remover ou inativar**: inativar sempre; remover só sem uso e de forma definitiva, com 409 e oferta de inativar quando em uso (FR-007 a FR-009).
6. **Uso offline**: leitura pela base local; alteração exige conexão (FR-013).
7. **Dados de exemplo**: só em script de desenvolvimento; nada em migração.

## Suposições e impactos sobre HUs vizinhas

- HU-11: grava cópia do nome e do preço por item, congela no envio, implementa `VinculoMaterialVerificador` e mantém a FK `orcamento_itens.material_id` em `V11_1`.
- HU-25: implementa `VinculoMaterialVerificador` para o estoque e mantém a FK em `V25_1`.
- HU-22: a base local de materiais traz `id`, `nome`, `categoria`, `unidade` e `preco`; a sincronização incremental precisa descartar os removidos fisicamente (lista de ids ativos ou equivalente), tanto para materiais quanto para clientes (HU-05).
- HU-21: a coluna `fornecedor_id` entra por `ALTER TABLE` na migração dela; o formulário do fornecedor no material é dela.
- HU-07: o preço por metro das linhas de alumínio é da linha, não do material.

## Lacunas em aberto

Nenhuma.

## Alinhamento entre HUs (2026-12-23)

A HU-16 acrescenta espessura e temperado em `materiais` (migração `V16_1`); a HU-11 e a HU-25 implementam `VinculoMaterialVerificador`; a HU-22 leva esses campos na base offline.
