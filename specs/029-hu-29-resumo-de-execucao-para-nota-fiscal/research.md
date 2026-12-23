# Pesquisa e decisões: HU-29

- **D1. Marcar para todos**: decisão da vidraçaria de antecipar a regra de 2027.
- **D2. Regra fiscal**: notícia da Receita Federal de 12/08/2026 sobre a Resolução CGSN 190/2026 indica documento fiscal nas vendas e serviços do MEI a partir de 01/01/2027; o Decreto 13.140/2026 permite a DASN-SIMEI para consumidor final, dependendo do Comitê Gestor. O texto das resoluções não foi lido.
- **D3. CNPJ travado**: a emissão para pessoa jurídica é obrigatória, então a API força o valor.
- **D4. Materiais e serviços**: itens são material, instalação é serviço. O perfil de alumínio faz parte do item.
- **D5. Desconto**: o PDF mostra uma linha única no resumo, sem rateio entre os blocos; o rateio fica com a contadora.
- **D6. Código 07.06.02**: configurável, porque a descrição oficial do item 7.06 fala em material fornecido pelo tomador.
- **D7. PDF sob demanda**: sem arquivo com dado pessoal guardado. Os valores são os do orçamento congelado; os dados do cliente e da vidraçaria são os atuais.
- **D8. Componente de PDF**: reaproveitar os utilitários de texto do `PropostaPdfGerador`, hoje privados, movendo-os para `core/pdf`.
