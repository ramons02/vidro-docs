# Especificação: HU-06 Cadastrar materiais e preços

**Branch**: `006-hu-06-cadastrar-materiais-e-precos`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-06-cadastrar-materiais-e-precos.md](../../HUs/HU-06-cadastrar-materiais-e-precos.md)
**Módulo / Fase**: Cadastro / MVP

## Cenários de usuário e testes

### Cenário 1: Ver e buscar os materiais (Prioridade: P1)

O Administrador abre a tela Materiais e vê os vidros, ferragens, perfis e acessórios com unidade e preço, e acha um material pelo nome.

**Por que P1**: os preços alimentam todos os orçamentos; é preciso ver o que está cadastrado antes de orçar.

**Teste independente**: com 8 materiais cadastrados, abrir a tela e buscar por parte do nome, com e sem acento.

**Cenários de aceite**:

1. **Dado** a tela Materiais, **quando** o administrador abri-la, **então** vê a lista com nome, unidade e preço, e um campo de busca (CA-1).

### Cenário 2: Cadastrar um material (Prioridade: P1)

**Por que P1**: sem material cadastrado não há cálculo de orçamento.

**Teste independente**: cadastrar um vidro em m² e uma ferragem em unidade, com preço digitado com vírgula.

1. **Dado** o botão de novo material, **quando** o administrador informar nome, categoria (vidro, ferragem, perfil ou acessório), unidade (m², un, kit ou barra) e preço, **então** o material é salvo (CA-2).
2. **Dado** o preço, **quando** o administrador digitar, **então** o sistema aceita vírgula decimal e guarda o valor sem arredondamento errado (CA-6).

### Cenário 3: Atualizar o preço sem mexer nos orçamentos fechados (Prioridade: P1)

**Por que P1**: o preço muda com frequência; um orçamento já enviado ao cliente não pode mudar de valor (constituição, Princípio IV).

**Teste independente**: alterar o preço de um vidro usado em um orçamento enviado e em um novo orçamento, e comparar os valores.

1. **Dado** um material, **quando** o administrador alterar o preço, **então** os novos orçamentos passam a usar o novo valor (CA-3).
2. **Dado** um orçamento já enviado ou aprovado, **quando** o preço de um material mudar, **então** o valor desse orçamento não muda (CA-4).

### Cenário 4: Remover ou inativar (Prioridade: P2)

**Por que P2**: mantém a lista limpa e o histórico íntegro, mas não bloqueia orçar.

**Teste independente**: tentar remover um material em uso e outro sem uso.

1. **Dado** um material em uso em orçamentos, **quando** o administrador tentar removê-lo, **então** o sistema oferece inativá-lo em vez de excluir (CA-5).

### Casos de borda

- Preço digitado como `1.234,56`, `1234,56` ou `1234`: aceitar e guardar 1234,56, 1234,56 e 1234,00; exibir sempre como R$ 1.234,56.
- Preço com ponto decimal (`12.5`) ou com mais de 2 casas (`12,345`): recusar com "Informe o preço com vírgula e até 2 casas decimais."; nunca arredondar em silêncio.
- Preço zero, negativo ou acima de R$ 999.999,99: recusar com "O preço deve ser de R$ 0,01 até R$ 999.999,99.".
- Preço vazio ou texto: recusar com "Informe o preço.".
- Nome vazio: "Informe o nome do material."; nome acima de 120 caracteres: "O nome deve ter no máximo 120 caracteres.".
- Nome repetido (sem diferenciar acento nem maiúsculas, inclusive de material inativo): "Já existe um material com esse nome, talvez inativo.".
- Categoria vidro com unidade diferente de m², ou categoria diferente de vidro com unidade m²: recusar com "Vidro usa unidade m²; as demais categorias usam un, kit ou barra.".
- Alterar o preço para o mesmo valor: nada muda e a data do preço não é atualizada.
- Material inativado: some da lista padrão e da escolha de material nos orçamentos; aparece ao ligar "Mostrar inativos"; orçamentos já feitos continuam iguais.
- Material usado em rascunho de orçamento: o rascunho passa a usar o novo preço ao ser salvo de novo (regra da HU-11); depois de enviado, nunca mais muda.
- Sem conexão: a lista e a busca funcionam com a base local, somente leitura; cadastrar, editar, inativar e remover exigem conexão e avisam "Sem conexão. Conecte-se para alterar materiais.".
- Duplo toque em "Salvar": enviar o pedido uma única vez (botão desabilitado durante o envio).
- Remover material sem uso: permitido e definitivo; se alguém passou a usá-lo no meio tempo, a remoção é recusada como "em uso".

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Materiais DEVE listar os materiais ativos em ordem alfabética com nome, unidade e preço, e ter um campo de busca por parte do nome, sem diferenciar acento nem maiúsculas (CA-1).
- **FR-002**: O botão de novo material DEVE abrir um formulário com nome (obrigatório, até 120 caracteres), categoria (vidro, ferragem, perfil ou acessório), unidade (m², un, kit ou barra) e preço; ao salvar, o material DEVE aparecer na lista e na escolha de material dos orçamentos (CA-2).
- **FR-003**: A unidade DEVE seguir a categoria: vidro usa somente m²; ferragem, perfil e acessório usam un, kit ou barra; a API DEVE validar de novo e o banco DEVE ter restrição equivalente (CA-2).
- **FR-004**: O preço DEVE ser guardado com tipo decimal exato (`NUMERIC(12,2)` no banco, `BigDecimal` na API, texto decimal com ponto no JSON, nunca `double` ou `float`), de R$ 0,01 a R$ 999.999,99, com no máximo 2 casas decimais; o app DEVE aceitar vírgula decimal e ponto de milhar opcional, e valores com mais de 2 casas DEVEM ser recusados e não arredondados (CA-6).
- **FR-005**: Alterar o preço DEVE gravar o novo valor e a data da alteração do preço; a partir daí, novos orçamentos e rascunhos salvos de novo usam o novo valor (CA-3).
- **FR-006**: A alteração de preço NÃO DEVE modificar nenhum orçamento enviado ou aprovado: o módulo de materiais NÃO DEVE escrever nem depender dos módulos de orçamentos, e os orçamentos guardam cópia do nome e do preço usados (HU-11, FR-011), congelada ao envio (CA-4).
- **FR-007**: Remover um material em uso DEVE ser recusado pela API com "Este material está em uso e não pode ser removido. Você pode inativá-lo." e a tela DEVE oferecer "Inativar"; o uso é informado pelos módulos de orçamentos, estoque e demais por um contrato comum (`VinculoMaterialVerificador`), com a violação de chave estrangeira como segunda proteção (CA-5).
- **FR-008**: Material sem uso PODE ser removido, e a remoção DEVE ser definitiva (CA-5).
- **FR-009**: O Administrador DEVE poder inativar e reativar um material; inativo não aparece na lista padrão nem na escolha de material dos orçamentos, e nada muda nos orçamentos existentes.
- **FR-010**: O nome DEVE ser único, sem diferenciar acento nem maiúsculas, inclusive entre inativos, com a mensagem "Já existe um material com esse nome, talvez inativo.".
- **FR-011**: O Administrador DEVE poder editar nome, categoria, unidade e preço de um material existente, com as mesmas validações do cadastro; trocar a categoria ou a unidade de material em uso DEVE ser recusado com "Material em uso: só o nome e o preço podem ser alterados.".
- **FR-012**: A tela DEVE exibir preços em R$ com vírgula decimal (R$ 1.234,56), as unidades como m², un, kit e barra, e o campo de preço DEVE abrir o teclado numérico com vírgula (`inputMode="decimal"`).
- **FR-013**: Sem conexão, o app DEVE listar e buscar materiais a partir da base local (nome, categoria, unidade e preço), somente leitura; cadastrar, editar, inativar e remover DEVEM exigir conexão e avisar sem perder o que foi digitado.
- **FR-014**: Toda rota de materiais DEVE exigir sessão de Administrador (`@PreAuthorize("hasRole('ADMIN')")` na classe), inclusive as herdadas do controlador genérico; as respostas DEVEM enviar `Cache-Control: no-store` e nomes e preços NÃO DEVEM ir para log.
- **FR-015**: O service worker NÃO DEVE guardar em cache as respostas de `/api/materiais`; a leitura offline usa a base local do app (HU-22).

### Entidades principais

- **Material**: item de catálogo (nome único, categoria, unidade, preço atual, data da última alteração de preço, situação ativo ou inativo). Não guarda histórico de preços: o histórico relevante está nos orçamentos congelados.
- **Uso do material** (HU-11 e demais): orçamentos e estoque que referenciam o material; não são tabelas desta HU, só contrato de consulta (`VinculoMaterialVerificador`).

## Critérios de sucesso

- **SC-001**: A lista de até 500 materiais carrega em até 2 segundos em rede 4G e a busca responde em menos de 300 ms, inclusive sem conexão.
- **SC-002**: Em 1000 valores de teste (com e sem milhar, com 0, 1 e 2 casas), o preço lido da tela é igual ao gravado e ao exibido, sem nenhuma diferença de centavo, e 100% dos valores com mais de 2 casas são recusados.
- **SC-003**: A tela, o formulário e o detalhe do material não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Depois de alterar o preço de um material, 0 diferenças no valor de orçamentos enviados ou aprovados que o usam.
- **SC-005**: 100% das tentativas de remover material em uso são recusadas com a oferta de inativar.

## Premissas

- Regra de preço (2 casas, recusa sem arredondar, limite de R$ 999.999,99), pareamento categoria e unidade, nome único, remoção definitiva só sem uso e congelamento no envio foram adotados como decisão recomendada (ver `analise.md`, Decisões tomadas).
- O congelamento do preço é implementado pelo orçamento (HU-11 grava nome e preço por item e congela ao enviar, HU-13); esta HU só garante que mexer no material não escreve em orçamentos.
- Os valores dos tipos de vidro do protótipo são exemplos fictícios: Temperado incolor 8 mm e 10 mm, Temperado fumê 8 mm, Laminado 8 mm, Espelho 4 mm e Comum incolor 4 mm. Eles NÃO entram em migração; existe só um script de exemplo para ambiente de desenvolvimento (`vidro-infra/scripts/exemplo-materiais.sql`). Em produção, os donos cadastram os preços reais.
- O preço por metro das linhas de alumínio é da HU-07; fornecedor do material (HU-21) e estoque (HU-25) acrescentam colunas e vínculos nas suas próprias migrações.
- Não há preço por cliente, desconto nem histórico de preços; atualização em lote por percentual está fora do escopo.
- O protótipo `vidro-docs/prototipo/components/Screens.tsx` (`Materiais`) traz o comportamento de referência (lista, busca, nome, unidade e preço).
- Não há backup: materiais perdidos com o banco são recadastrados (decisão dos donos, constituição).

## Fora do escopo

- Atualização de preços em lote por percentual.
- Histórico de preços do material.
- Preços diferentes por cliente ou por quantidade.
- Cadastro de fornecedores (HU-21).
- Edição de materiais sem conexão.
