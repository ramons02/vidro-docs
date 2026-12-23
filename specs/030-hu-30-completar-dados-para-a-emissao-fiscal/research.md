# Pesquisa e decisões: HU-30

- **D1. Logradouro**: a coluna `clientes.endereco` passa a representar o logradouro, com o rótulo "Logradouro". Evita migrar texto livre.
- **D2. Documento**: coluna única `documento VARCHAR(14)` sem pontuação; o tipo sai do tamanho. Sem unicidade: cadastro duplicado não pode travar o orçamento.
- **D3. CNPJ alfanumérico**: formato da Receita Federal (IN RFB 2.229/2024), vigente desde julho de 2026. Vetor de referência: `12ABC34501DE35`.
- **D4. Vidraçaria no banco**: registro único editável na tela. A HU-27, que previa propriedades `empresa.*`, deve ler daqui se for implementada depois desta.
- **D5. Desconto no total**: `valor_total` já sai líquido, então financeiro (HU-19), tela Início (HU-23) e contratos (HU-27) não mudam.
- **D6. Congelamento**: `OrcamentoService.salvar` só aceita Rascunho não congelado. Desconto e pagamento entram no mesmo `OrcamentoRequest`; a data de conclusão tem rota própria.
- **D7. Migração**: convenção `V<HU>_<n>`. O Flyway recusa versão menor que a última aplicada; se esta HU for implementada antes das HUs 25 a 28, as migrações delas precisam de número maior que o desta.
