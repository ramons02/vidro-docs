# Pesquisa e decisões: HU-18 Guia do instalador e do cliente

## D1. Onde guardar o progresso
- **Decisão**: tabela `guia_etapas`, uma linha por etapa e por orçamento, criada na primeira abertura a partir de um modelo padrão do código, com texto copiado para a linha.
- **Por quê**: a HU pede "progresso salvo no orçamento"; copiar o texto mantém o histórico mesmo que o modelo mude no futuro. Sem tabela de modelos (YAGNI).
- **Alternativas**: coluna JSON no orçamento (descartada: consulta e contador menos claros); modelos editáveis (fora do escopo).

## D2. Criação sem duplicar
- **Decisão**: `GET /api/guia-obra/{orcamentoId}` cria as etapas se não existirem, numa transação, com `UNIQUE (orcamento_id, lista, ordem)`; em corrida, a segunda criação é ignorada (`ON CONFLICT DO NOTHING`) e as linhas são relidas.
- **Por quê**: evita um passo extra "iniciar guia" na tela e garante que a abertura simultânea não duplica.

## D3. Marcar etapa
- **Decisão**: `PUT` com o valor desejado (`concluida: true` ou `false`), em vez de alternar (toggle).
- **Por quê**: idempotente; duplo toque ou nova tentativa não inverte o estado por engano.

## D4. Modelo para orçamento só com vidro
- **Decisão**: a lista do instalador usa o modelo de esquadria (sete etapas da HU) se o orçamento tem ao menos um item de esquadria; caso contrário, um modelo de quatro etapas de vidro. A escolha vale na criação.
- **Por quê**: etapas como "cortar o marco em 45°" não fazem sentido numa obra só de vidro; confirmar cada uma como concluída seria ruído. Mais simples que modelos por tipologia.

## D5. Assinatura de entrega
- **Decisão**: tabela `entregas_obra` (uma por orçamento) com a imagem PNG (`BYTEA`, até 200 KB), `assinado_em` e `usuario_id`. O app envia a imagem em base64 e a API valida o formato PNG pelos bytes iniciais e o tamanho.
- **Por quê**: o `ESBOCO.md` prevê assinatura com imagem, data e hora. A HU-14 guarda a assinatura da proposta em `assinaturas_proposta` (única por orçamento, imutável por gatilho, com IP e aparelho) e entrega o componente `AssinaturaCampo`; aqui reutiliza-se o componente e guarda-se numa tabela própria, porque aquela é específica da proposta e tem colunas que não se aplicam à entrega.
- **Exigir etapas concluídas**: a API recusa a assinatura se alguma etapa estiver pendente, para a entrega ser de fato conferida.

## D6. Encerrar a obra (pendência da HU)
- **Decisão**: a assinatura de entrega marca a obra como "Concluída" para o financeiro (HU-19 lê `entregas_obra`), mas os lançamentos e recebimentos continuam permitidos até quitar o saldo.
- **Por quê**: é comum receber o saldo na entrega ou depois; bloquear lançamentos impediria registrar o pagamento. Concluir apenas muda a situação e o indicador "obras em andamento" da tela Início (HU-23).

## D7. Uso offline
- **Decisão**: marcar etapas e assinar exigem conexão.
- **Por quê**: a HU-22 limita o uso offline a calculadora, clientes e rascunho de orçamento, e resolver conflitos de marcação entre aparelhos não compensa para poucos usuários. A marca volta ao estado anterior com aviso se falhar.

## D8. Estrutura do código
- **API**: módulo `business/guiaobra` com `GuiaObraController`, `GuiaObraService`, `ModeloGuia` (textos), repositórios `JdbcTemplate`; `@PreAuthorize("hasRole('ADMIN')")` na classe; não estende `GenericController` (rotas derivadas do orçamento).
- **App**: aba em `vidro-app/src/components/relatorio/GuiaObra.tsx`, `Checklist.tsx` (porte do protótipo) e reutilização de `AssinaturaCampo` da HU-14.
