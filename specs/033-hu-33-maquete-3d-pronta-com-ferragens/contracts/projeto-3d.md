# Contrato da API: maquete 3D (HU-33)

Muda só a forma do item devolvido pela HU-28; rotas, erros e cabeçalhos ficam iguais.

## Público: `GET /api/publico/projeto-3d/{token}`

```json
{ "empresa": "Arte Vidros",
  "itens": [ { "tipo": "ESQUADRIA", "rotulo": "Janela 2 folhas", "folhas": 2, "corPerfil": "Branco",
               "vidro": "Temperado incolor 8mm", "larguraCm": 150.0, "alturaCm": 100.0, "quantidade": 1,
               "modelo": "JANELA", "categoria": "ALUMINIO" } ],
  "ambiente": null }
```

- `modelo` e `categoria` são nulos em item de vidro.
- Continuam proibidos: nome, telefone, endereço, valores, número do orçamento, observações, fornecedor e preço de material.

## Administrador

O app lê o orçamento (`GET /api/orcamentos/{id}`) e a biblioteca (`GET /api/tipologias`) já existentes; nenhuma rota nova. Materiais vêm de `GET /api/materiais` (HU-06), somente leitura.
