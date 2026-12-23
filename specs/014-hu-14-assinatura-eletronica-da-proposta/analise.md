# Análise: HU-14 Coletar a assinatura eletrônica na proposta

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/assinatura.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC definidos na spec e confere a presença de cada identificador em `tasks.md`; leitura cruzada de nomes de tabelas, campos e rotas com a HU-13.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O script apontou FR-012 (orçamento assinado não pode ser Recusado) sem nenhuma tarefa | Alta | T009 passou a testar `existePara(orcamentoId)` e T014 a implementá-lo, para a HU-15 consultar |
| 1.2 | O campo `assinatura` do `PropostaDTO` da HU-13 tinha só um nome; faltava a forma | Média | Contrato desta HU define `assinadoEmTexto`, `assinadoPor` e `codigoVerificacao`; T018 preenche o campo |
| 1.3 | O hash do documento precisava de referência: qual PDF? | Média | D5: SHA-256 da versão mais recente sem assinatura no momento de assinar |
| 1.4 | O PDF assinado é uma segunda versão em `propostas_pdf` (HU-13); sem isso o link público continuaria servindo o PDF sem assinatura | Alta | FR-006, D7 e T008 verificam que o link serve a versão assinada |
| 1.5 | O script confirmou, depois da correção, os 15 FR, 5 CA e 6 SC presentes em `tasks.md` | Informativo | Nenhuma faltando |
| 1.6 | A mensagem para tentativa em Rascunho ou Recusado (409) ainda não tinha texto igual na spec e no contrato | Baixa | Texto único "Envie a proposta para colher a assinatura." |

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A constituição lista conexão obrigatória para login, usuários e envio; assinatura não está na lista | II | Decisão D8: assinar exige conexão (hora do servidor, orçamento já enviado). Registrado como esclarecimento; não viola o texto, pois a lista descreve o mínimo, e a visita técnica (calculadora, clientes, rascunho) continua offline |
| 2.2 | IP e aparelho são dados pessoais | V (LGPD) | Coletados só para a trilha da assinatura, fora de DTO e de log (FR-011, T012) |
| 2.3 | O IP real do cliente fica escondido atrás do proxy | V | T030 e T018: `X-Forwarded-For` do proxy da infra; limitação documentada (é o IP do aparelho do Administrador) |
| 2.4 | Assinatura alterável abriria disputa | V | Gatilho no banco e ausência de rota de alteração (FR-010, T003) |
| 2.5 | Gesto de desenhar rola a página no celular | II | `touch-action: none`, FR-013 e teste e2e T024 |
| 2.6 | Imagem enviada diretamente à API, sem passar pela interface, poderia ser lixo ou enorme | V | Validação de formato, tamanho, dimensão e pixels no servidor (FR-008, T001) |
| 2.7 | FK só para `orcamentos` (HU-11); `propostas_pdf` (HU-13) é lida, não referenciada; nenhuma FK para HU de número maior | Convenção | Conferido |
| 2.8 | Sem backup, perder o PDF assinado | Backup | Regenerado da imagem e dos dados gravados no banco (D7); nada promete recuperação do banco |
| 2.9 | Texto pt-BR, sem emoji (o protótipo usava um sinal de visto na frase) e sem referência a ferramentas externas | III | A frase fica só em texto; varredura Python nesta pasta |

Coerência com HUs vizinhas: HU-13 (versões do PDF, `assinatura` na proposta), HU-15 (aprovar e bloquear recusa), HU-18 (assinatura de entrega é outra HU e outro registro).

## Rodada 3: consolidação

- Mensagens, rotas, tabelas, limites da imagem e formatos de data e código iguais em todos os documentos.
- Ordem das tarefas: validador e gatilho, API, app, infra; nenhuma tarefa sem destino e nenhum requisito sem tarefa.
- Suposições sobre HUs paralelas: `propostas_pdf` e `PropostaPdfGerador` da HU-13 como definidos em `specs/013`; a ação de aprovar da HU-15 em `POST /api/orcamentos/{id}/aprovar`.

## Decisões tomadas (recomendação adotada)

1. **Aprovação**: a assinatura não aprova automaticamente; o Administrador marca Aprovado (HU-15), com atalho na tela; orçamento assinado não pode ser Recusado.
2. **Valor jurídico**: assinatura eletrônica simples com imagem, data e hora do servidor, nome, IP, aparelho, hash do documento e código de verificação; sem certificado digital.
3. **Quando assinar**: só em orçamento Enviado ou Aprovado, uma única vez, imutável.
4. **Conexão**: assinar exige conexão; o desenho é mantido na tela se a rede faltar.
5. **PDF**: nova versão com a assinatura e o link público passa a servi-la.

## Lacunas em aberto

Nenhuma.
