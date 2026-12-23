# Pesquisa e decisões: HU-28

- **D1. Modelo**: caixas proporcionais (marco, divisões, vidro) desenhadas no navegador com `three`; sem arquivo 3D no servidor.
- **D2. Ambiente**: a foto é o fundo e a peça é desenhada por cima num canvas transparente. Posição guardada em frações da foto (x, y, largura) e ângulos, independente do tamanho da tela. Sem detecção de parede nem perspectiva automática.
- **D3. Uma foto e um item por orçamento**: atende o critério sem criar galeria.
- **D4. Link**: não expira com a validade da proposta; o QR Code fica no PDF guardado pelo cliente. O administrador desativa quando quiser. O link do PDF da proposta (HU-13) continua expirando como hoje.
- **D5. QR Code**: ZXing no servidor, igual na tela e no PDF.
- **D6. Foto**: reduzida e orientada no app; o servidor valida e regrava com `ImageIO`, o que remove metadados. Guardada por `ArmazenamentoArquivos`, que já grava os PDFs, com um método de exclusão novo. Sem backup: se o arquivo sumir, a opção de ambiente some.
- **D7. Endereço público**: a propriedade existente `arte-vidros.url-publica`.
- **D8. Migração**: a HU 28 é da fase 3 e será implementada depois das HUs 30 e 31; o número precisa ser maior que o da última migração aplicada (indicado V33).
