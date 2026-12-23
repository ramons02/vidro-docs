# Pesquisa e decisões: HU-07 Configurar linhas de alumínio

## D1. Onde ficam os parâmetros da linha
- **Decisão**: tabela própria `linhas_aluminio`, com uma linha por perfil e colunas `preco_metro`, `trespasse_cm` e `desconto_altura_cm`.
- **Por quê**: a constituição (Princípio IV) exige descontos parametrizados por linha, nunca fixos no código; o `ESBOCO.md` já prevê `perfil_linha (nome, preço/m)`.
- **Alternativas**: arquivo de configuração (descartado: os donos precisam editar pela tela); um desconto por peça (descartado: YAGNI, o protótipo usa um trespasse e um desconto de altura por linha).

## D2. Tipos numéricos
- **Decisão**: `NUMERIC(7,2)` para o preço, `NUMERIC(4,1)` para trespasse e desconto, e `BigDecimal` na API. Preço com até 2 casas; medidas com até 1 casa (meio centímetro e décimos de centímetro).
- **JSON**: valores decimais como string com ponto (`"38.00"`), o mesmo formato da HU-11 e da base de sincronização da HU-22, para o app não usar ponto flutuante.
- **Por quê**: valor monetário exato (Princípio IV); a API recusa casas a mais em vez de arredondar em silêncio, para que ninguém grave um valor diferente do digitado.
- **Arredondamento**: não há arredondamento nesta HU; o que passa da escala é rejeitado. O arredondamento dos cálculos que usam estes valores é definido nas HU-09 e HU-12.

## D3. Nome único
- **Decisão**: índice único em `lower(nome)` na tabela inteira, inclusive linhas inativas.
- **Por quê**: evita duas linhas com o mesmo nome nas seleções; reaproveitar o nome de uma linha inativa é resolvido reativando-a.

## D4. Remover é inativar
- **Decisão**: a API não expõe exclusão; "Remover" no app abre a confirmação de inativação. O estado `ativo` do `BaseModel` é o único controle (exclusão lógica).
- **Por quê**: o critério CA-5 pede oferecer inativar quando a linha está em uso, e o uso real só pode ser consultado depois das HU-09 e HU-12 existirem (tabelas de numeração maior). Inativar sempre é seguro e mais simples que checar o uso.
- **Risco**: nenhum; nada depende de exclusão física.

## D5. Congelamento de valores nos orçamentos
- **Decisão**: a linha não tem histórico. O orçamento (HU-12) copia trespasse, desconto e preço por metro no item no momento do envio (HU-13), e o rascunho usa sempre os valores atuais.
- **Por quê**: CA-4 pede que enviados e aprovados não mudem; copiar no envio é a forma mais simples, sem versionar a linha.
- **Efeito nesta HU**: devolver a data da última alteração (`dataHoraAtualizacao`) e documentar a regra no contrato.

## D6. Segurança da API
- **Decisão**: `@PreAuthorize("hasRole('ADMIN')")` na classe do controlador e o controlador entra em `ControllersProtegidosTest` (sem rotas públicas novas). O `PerfilHerdadoConfig` criado na HU-01 cobre as rotas herdadas.
- **Por quê**: Princípio V e convenção de arquitetura.

## D7. Uso offline
- **Decisão**: o app lê as linhas ativas pela API e, sem rede, pelo armazém `linhas` do banco `vidro-offline` definido na HU-22 (a base completa é baixada pela sincronização da HU-22); a HU-07 entrega o adaptador de leitura `lib/linhas/cache.ts` sobre esse armazém. Consulta funciona offline, alteração exige conexão.
- **Por quê**: Princípio II; o rascunho de esquadria na visita técnica (HU-12) e a prévia da tipologia (HU-09) precisam das linhas sem rede. As linhas não contêm dado pessoal.

## D8. Estrutura do código
- **API**: módulo `business/linhasaluminio` estendendo o `core/` (`BaseModel`, `GenericService`, `GenericController`, `ApiResponse`), SQL com `JdbcTemplate`, Flyway `V7_1`.
- **App**: tela `vidro-app/src/app/sistema/linhas-aluminio`, ligada ao menu "Mais"; sem protótipo desta tela, o formulário segue o padrão visual dos cartões e campos do protótipo (`prototipo/components/Screens2.tsx`, seção de descontos da tipologia).
