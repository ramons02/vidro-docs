# Análise: HU-02 Trocar a senha no primeiro acesso

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/troca-senha.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os identificadores FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`, mais leitura cruzada de nomes de campos, rotas e mensagens.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: os 12 FR, 7 CA e 5 SC aparecem em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | O risco do plano citava T015 (rota) como responsável por gravar a validade da provisória; o responsável é T016 (script de carga) | Média | Plano corrigido para T016 |
| 1.3 | O texto da D5 sobre "número" (`\p{Nd}`) era contraditório com a regra "dígitos de 0 a 9" | Baixa | D5 reescrita: número é só 0 a 9 |
| 1.4 | O contrato lista a mensagem 400 "Corrija os campos indicados." e a spec fala só em "mensagem do campo"; faltava o vínculo | Baixa | FR-012 já cobre `erros` por campo; mensagem geral mantida só no contrato |
| 1.5 | CA-5 (provisória recusada) era coberto por T006, mas SC-002 pedia também 100% de 400 nas regras violadas; só estava em T005 sem o SC | Baixa | SC-002 citado em T005 e T006 |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa e cada tarefa tem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A troca precisa de conexão; a constituição prevê isso para o acesso, mas a senha digitada não pode ir para uma fila local | II e V | Decisão D6; FR-011 e T031 proíbem fila e cache de `/api/auth/trocar-senha` |
| 2.2 | O token restrito com `ROLE_ADMIN` deixaria passar o `@PreAuthorize("hasRole('ADMIN')")` de todos os controladores | V | Decisão D1: só `ROLE_TROCA_SENHA`; teste T007 e SC-005 |
| 2.3 | A HU-01 (`research.md` D4) define a claim `escopo`, mas não a autoridade; esta spec assume `ROLE_TROCA_SENHA` | Coerência com HU vizinha | Registrado como suposição abaixo; T012 e T017 ajustam e fazem regressão da HU-01 |
| 2.4 | O vencimento da provisória altera o login da HU-01 e o texto de desativado já tem regra de não revelar contas | V | Vencimento só mostrado com senha correta (D3, T008) |
| 2.5 | Respostas com senha ou token poderiam ser guardadas em cache do navegador ou do service worker | V | `Cache-Control: no-store` (FR-010, T010) e service worker sem cache (T031) |
| 2.6 | A senha provisória digitada no login precisa estar no app para a regra "diferente da provisória" | V | O app compara só na memória e descarta ao concluir (T029); a API compara pelo hash (D2) |
| 2.7 | Princípio IV: sem cálculo, mas regras de composição e prazo | IV | Testes antes da implementação (T003, T008) |
| 2.8 | Emoji e assinaturas automáticas | III e Fluxo | Verificado por varredura: nenhuma ocorrência |
| 2.9 | Convenções: `@PreAuthorize` na classe de todo controlador; a rota nova fica no `AuthController` com autorização por método (como `sair` e `eu`) | Arquitetura | `AuthController` continua em `PUBLICOS` do `ControllersProtegidosTest`; T017 confere |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: `trocar-senha`, `TrocarSenhaRequest`, `senha_provisoria_expira_em`, `V2_1__senha_provisoria_validade.sql`, `ROLE_TROCA_SENHA`, `SenhaPolitica`, valores 8, 128 e 7 dias.
- Migração `V2_1` não tem chave estrangeira; só altera `usuarios` (V1, HU-01).
- Ordem das tarefas revista: migração, testes, implementação da API, testes do app, implementação do app, acabamento.
- Dependências com HUs vizinhas: HU-04 grava e renova a validade (criação e redefinição); HU-03 reutiliza `SenhaPolitica` e `RegrasSenha.tsx`.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **Validade da senha provisória** (item "A confirmar" da HU): 7 dias, coluna `senha_provisoria_expira_em`; vencida, o login recusa com mensagem própria e só com a senha correta (FR-008).
2. **Sessões após a troca**: a troca revoga todas as demais sessões e devolve sessão completa (FR-004 e FR-005).
3. **Limite máximo de senha**: 128 caracteres, para evitar abuso do hash (FR-002).
4. **Cancelar e sair**: apenas encerra a sessão; a provisória continua valendo até vencer (FR-006).
5. **Uso offline**: a troca exige conexão e nada é enfileirado (FR-011).

## Suposições sobre HUs vizinhas

- HU-01: a claim `escopo = TROCA_SENHA` resulta na autoridade `ROLE_TROCA_SENHA` e na ausência de `ROLE_ADMIN`; o `AuthController` aceita `sair` com esse token.
- HU-04: ao criar conta e ao redefinir senha, grava `senha_provisoria = true` e `senha_provisoria_expira_em = now() + 7 dias`.
- HU-03: reutiliza `SenhaPolitica` e `RegrasSenha.tsx` (sem a regra de diferença da provisória).

## Lacunas em aberto

Nenhuma.
