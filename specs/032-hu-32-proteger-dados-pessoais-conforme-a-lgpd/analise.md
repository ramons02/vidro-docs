# Análise: HU-32

Três rodadas em 2026-12-24, conferidas contra o código da `dev` de `vidro-api`, `vidro-app` e `vidro-infra`, as migrações V1 a V32_1 e as specs 001 a 031.

## Rodada 1: coerência e cobertura

Método: conferência de cada FR, CA e SC da spec nas tarefas, mais varredura do esquema e do código atrás de dado pessoal.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | 24 FR, 10 CA e 7 SC presentes em `tasks.md` | Informativo | Nenhuma |
| 1.2 | `assinaturas_proposta` é imutável por gatilho (V14_2); a migração dos campos cifrados seria barrada | Alta | `V33_3`, D6, FR-005 e T008 |
| 1.3 | A busca de clientes por `LIKE` em `nome_busca` e `telefone` não funciona sobre dado cifrado | Alta | Busca em memória e índices de igualdade (D4, FR-006) |
| 1.4 | O termo de busca vai na URL (`GET /api/clientes?busca=`), contra o Princípio V | Alta | Busca por POST (D5, FR-006, T015) |
| 1.5 | Faltavam dados pessoais fora de cliente e usuário: IP e aparelho da assinatura, imagem de assinatura, contratos, recibos, agendamentos, textos livres, respostas da sincronização, PDFs e fotos | Alta | Inventário completo (FR-001, FR-004, data-model) |
| 1.6 | `usuarios.email` é chave de login e tem unicidade | Alta | `email_idx` único e `IN` das chaves (D7, T012) |
| 1.7 | `ck_fornecedores_contato` e as CHECK de formato quebram com valor cifrado | Média | Removidas na contração, validação na aplicação, CHECK de contato recriada |

## Rodada 2: constituição, offline, chave e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Depois de trocar a chave, o índice cego (só chave atual) faria o login falhar até a regravação | V | `indices` com chave anterior (D7, FR-010, T022) |
| 2.2 | API poderia subir com chave errada e gravar dados ilegíveis | V | Canário (D8, FR-011, T003) |
| 2.3 | Sem backup, a contração não tem volta | V | Cópia única descartável (D15), janela de 7 dias, retorno por imagem antes da contração |
| 2.4 | O perfil em `localStorage` guarda e-mail; a base local guarda nome, telefone e endereço em claro | V e II | FR-016, FR-017, T038, T039 |
| 2.5 | Sair apagando tudo perderia alterações offline não enviadas | II e V | Aviso de pendências e confirmação (FR-017) |
| 2.6 | Service worker já exclui `/api`; falta descartar caches antigos | V | `VERSAO` `v2` (D11, T043) |
| 2.7 | Logs do PostgreSQL (parâmetros e `DETAIL` de violações) e do Caddy (IP e URI) | V | D13, T050, T051 |
| 2.8 | Migrações: última é `V32_1`; Flyway recusa número menor | Arquitetura | `V33_x` e D14 |
| 2.9 | Eliminação de cliente com contrato, recibo e nota conflita com a guarda legal | LGPD art. 16 | Anonimização com retenção parametrizada (D9, FR-020) |
| 2.10 | Varredura de emoji, travessão e menção a ferramenta | III e Fluxo | Nenhuma ocorrência |

## Rodada 3: consolidação

Campos, colunas, rotas, mensagens, nomes de comando e ordem de implantação iguais em spec, plano, modelo, contrato, guia e tarefas. Testes antes da implementação em cada fase. Os nomes dos comandos (`preencher`, `verificar`, `regravar`) e das fases do controle foram uniformizados. A contração (agora `V34_6`, em `db/migration`) vem na versão final. Cada tarefa tem o repositório indicado.

## Decisões tomadas (recomendação adotada)

1. Expandir, preencher, verificar e contrair, com leitura do claro só como reserva e janela máxima de 7 dias (D2).
2. Cifrar contrato, recibo, agendamento, assinatura (inclusive IP e aparelho), textos livres, respostas da sincronização, PDFs e fotos do 3D, além de cliente, usuário e fornecedor.
3. Nome de fornecedor, materiais, linhas e tipologias em claro; fornecedor pessoa física tem o nome anonimizado na eliminação.
4. Busca parcial por nome em memória; telefone, e-mail e documento por índice cego com igualdade exata.
5. Busca por POST; rota antiga responde 410 por uma versão.
6. Máscara nas listas e no documento do detalhe, com revelação por chamada própria; telefone completo no detalhe.
7. Aparelho: WebCrypto com chave não extraível, limpeza ao sair e após 30 dias, aviso com pendências.
8. Retenção fiscal de 5 anos, como parâmetro, a confirmar com a contadora.
9. Cópia única descartável antes da contração, sem alterar a decisão de não ter backup rotineiro. **Revista em 2026-12-24:** a produção nasce com banco vazio; não há transição (sem lançamento A, `preencher`, `verificar`, observação de 7 dias nem cópia única). Os repositórios só gravam e leem as colunas cifradas e a `V34_6` roda pelo Flyway, recusando-se em banco com dado em claro não verificado.
10. Guarda da chave em dois lugares independentes, ensaio a cada 3 meses e a cada troca.
11. Sem portal do titular: o pedido chega por contato e o Administrador o registra, com prazo de 15 dias.

## Lacunas em aberto

Nenhuma bloqueante. A confirmar na prática: prazo de retenção com a contadora (parâmetro) e quem guarda cada cópia da chave (donos).
