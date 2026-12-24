# Plano de implementação: HU-29

**Branch**: `029-hu-29-resumo-de-execucao-para-nota-fiscal` | **Spec**: [spec.md](./spec.md)

## Resumo

Uma coluna no orçamento, uma regra de marcação e um PDF gerado sob demanda. API no módulo novo `business/resumofiscal`, com PDFBox já presente; app no editor e no relatório do orçamento Aprovado.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I e restrições | Atende: nenhuma nota é emitida, o que continua fora do escopo |
| II | Atende: marcação offline no rascunho; 320, 390 e 820 px |
| III | Atende: pt-BR, R$, dd/mm/aaaa, sem emoji |
| IV | Atende: somas e valor unitário testados antes |
| V | Atende: sem link público, sem gravação em disco, sem log |
| VI | Atende |

## Fases

1. Coluna e regra de marcação. 2. Montagem do resumo e pendências. 3. PDF. 4. App. 5. Verificação.

## Riscos

- Regra fiscal ainda mudando: textos e código isolados em constantes e configuração.
- Extrair utilitários de PDF pode afetar a proposta: rodar os testes da HU-13 e HU-14.
