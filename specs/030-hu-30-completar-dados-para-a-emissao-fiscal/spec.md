# Especificação: HU-30 Completar os dados necessários para a emissão fiscal

**Branch**: `030-hu-30-completar-dados-para-a-emissao-fiscal`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-30-completar-dados-para-a-emissao-fiscal.md](../../HUs/HU-30-completar-dados-para-a-emissao-fiscal.md)
**Módulo / Fase**: Cadastro / F2

## Cenários de usuário e testes

### Cenário 1: Documento e endereço completo do cliente (Prioridade: P1)

**Por que P1**: sem tomador identificado não há nota.

**Teste independente**: cadastrar um cliente com CNPJ e endereço completo, sair e abrir de novo.

1. **Dado** o cadastro, **quando** o administrador o abrir, **então** pode informar CPF ou CNPJ, logradouro, número, bairro, cidade, UF e CEP (CA-1).
2. **Dado** um CPF ou CNPJ inválido, **quando** salvar, **então** vê "CPF ou CNPJ inválido." no campo e nada é gravado (CA-2).
3. **Dado** um cliente antigo sem esses dados, **quando** for editado ou usado em orçamento, **então** continua funcionando (CA-3).

### Cenário 2: Dados da vidraçaria (Prioridade: P1)

**Por que P1**: são o cabeçalho dos documentos.

**Teste independente**: salvar os dados em "Mais, Dados da vidraçaria", alterar um deles e reabrir.

1. **Dado** a tela, **quando** o administrador informar nome, CNPJ, endereço, telefone e e-mail e salvar, **então** os dados ficam gravados (CA-4).
2. **Dado** dados salvos, **quando** alterados, **então** os próximos documentos usam os novos (CA-5).

### Cenário 3: Desconto e forma de pagamento (Prioridade: P1)

**Por que P1**: fazem parte do resumo financeiro e da proposta.

**Teste independente**: dar R$ 100,00 de desconto num rascunho e ver o total e a proposta.

1. **Dado** um Rascunho, **quando** informar um desconto em reais, **então** o total é recalculado e a proposta mostra "Desconto" (CA-6).
2. **Dado** um desconto negativo ou maior que itens mais instalação, **quando** salvar, **então** não é aceito (CA-7).
3. **Dado** um Rascunho, **quando** escolher a forma de pagamento, **então** ela é gravada e aparece na proposta (CA-8).

### Cenário 4: Data de conclusão da obra (Prioridade: P2)

**Por que P2**: só é preciso quando a obra termina.

**Teste independente**: num Aprovado, informar a data e conferir que os valores não mudaram.

1. **Dado** um Aprovado, **quando** informar a data de conclusão, **então** ela é gravada sem alterar valores (CA-9).
2. **Dado** um orçamento em outra situação, **quando** aberto, **então** o campo não aparece (CA-10).

### Casos de borda

- CNPJ com letras minúsculas: convertido para maiúsculas antes de validar.
- CPF ou CNPJ com todos os caracteres iguais: inválido.
- Mesmo documento em dois clientes: aceito.
- Itens mudam e o desconto passa a ser maior que o subtotal: o salvamento é recusado com a mensagem do desconto.
- Desconto igual ao subtotal: total zero; o envio continua recusado pela HU-13.
- Orçamento enviado antes desta HU: desconto zero e sem forma de pagamento; o PDF guardado não muda.
- Data de conclusão futura ou anterior à aprovação: recusada.
- Sem conexão: cliente e rascunho seguem a fila da HU-22; dados da vidraçaria e data de conclusão exigem conexão.

## Requisitos

### Requisitos funcionais

- **FR-001**: O cliente DEVE aceitar, todos opcionais: documento (CPF ou CNPJ), logradouro (campo `endereco` atual), número (até 10), bairro (até 80), cidade, UF (lista das 27) e CEP (8 números).
- **FR-002**: O CPF DEVE ter 11 números com dígitos verificadores corretos. O CNPJ DEVE ter 14 caracteres, 12 alfanuméricos e 2 numéricos, com dígitos verificadores pelo cálculo da Receita (valor do caractere igual ao código ASCII menos 48). Pontuação é ignorada e letras viram maiúsculas. API e app validam.
- **FR-003**: Cliente sem os campos novos DEVE continuar válido para cadastro, orçamento e proposta.
- **FR-004**: Documento e endereço NUNCA DEVEM aparecer em log nem em mensagem de erro. A lista de clientes e a cópia no aparelho DEVEM trazer apenas o tipo do documento (CPF, CNPJ ou nenhum), não o número.
- **FR-005**: O sistema DEVE ter um único cadastro da vidraçaria: nome, CNPJ, logradouro, número, bairro, cidade, UF, CEP, telefone e e-mail. Todos obrigatórios para salvar, menos o e-mail.
- **FR-006**: O orçamento DEVE ter desconto em reais (padrão 0,00) e `valor_total = valor_itens + valor_instalacao - desconto`, em decimal exato com 2 casas.
- **FR-007**: Desconto negativo, com mais de 2 casas ou maior que `valor_itens + valor_instalacao` DEVE ser recusado com "O desconto deve ficar entre R$ 0,00 e o valor do orçamento."
- **FR-008**: O orçamento DEVE ter forma de pagamento opcional: Pix, dinheiro, cartão de débito, cartão de crédito, boleto ou transferência.
- **FR-009**: Desconto e forma de pagamento só DEVEM mudar em Rascunho não congelado.
- **FR-010**: A proposta, na tela, no PDF e na mensagem do WhatsApp, DEVE usar o total com desconto; a tela e o PDF mostram "Desconto" quando maior que zero e "Forma de pagamento" quando informada.
- **FR-011**: A data de conclusão DEVE ser informada só em orçamento Aprovado, não pode ser futura nem anterior à aprovação, pode ser corrigida e não altera valores.
- **FR-012**: Toda rota DEVE exigir Administrador.
- **FR-013**: Os campos novos de cliente e de rascunho DEVEM seguir a sincronização offline existente, com o mesmo cálculo no app e na API.
- **FR-014**: Telas sem rolagem horizontal em 320, 390 e 820 px, em português do Brasil, com teclado adequado e sem emoji.

### Entidades principais

- **Cliente** (ampliado), **Dados da vidraçaria** (novo, registro único), **Orçamento** (ampliado).

## Critérios de sucesso

- **SC-001**: 100% dos vetores de CPF e CNPJ dão o mesmo resultado na API e no app.
- **SC-002**: 100% dos vetores de total com desconto dão o mesmo valor na API e no app.
- **SC-003**: Em teste automatizado, nenhum documento ou endereço aparece nos registros.
- **SC-004**: Clientes e orçamentos existentes continuam abrindo depois da migração.

## Premissas

- A HU-15 (aprovação) está implementada antes da parte da data de conclusão.

## Fora do escopo

- Busca de CEP ou CNPJ, parcelamento, recebimentos, desconto por item ou em percentual.
