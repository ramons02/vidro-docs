# Análise: HU-29

Três rodadas em 2026-12-23, conferidas contra o código da `dev` e as specs 011, 013, 015 e 030.

## Rodada 1: coerência

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: 14 FR, 12 CA e 4 SC presentes em `tasks.md` | Informativo | Nenhuma |
| 1.2 | Orçamento enviado não aceita salvamento, mas a marcação precisa mudar depois | Alta | Rota própria `PUT /nota` |
| 1.3 | A HU deixava em aberto desmarcar cliente PJ, o que contraria a obrigação | Média | CNPJ travado (FR-002); HU ajustada |
| 1.4 | Valor unitário não é gravado no item | Média | FR-009; subtotal é o valor do item |

## Rodada 2: constituição, offline e arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | A constituição exclui emissão de nota | Restrições | Só documento auxiliar, com rodapé |
| 2.2 | O alerta offline precisa saber se o cliente é PJ | II e V | Usa `tipoDocumento` da HU-30, sem o número |
| 2.3 | Migração própria de número 29 ficaria atrás da 30 e o Flyway recusaria | Arquitetura | Número posterior (V32, indicativo) |
| 2.4 | Os utilitários de desenho são privados no gerador da proposta | Arquitetura | T009 |
| 2.5 | Varredura de emoji e de menção a ferramenta | III | Nenhuma ocorrência |

## Rodada 3: consolidação

Rótulos, rotas e mensagens iguais em spec, contrato, guia e tarefas.

## Decisões tomadas (recomendação adotada)

1. Cliente PJ não pode ser desmarcado.
2. Materiais são os itens; serviço é o valor da instalação.
3. Desconto aparece só no resumo financeiro, sem rateio.
4. PDF sob demanda, sem guardar e sem link público.
5. Telefone e forma de pagamento não impedem a geração.
6. Código de serviço configurável.

## Lacunas em aberto

Dependem da contadora:

1. O código 07.06.02 vale quando a vidraçaria fornece o material?
2. O serviço é só a instalação?
3. Como ratear o desconto entre NF-e e NFS-e?
4. Para pessoa física: nota por venda ou DASN-SIMEI?
5. Materiais por NF-e ou Nota Fiscal Fácil?
