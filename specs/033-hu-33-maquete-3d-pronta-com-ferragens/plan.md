# Plano de implementação: HU-33

**Branch**: `033-hu-33-maquete-3d-pronta-com-ferragens` | **Spec**: [spec.md](./spec.md)

## Resumo

Maquete procedural por família e lista de ferragens, no app (`lib/projeto3d/maquete.ts`, `ferragens.ts`, `Cena3d`, `ListaFerragens`), com dois campos novos no item da API. Sem dependência nova.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I | Atende: procedural, sem editor de ferragens nem preço |
| II | Atende: 320, 390 e 820 px, poucas geometrias |
| III | Atende: pt-BR, sem emoji |
| IV | Atende: proporções, folhas sem colisão e quantidades testadas antes |
| V | Atende: público só ganha `modelo` e `categoria`; sem dado pessoal (LGPD, HU-32) |
| VI | Atende: rito completo antes do código |

## Fases (lotes)

1. API: `modelo` e `categoria` no item. 2. Núcleo: tipos, resolução de família, helpers, lista. 3. Lote janelas. 4. Lote portas. 5. Lote box. 6. Lote guarda-corpo e sacada. 7. Lote vidro liso, espelho e tampo. 8. Lote outros (divisória, vitrine, fachada). 9. Cena, lista, "Afastar", "Ver como", página pública e do sistema. 10. e2e, capturas e PNGs.

## Riscos

- Ferragens reais do catálogo dependem da vidraçaria: a lista é sugerida e rotulada.
- Uma auditoria de segurança pode mexer em arquivos vizinhos: rebase sobre a `dev`.
- Muitas peças em celular: limite de 400 peças e reuso de geometrias.
