# Plano de implementação: HU-35

**Branch**: `035-hu-35-aviso-de-privacidade` | **Spec**: [spec.md](./spec.md)

## Resumo

Um componente de PDF (`AvisoPrivacidadePdf`) usado por proposta, contrato e recibo; um campo novo cifrado em `dados_vidracaria`; um campo na tela da vidraçaria; e a página estática `/privacidade` no app. Sem dependência nova, sem endpoint novo, sem variável de ambiente nova.

## Verificação da constituição (v1.5.0)

| Princípio | Situação |
|---|---|
| I | Atende: aviso curto, sem consentimento nem cookies |
| II | Atende: página estática, leve, sem API; o PDF não muda de peso |
| III | Atende: pt-BR, sem emoji, sem travessão |
| IV | Atende: testes de PDF, validação e página antes do código |
| V | Atende: dado novo cifrado por campo, no inventário da troca de chave, fora de log e de erro; PDF do cliente só com o nome |
| VI | Atende: rito completo, PR da spec mesclado na `dev` antes do código |

## Fases

1. **Spec** (vidro-docs): HU, spec e artefatos, 3 rodadas de análise.
2. **API** (vidro-api): migração, campo e validação, `EmpresaPdf`, `AvisoPrivacidadePdf`, proposta, contrato, recibo; testes e suite completa.
3. **App** (vidro-app): campo na tela, página `/privacidade`, testes, `lint`, `typecheck`, `test` e `build`.
4. **Docs**: marcar tarefas e a HU como Implementada.

## Riscos

- Texto jurídico e prazo de guarda sem revisão: marcados na spec e em `analise.md`.
- `ARTE_VIDROS_URL_PUBLICA` com o padrão `localhost` em produção: o PDF mostraria endereço errado; conferir na implantação.
- Bloco empurra o fim da proposta para nova página: tratado por `garantir` e testado.
