# Guia rápido de validação: HU-29

1. Novo orçamento: campo desmarcado. Cliente com CNPJ: marcado, travado, alerta visível.
2. Cliente com CPF: marcado; desmarcar mostra o aviso da contadora.
3. Aprovar sem data de conclusão e tocar em "Gerar resumo para emissão fiscal": lista o que falta.
4. Completar os dados (fictícios) e gerar: conferir cabeçalho, três blocos, resumo e rodapé; imprimir em A4.
5. Somar materiais e serviços, subtrair o desconto: igual ao total do orçamento.
6. Gerar com 40 itens: várias páginas, sem corte.
7. Repetir as telas em 320, 390 e 820 px.

Automatizados: `mvn test`; `npm test`, `npm run typecheck`, `npm run build`, `npm run test:e2e`.
