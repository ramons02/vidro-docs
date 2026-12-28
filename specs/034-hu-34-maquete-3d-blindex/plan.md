# Plano de implementação: HU-34

**Branch**: `034-hu-34-maquete-3d-blindex` | **Spec**: [spec.md](./spec.md)

## Resumo

Dois estilos de maquete no app: Blindex (vidro temperado, alumínio só de fixação) e alumínio (a esquadria da HU-33, intacta). Os construtores Blindex ficam em `vidro-app/src/lib/projeto3d/maquete/` (`blindex-*.ts`), a Cena3d ganha materiais de inox, cromado e preto fosco com mapa de ambiente, e a tela do sistema ganha "Estilo". **Sem API, sem migração, sem dependência nova.**

## Verificação da constituição (v1.5.0)

| Princípio | Situação |
|---|---|
| I | Atende: procedural, sem editor de ferragens nem preço |
| II | Atende: 320, 390 e 820 px, geometrias reaproveitadas, mapa de ambiente gerado uma vez |
| III | Atende: pt-BR, sem emoji |
| IV | Atende: testes de peças, proporção e "sem moldura" antes do desenho |
| V | Atende: público sem preço nem dado do cliente (LGPD); API inalterada |
| VI | Atende: rito completo, PR da spec mesclado na `dev` antes do código |

## Fases (lotes, cada um com PR na `dev` e CI verde)

1. **Lote 1, núcleo e janelas**: `EstiloMaquete`, `estiloDoItem`, helpers Blindex (placa de vidro, cantoneira de roldana, trilhos, concha, braçadeiras), catálogo da lista, deslizante Blindex, famílias de janela; Cena3d (materiais e ambiente); "Estilo" no sistema.
2. **Lote 2, portas e box**: porta de abrir, pivotante, de correr, camarão; box frontal, de canto e de abrir.
3. **Lote 3, demais produtos**: guarda-corpo, sacada, divisória, vitrine, fachada, vidro liso, espelho, tampo.
4. **Lote 4, verificação**: e2e e capturas de todas as famílias, em Blindex e em alumínio, PNGs conferidos a olho; docs (HU-33 e HU-34 marcadas).

## Riscos

- Ferragens reais dependem da vidraçaria: lista sugerida e rotulada.
- Item de vidro temperado orçado como esquadria de alumínio: "Estilo" resolve na tela.
- Desempenho: limite de 400 peças e reuso de geometrias; fachada com muitas aranhas limitada.
