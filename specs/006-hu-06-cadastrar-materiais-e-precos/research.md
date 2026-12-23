# Pesquisa e decisões: HU-06 Cadastrar materiais e preços

## D1. Tipo e precisão do preço
- **Decisão**: `NUMERIC(12,2)` no banco, `BigDecimal` na API, texto decimal com ponto no JSON (`"380.00"`), de 0,01 a 999.999,99. Mais de 2 casas decimais é erro de validação, não arredondamento.
- **Por quê**: constituição, Princípio IV (decimal exato); recusar em vez de arredondar atende o critério "sem arredondamento errado" e evita o centavo perdido. O valor por m² ou por unidade é sempre cotado em centavos pelos fornecedores. Item "A confirmar" relacionado resolvido.
- **Alternativas**: 4 casas decimais (descartada: sem necessidade real, YAGNI); número JSON (descartada: o leitor de JSON pode converter para ponto flutuante).

## D2. Entrada do preço no app
- **Decisão**: função `parsePreco` em `lib/dinheiro.ts`: aceita dígitos, no máximo uma vírgula e pontos de milhar opcionais antes dela; devolve o texto decimal com ponto (`"1234.56"`). Ponto como decimal (`12.5`) é recusado.
- **Por quê**: o teclado brasileiro usa vírgula; aceitar ponto decimal confundiria `1.234` (mil) com `1,234`.
- **Exibição**: `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })` sobre o texto decimal (sem passar por `Number` para valores que não cabem em `double`: limite de R$ 999.999,99 garante exatidão de 2 casas).

## D3. Congelar o preço (item "A confirmar")
- **Decisão**: o preço é copiado para o item do orçamento (nome e preço por m², HU-11 FR-011); rascunho recalcula ao salvar com o preço vigente; ao ser enviado, o orçamento é congelado e nunca recalculado. O módulo `materiais` não escreve nem depende dos módulos de orçamentos.
- **Por quê**: HU-06 CA-4 e HU-11 FR-011; a regra fica em um lugar (o orçamento) e a HU-06 só garante o isolamento.
- **Prova**: teste de arquitetura (ArchUnit) de que `business.materiais` não depende de `business.orcamentos`, e teste de que a alteração de preço só atualiza `materiais`.

## D4. Categoria e unidade
- **Decisão**: categorias `VIDRO`, `FERRAGEM`, `PERFIL`, `ACESSORIO`; unidades `M2`, `UN`, `KIT`, `BARRA`. Vidro só em `M2` (o cálculo de área da HU-11 usa m²); as demais só em `UN`, `KIT` ou `BARRA`. Restrição repetida no banco por `CHECK`.
- **Por quê**: a escolha de vidro nos orçamentos lista "materiais ativos da categoria vidro com unidade m²" (HU-11 FR-013); impedir combinações sem sentido evita erro de cálculo.
- **Rótulos na tela**: m², un, kit, barra; categorias: Vidro, Ferragem, Perfil, Acessório.

## D5. Nome único
- **Decisão**: `nome_busca` (minúsculas, sem acento, calculado em Java) único, inclusive entre inativos; a mensagem avisa que pode estar inativo.
- **Por quê**: evita duas linhas iguais na escolha do orçamento; reativar é melhor do que recadastrar. Mesma normalização da HU-05 (`java.text.Normalizer`).

## D6. Remover, inativar e a convenção de exclusão lógica
- **Decisão**: "Inativar" (`ativo = false`) sempre permitido e reversível. "Remover" apaga de fato, só sem uso; com uso, recusa (409) e oferece "Inativar". O uso vem de `VinculoMaterialVerificador` (`boolean emUso(long materialId)`), implementado por HU-11 (itens de orçamento), HU-25 (estoque) e demais que referenciem material; a violação de chave estrangeira também resulta em 409.
- **Por quê**: o critério pede oferecer inativar em vez de excluir; material nunca usado é lixo de cadastro (erro de digitação) e pode sair. Exceção justificada à exclusão lógica, igual à da HU-05; sem dado pessoal, o risco é menor, e a chave estrangeira protege qualquer referência esquecida.
- **Efeito na sincronização**: remoção física não aparece em `desde`; o app descarta os removidos pela lista de ids ativos (impacto registrado para a HU-22).

## D7. Editar categoria e unidade em material em uso
- **Decisão**: só nome e preço podem mudar quando o material está em uso.
- **Por quê**: trocar a unidade de m² para un depois de orçado alteraria o sentido dos rascunhos e do estoque.

## D8. Uso offline
- **Decisão**: a leitura offline (lista, busca e preços) vem da base local da HU-22 (`materiais`: nome, categoria, unidade, preço), necessária para a calculadora e o rascunho offline; cadastro, edição, inativação e remoção exigem conexão.
- **Por quê**: o rascunho de orçamento offline (constituição, Princípio II) precisa dos preços; editar preço offline exigiria resolução de conflito sem necessidade real (YAGNI).

## D9. Dados de exemplo
- **Decisão**: sem carga inicial na migração; script `vidro-infra/scripts/exemplo-materiais.sql` só para desenvolvimento, com os tipos de vidro do protótipo e preços fictícios.
- **Por quê**: preço fictício em produção causaria orçamento errado.

## D10. Estrutura do código
- **API**: módulo `business/materiais` (`MaterialModel`, `MaterialDTO`, `MaterialRequest`, `MaterialMapper`, `MaterialRepository`, `MaterialService`, `MaterialValidation`, `MaterialController`, `CategoriaMaterial`, `UnidadeMaterial`, `VinculoMaterialVerificador`); migração `V6_1__criar_materiais.sql`.
- **App**: rota `app/sistema/materiais`, componentes `Materiais.tsx` e `MaterialForm.tsx`; `lib/materiais/` (`api.ts`, `repositorioMateriais.ts`) e `lib/dinheiro.ts`.
