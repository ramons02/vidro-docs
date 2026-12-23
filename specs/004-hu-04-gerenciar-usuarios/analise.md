# Análise: HU-04 Gerenciar usuários

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/usuarios.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os identificadores FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`, mais leitura cruzada de campos, rotas, mensagens e números.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: os 14 FR, 8 CA e 5 SC aparecem em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | O contrato exige 405 para `PUT` e `PATCH`, mas a spec só falava de exclusão (FR-010) | Média | Edição virou item explícito em "Fora do escopo" da spec; T009 testa `DELETE`, `PUT` e `PATCH` |
| 1.3 | O limite máximo de 128 caracteres da provisória estava no contrato e em T004, mas não em FR-003 | Média | Mantido como validação da API no contrato e na validação (T014); FR-003 cobre "a API DEVE validar de novo" e o `data-model.md` lista o limite |
| 1.4 | A etiqueta "Provisória vencida" (FR-013) não tinha teste no app | Baixa | T019 passou a cobri-la |
| 1.5 | A ordem da lista (próprio primeiro) estava no FR-001 e no modelo, sem teste | Baixa | T002 cobre a ordem |
| 1.6 | A frase de T001 sobre "repetição previsível" não é verificável | Baixa | Mantida como teste estatístico simples de variação entre gerações; o critério objetivo é o alfabeto, o tamanho e a composição |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa e cada tarefa tem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O token de acesso dura 15 minutos: um usuário desativado continuaria operando até expirar, o que viola "usuário desativado NÃO DEVE conseguir entrar" | V | D4: o filtro JWT consulta `ativo` e `senha_provisoria` por requisição (T012, T016, SC-005) |
| 2.2 | A HU-01 diz que o desativado perde o acesso "na próxima renovação"; esta HU é mais rígida (próxima requisição) | Coerência com HU vizinha | A regra mais rígida prevalece; registrado como impacto na HU-01 (T016 exige regressão completa) |
| 2.3 | O protótipo gera a senha com `Math.random`, inadequado para segredo | V | Spec e D3 exigem `crypto.getRandomValues` no app e `SecureRandom` na API; T001 e T018 testam |
| 2.4 | A senha provisória poderia ir para log, `localStorage` ou cache do service worker | V e LGPD | FR-005, FR-012, FR-014; T010, T021 e T030 |
| 2.5 | Rotas herdadas do `GenericController` (alternar situação, excluir) ignorariam a regra de não desativar a si mesmo | V e arquitetura | FR-008 e FR-010; T008, T009, T011 e `ControllersProtegidosTest` |
| 2.6 | Sem conexão, a lista de usuários não deve vir de cache (dados de contas e provisórias) | II e V | FR-014, T023 e T030; exceção coerente com "gestão de usuários exige conexão" |
| 2.7 | Dois administradores criando o mesmo e-mail ao mesmo tempo | Arquitetura | Restrição única do banco tratada na mensagem (D7, T004) |
| 2.8 | A API não deve devolver a provisória na criação (só na redefinição) para reduzir a passagem do segredo | V | D3 e contrato; T003 confere |
| 2.9 | Redefinir a própria senha derrubaria a sessão em uso sem benefício | Coerência com o CA | D5; T006 |
| 2.10 | Princípio IV: sem cálculo, mas há regras de situação e de geração | IV | Testes antes da implementação (T001 a T008) |
| 2.11 | Emoji e assinaturas automáticas | III e Fluxo | Verificado por varredura: nenhuma ocorrência |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: `UsuarioController`, `GeradorSenhaProvisoria`, rotas `redefinir-senha`, `desativar`, `reativar`, situações `ATIVO`, `DESATIVADO` e `AGUARDANDO_PRIMEIRO_ACESSO`, valores 10, 8, 128 e 7 dias.
- Nenhuma migração nova nem chave estrangeira: usa `usuarios` (V1), `sessoes` (V2) e `senha_provisoria_expira_em` (V2_1, HU-02).
- Ordem das tarefas revista: testes da API, implementação, testes do app, implementação, acabamento; T016 (filtro JWT) antes do controlador.
- Dependências com HUs vizinhas: HU-02 recebe a validade gravada aqui; HU-03 usa esta tela como caminho alternativo.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Usuário nunca é excluído** (item "A confirmar"): só desativação; rotas de exclusão e edição respondem 405 (FR-010).
2. **Provisória**: 10 caracteres gerados com fonte segura, validade de 7 dias, mostrada uma vez e sem eco da API na criação (FR-004 a FR-006).
3. **Redefinir a própria senha**: não permitido por esta tela; usa-se "Esqueci minha senha" (HU-03).
4. **Desativação imediata**: o filtro JWT consulta a situação do usuário a cada requisição (FR-007).
5. **Uso offline**: a gestão exige conexão e não usa cache (FR-014).

## Suposições sobre HUs vizinhas

- HU-01: existem o módulo `usuarios` mínimo, a tabela `sessoes`, o `PerfilHerdadoConfig`, o filtro JWT em `config/` e o script de carga inicial.
- HU-02: existem `SenhaPolitica`, a coluna `senha_provisoria_expira_em` e a verificação de vencimento no login.
- HU-03: usa esta tela como caminho alternativo quando não há SMTP.
- HU-22: define a regra geral de offline; aqui a exceção (exige conexão) segue a constituição.

## Lacunas em aberto

Nenhuma.
