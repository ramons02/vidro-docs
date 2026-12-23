# Análise: HU-28

Três rodadas em 2026-12-23. Substitui a análise da versão anterior da HU, que não tinha link no WhatsApp nem foto do ambiente. Conferida contra o código da `dev`.

## Rodada 1: coerência

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 18 FR, 7 CA e 5 SC presentes em `tasks.md` | Informativo | Nenhuma |
| 1.2 | O PDF é guardado no primeiro envio; link criado depois não entraria nele | Alta | FR-003 e T007: link antes do PDF |
| 1.3 | A versão anterior prometia tirar o QR Code dos PDFs após desativar, o que não vale para o PDF já guardado | Média | Caso de borda e aviso na tela |
| 1.4 | A versão anterior criava `app.url-publica` para isso; o código já tem `arte-vidros.url-publica` | Baixa | D7 |

## Rodada 2: constituição, segurança e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Foto da casa do cliente pode ter localização nos metadados e aparecer a terceiros | V | FR-009, FR-015, SC-005 |
| 2.2 | A foto pública não pode escapar das regras do link | V | Mesmo token, 404 e cabeçalhos |
| 2.3 | Migração 28 ficaria atrás da 30 e da 31 | Arquitetura | D8 |
| 2.4 | A produção não define volume de arquivos nem o endereço público | Infra | Risco no plano e T014 |
| 2.5 | Varredura de emoji e de menção a ferramenta | III | Nenhuma ocorrência |

## Rodada 3: consolidação

Rotas, campos, mensagens e limites coerentes entre as peças.

## Decisões tomadas (recomendação adotada)

1. Link 3D não expira com a validade da proposta.
2. Uma foto e um item posicionado por orçamento.
3. Posicionamento manual, sem perspectiva automática.
4. Foto e posição editáveis em qualquer situação menos Recusado.
5. Foto reduzida para até 1600 px e 2 MB, sem metadados.

## Lacunas em aberto

1. A vidraçaria quer que o link 3D expire junto com a proposta? (adotado: não).
