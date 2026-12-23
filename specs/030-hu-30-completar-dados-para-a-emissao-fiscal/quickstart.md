# Guia rápido de validação: HU-30

1. Cadastrar cliente com CNPJ `12.ABC.345/01DE-35` e endereço completo; reabrir. Trocar o último número: "CPF ou CNPJ inválido.".
2. Abrir um cliente antigo e salvar sem preencher nada novo: aceito.
3. Em "Mais, Dados da vidraçaria", salvar dados fictícios, alterar o telefone e reabrir.
4. Rascunho com R$ 1.000,00 de itens e 15% de instalação, desconto de R$ 100,00: total R$ 1.050,00. Desconto de R$ 2.000,00: recusado.
5. Escolher "Pix" e gerar o PDF: linhas "Desconto" e "Forma de pagamento".
6. Enviar e tentar mudar o desconto: somente leitura.
7. Aprovar e informar a data de conclusão: valores iguais. Data futura: recusada.
8. Sem rede, criar rascunho com desconto e reconectar: mesmo total no servidor.
9. Repetir as telas em 320, 390 e 820 px.

Automatizados: `mvn test`; `npm test`, `npm run typecheck`, `npm run build`, `npm run test:e2e`.
