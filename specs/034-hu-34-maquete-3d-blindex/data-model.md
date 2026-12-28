# Modelo de dados: HU-34

Sem tabela nova e **sem migração Flyway** (a última é V34_6; esta HU não cria nenhuma). **Sem mudança na API**: o item já traz `tipo`, `modelo` e `categoria` (HU-33).

## App (tipos, sem persistência)

| Tipo | Mudança |
|---|---|
| `EstiloMaquete` | Novo: `"blindex"` ou `"aluminio"`. |
| `estiloDoItem(item)` | Novo: VIDRO_TEMPERADO ou VIDRO_COMUM resulta em Blindex; ALUMINIO resulta em alumínio; sem categoria, `tipo` ESQUADRIA resulta em alumínio e VIDRO em Blindex. |
| `montarModelo(item, como?, estilo?)` | Ganha o parâmetro `estilo`; `Modelo` ganha `estilo`. |
| `Contexto.alum` | Passa a vir do estilo (e não mais só do tipo do item). |
| `Papel` | Sem papel novo: o Blindex usa `trilho`, `ferragem`, `vedacao`, `vidro` e `borda`; `marco` e `perfilFolha` ficam só no alumínio. |
| `Peca.tipo` | Chaves novas: `trilho-sup`, `trilho-inf`, `cantoneira`, `cavalete`, `guia-piso`, `dobradica-canto`, `dobradica-box`, `dobradica-vidro`, `pivo-sup`, `pivo-piso`, `toalheiro`, `concha`, `aranha`. |
| `ItemLista` | Sem mudança de forma. |

Nada é gravado no aparelho nem no servidor; "Estilo" e "Ver como" vivem no estado da tela.
