# Pesquisa e decisões: HU-26 Gerar a lista de compras por fornecedor

## D1. Lista calculada, sem tabela
- **Decisão**: a lista não é gravada. É calculada a cada abertura a partir do plano de corte (HU-17), do projeto para têmpera (HU-16), dos itens do orçamento e do estoque (HU-25).
- **Por quê**: os dados de origem já existem e mudam (preço, estoque, orçamento); guardar uma cópia criaria divergência (constituição I, YAGNI). Sem tabela, não há migração nem chave estrangeira a vigiar.
- **Alternativa**: gravar uma "versão da lista" para histórico (descartada: sem necessidade declarada).

## D2. Fontes por interfaces de consulta
- **Decisão**: o módulo `business/listacompras` define interfaces de consulta em `fonte/` e as implementa por adaptadores que chamam os serviços de cada módulo:
  - `PlanoCorteConsulta`: barras de 6 m por perfil de um orçamento (HU-17);
  - `ProjetoTemperaConsulta`: área em m² por vidro de um orçamento (HU-16);
  - `ItensMaterialConsulta`: ferragens e acessórios com quantidade (HU-11 e HU-12);
  - `OrcamentoConsulta`: número e situação do orçamento (HU-15);
  - `EstoqueConsulta`: quantidade em estoque por material (HU-25).
  Todas devolvem `NecessidadeMaterial(materialId opcional, nome, unidade, quantidade)`.
- **Por quê**: isola a lista de compras do formato interno das outras HU e permite testar com dados simulados.
- **Risco**: as specs dessas HU podem expor outro formato; os adaptadores absorvem a diferença (ver `analise.md`).

## D3. Preço e arredondamento
- **Decisão**: preço unitário do cadastro de materiais no momento da geração; subtotal = a comprar vezes preço, `RoundingMode.HALF_UP` em 2 casas; quantidade de vidro em m² arredondada para cima (`CEILING`) em 2 casas; barras inteiras.
- **Por quê**: constituição IV (decimal exato, arredondamento definido). Arredondar o vidro para cima evita comprar a menos. O preço de compra de hoje é o que importa para comprar, diferente da regra da HU-06 que congela o preço de venda em orçamento enviado.

## D4. Abatimento do estoque
- **Decisão**: ligado por padrão, com chave para desligar; `a comprar = max(necessário - em estoque, 0)`; sem reserva entre orçamentos.
- **Por quê**: resolve o item "abater do estoque" da HU com o mínimo: usa só o saldo atual. Reservar material por obra exigiria nova tabela e regras de liberação (fora do escopo).
- **Risco aceito**: dois orçamentos aprovados podem contar o mesmo saldo; a tela avisa.

## D5. Biblioteca de planilha
- **Decisão**: `org.dhatim:fastexcel` (escrita de .xlsx) e `fastexcel-reader` apenas em teste, para ler o arquivo e comparar com a tela.
- **Por quê**: leve, sem a dependência pesada do Apache POI, e suficiente para uma planilha simples. Valores gravados como número, com formato de moeda e de quantidade.
- **Alternativa**: Apache POI (descartada por peso; pode ser trocada sem mudar o contrato).

## D6. Exportação e privacidade
- **Decisão**: o arquivo é gerado na hora e devolvido na resposta (`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`); nenhum arquivo fica no servidor. Nome: `lista-compras-orcamento-0144.xlsx`. O arquivo e a tela não trazem nome, telefone ou endereço do cliente.
- **Por quê**: o arquivo costuma ser encaminhado a fornecedores; LGPD pede coletar e expor só o necessário (constituição V). Sem arquivo guardado, não há o que vazar nem recuperar.
- No app, o download usa `fetch` com o token e grava o arquivo no aparelho (o link direto não levaria o cabeçalho de autorização).

## D7. Uso offline
- **Decisão**: exige conexão; sem cache de `/api/lista-compras` no service worker.
- **Por quê**: depende de dados do servidor (plano, estoque, preços) e a constituição só exige offline para a visita técnica.

## D8. Estrutura do código
- **API**: módulo `business/listacompras` (Controller, Service, Calculo, ExcelExportService, DTOs, `fonte/`), rota `/api/lista-compras`, `@PreAuthorize("hasRole('ADMIN')")` na classe.
- **App**: Next.js App Router, rota `/sistema/compras`, porte da tela `Compras` do protótipo, com seletor de orçamento aprovado.
- O módulo é de consulta e não estende `GenericService` (não há `Model` próprio); segue o restante do core: `ApiResponse`, `GlobalExceptionHandler`, segurança e `JdbcTemplate` nas consultas de apoio.
