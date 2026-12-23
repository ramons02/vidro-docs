# Pesquisa e decisões: HU-25 Controlar o estoque

## D1. Saída manual ou automática
- **Decisão**: saída lançada manualmente. A baixa automática pelo plano de corte aprovado fica fora desta entrega.
- **Por quê**: o plano de corte trabalha com barras inteiras e sobras que voltam à prateleira; baixar sozinho exigiria reserva, devolução de sobra e correção quando o orçamento muda. Para uma vidraçaria com dois usuários, o lançamento manual é mais simples e seguro (constituição I, YAGNI).
- **Alternativa**: baixa automática ao aprovar (descartada por ora).

## D2. Item de estoque ligado ao material
- **Decisão**: tabela `estoque_itens` com `material_id` único referenciando `materiais` (HU-06). Nome, unidade e fornecedor vêm do material.
- **Por quê**: evita duplicar cadastro e mantém a lista de compras (HU-26) casando estoque e material pelo mesmo identificador.

## D3. Quantidades exatas e sem negativo
- **Decisão**: `NUMERIC(14,3)` no banco e `BigDecimal` na API; `CHECK (quantidade >= 0)`. Em `m²` até 3 casas; em `un`, `kit` e `barra` só inteiros (validado na API e no app).
- **Por quê**: constituição IV (decimal exato) e CA-4 (não negativar). A restrição no banco é a última barreira.

## D4. Saída sem condição de corrida
- **Decisão**: a atualização do saldo é uma única instrução SQL condicional dentro de transação: `UPDATE estoque_itens SET quantidade = quantidade - :q WHERE id = :id AND quantidade >= :q RETURNING quantidade`. Zero linhas atualizadas significa saldo insuficiente (422). Entrada usa `quantidade = quantidade + :q`. O movimento é inserido na mesma transação com o saldo retornado.
- **Por quê**: ler, calcular e gravar em passos separados permitiria duas saídas simultâneas negativarem o item.

## D5. Movimentos imutáveis
- **Decisão**: sem edição nem exclusão de movimentos; correção por movimento contrário com observação.
- **Por quê**: preserva a trilha de auditoria e simplifica o cálculo do saldo (SC-004). O campo `ativo` do `BaseModel` fica sempre verdadeiro nos movimentos.

## D6. Regra de "Baixo"
- **Decisão**: baixo quando `quantidade_minima > 0` e `quantidade <= quantidade_minima`. Mínimo 0 significa "sem alerta".
- **Por quê**: sem isso, todo item novo (quantidade 0, mínimo 0) apareceria como Baixo e poluiria o aviso.
- O campo calculado `baixo` é devolvido pela API (também na consulta de resumo), para o app não reimplementar a regra.

## D7. Uso offline
- **Decisão**: o estoque exige conexão e fica fora da fila de sincronização. A tela offline mostra o aviso e desabilita as ações.
- **Por quê**: a constituição só exige offline para calculadora, clientes e rascunho de orçamento. Movimentos offline gerariam conflito de saldo ao sincronizar (duas pessoas baixando o mesmo item).
- O service worker NÃO guarda em cache as respostas de `/api/estoque`.

## D8. Estrutura do código
- **API**: módulo `business/estoque` com `EstoqueItemModel` e `EstoqueMovimentoModel` estendendo `BaseModel`, `EstoqueController` estendendo `GenericController`, SQL por `JdbcTemplate`, Flyway `V25_1` e `V25_2`.
- **App**: Next.js App Router, rota `/sistema/estoque`, porte da tela `Estoque` do protótipo (`components/Screens2.tsx`), trocando os botões de mais e menos por formulário de quantidade.
- **Segurança**: `@PreAuthorize("hasRole('ADMIN')")` na classe e `PerfilHerdadoConfig` cobrindo rotas herdadas (D3 da HU-01).

## D9. Fornecedor na lista
- **Decisão**: a lista mostra o nome do fornecedor do material (HU-21) quando houver, por junção com `fornecedores`.
- **Por quê**: a HU depende da HU-21 e o fornecedor orienta a compra; sem novo campo na tabela de estoque.
