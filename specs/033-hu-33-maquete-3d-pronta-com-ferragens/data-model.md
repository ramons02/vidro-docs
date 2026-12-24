# Modelo de dados: HU-33

Sem tabela nova e **sem migração Flyway**. A última migração é a V34_6; esta HU não cria nenhuma.

## API

`ItemProjeto3dDTO` (HU-28) ganha dois campos, lidos de `tipologias` pelo `tipologia_id` do item de esquadria:

| Campo | Tipo | Origem |
|---|---|---|
| `modelo` | texto ou nulo | `tipologias.modelo`: JANELA, PORTA, BOX, VIDRO_FIXO; nulo em item de vidro |
| `categoria` | texto ou nulo | `tipologias.categoria`: VIDRO_TEMPERADO, VIDRO_COMUM, ALUMINIO; nulo em item de vidro |

Nenhum dado pessoal e nenhum valor.

## App (tipos, sem persistência)

- `ItemProjeto3d` ganha `modelo?` e `categoria?`.
- `FamiliaMaquete`: união das 22 famílias da spec.
- `Peca`: `papel` (marco, trilho, perfilFolha, vidro, espelho, ferragem, vedacao), `forma` (caixa ou cilindro), `eixo`, `centro`, `tamanho`.
- `ItemLista`: `nome`, `grupo` (Perfis, Ferragens, Vedação, Vidro), `porPeca`, `busca` (palavras para achar o material).
- Nada é gravado no aparelho nem no servidor; "Ver como" vive só no estado da tela.
