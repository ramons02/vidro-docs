# Pesquisa e decisões: HU-08 Consultar a biblioteca de tipologias

## D1. Quem cria a tabela de tipologias
- **Decisão**: a HU-08 cria `tipologias` completa (`V8_1`), com todas as colunas que a HU-09 usa para as próprias (linha, trespasse, desconto, meia esquadria), e carrega a amostra (`V8_2`).
- **Por quê**: a HU-09 depende da HU-08 (número maior), então a tabela deve existir antes; assim a HU-09 não precisa alterar colunas e a regra "alumínio de biblioteca usa os valores da linha, alumínio próprio guarda os seus" fica clara.
- **Alternativa**: tabelas separadas para biblioteca e próprias (descartada: duplica listagem, filtros e `Usar`).

## D2. Alumínio da biblioteca e alumínio próprio
- **Decisão**: na biblioteca, `linha_aluminio_id`, `trespasse_cm` e `desconto_altura_cm` ficam nulos (usa a linha escolhida no orçamento) e `meia_esquadria` é verdadeiro. Na tipologia própria de alumínio, esses campos são preenchidos (HU-09).
- **Por quê**: o `ESBOCO.md` diz que, no orçamento, o usuário escolhe tipologia e linha; e a HU-09 define descontos próprios da tipologia.
- **Regra de cálculo (HU-12, D3 da spec 012)**: trespasse e desconto da tipologia só valem quando a linha do item é a linha cadastrada na tipologia; com outra linha, ou com tipologia de biblioteca (campos nulos), valem os da linha. Número de folhas e meia esquadria sempre vêm da tipologia.

## D3. Filtros no aparelho
- **Decisão**: a API devolve a lista completa de tipologias ativas e o app filtra localmente.
- **Por quê**: poucas dezenas ou centenas de registros (meta de 50 linhas de esquadria mais vidros); evita chamadas a cada toque e serve o uso offline (Princípio II).
- **Alternativa**: filtros no servidor (descartada: sem benefício, quebra o offline).

## D4. Desenho
- **Decisão**: SVG gerado no app a partir de `modelo` e `folhas`, portado de `Desenho` do protótipo e estendido para até 8 folhas.
- **Por quê**: sem armazenar imagens, funciona offline e se atualiza na hora na HU-09.

## D5. Amostra e meta de 50
- **Decisão**: a migração `V8_2` traz 12 tipologias; a meta de 50 ou mais linhas de esquadria cresce com novas migrações de dados.
- **Por quê**: a HU pede uma amostra inicial e trata a meta como objetivo do esboço; as medidas de cada fabricante vêm dos donos (Princípio VI).

## D6. Navegação do "Usar"
- **Decisão**: `/sistema/orcamentos/novo?tipologia=<id>`, com categoria `ALUMINIO` abrindo o item de esquadria (HU-12) e as demais o item de vidro (HU-11). Offline, o rascunho é local.
- **Por quê**: contrato simples entre as telas sem acoplar o código das HU.

## D7. Segurança e uso offline
- **Decisão**: controlador somente de leitura com `@PreAuthorize("hasRole('ADMIN')")` na classe; leitura offline pelos armazéns `tipologias` e `linhas` do banco `vidro-offline` da HU-22 (adaptador `lib/tipologias/cache.ts`).
- **Requisito para a HU-22**: a base de sincronização (`GET /api/sincronizacao/base`) lista hoje `tipologias` só com `id`, `nome` e `folhas`; para a biblioteca offline ela deve levar todos os campos do `TipologiaDTO` (categoria, modelo, própria, linha, trespasse, desconto, meia esquadria).
- **Por quê**: Princípios II e V; tipologias não têm dado pessoal.

## D8. Estrutura do código
- **API**: módulo `business/tipologias` estendendo o `core/`, SQL com `JdbcTemplate`, Flyway `V8_1` e `V8_2`.
- **App**: `vidro-app/src/app/sistema/tipologias`, componentes em `src/components/tipologias`, cache em `src/lib/tipologias`.
