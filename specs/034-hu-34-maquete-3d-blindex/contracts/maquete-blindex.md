# Contratos: HU-34

## API

Sem mudança. `GET /api/publico/projeto-3d/{token}` e `GET /api/orcamentos/{id}` continuam como na HU-33; o app deduz o estilo do `tipo`, de `modelo` e de `categoria` já devolvidos. Continuam proibidos no público: nome, telefone, endereço, valores, número do orçamento, observações, fornecedor e preço de material.

## Módulo `lib/projeto3d/maquete` (app)

```ts
type EstiloMaquete = "blindex" | "aluminio";
estiloDoItem(item: { tipo; modelo?; categoria? }): EstiloMaquete;
montarModelo(item, como?: FamiliaMaquete | null, estilo?: EstiloMaquete | null): Modelo;
```

- `Modelo.estilo` informa o estilo usado.
- No estilo `blindex`, `Modelo.pecas` não contém peça de papel `marco` nem `perfilFolha`.
- No estilo `aluminio`, o resultado é o da HU-33.
- `listaDaMaquete(modelo, item, cortes?)` continua devolvendo `ItemLista[]`, agora com as chaves Blindex.

## Tela do sistema

`MaqueteSistema` ganha o seletor "Estilo" (valores: Do item, Vidro temperado (Blindex), Esquadria de alumínio) ao lado de "Ver como"; vale só na tela e não grava.
