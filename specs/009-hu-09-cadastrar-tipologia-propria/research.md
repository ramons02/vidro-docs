# Pesquisa e decisões: HU-09 Cadastrar tipologia própria

## D1. Mesma tabela da biblioteca
- **Decisão**: a tipologia própria é uma linha da tabela `tipologias` criada na HU-08 com `propria = true`. A HU-09 acrescenta só um índice (`V9_1`) de nome único entre as ativas.
- **Por quê**: biblioteca, filtros e "Usar" já tratam uma lista só; evita duas tabelas. As restrições de alumínio (`ck_tipologias_propria_aluminio`) já garantem linha e descontos nas próprias.

## D2. Valores copiados da linha
- **Decisão**: a tipologia grava seus próprios trespasse e desconto (copiados da linha no formulário e editáveis). A linha continua com os valores dela.
- **Por quê**: o critério CA-3 manda preencher com os valores da linha e permitir alterar; a tipologia precisa guardar o que foi escolhido.
- **Precedência (HU-12)**: os valores da tipologia valem só com a linha da própria tipologia; ao trocar a linha no orçamento, valem os da nova linha.
- **API**: se `trespasseCm` e `descontoAlturaCm` não vierem, a API copia os da linha; se vierem, usa-os.

## D3. Prévia da lista de corte no app
- **Decisão**: função pura `listaDeCorte` em `vidro-app/src/lib/esquadria/listaCorte.ts`, com `decimal.js`, usada pela prévia (vão fixo 200 por 120 cm, quantidade 1) e reaproveitada pela HU-12. Sem endpoint de prévia.
- **Fórmulas** (iguais às da HU-12, D1): marco superior e inferior: 2 peças de L; marco lateral: 2 peças de A; ângulo 45 / 45 com meia esquadria e 90 / 90 sem; travessa: 2n peças de `round1(L / n + T)`; montante: 2n peças de `round1(A - D)`; folhas em 90 / 90.
- **Arredondamento**: 1 casa decimal, HALF_UP (53,25 vira 53,3; o arredondamento bancário daria 53,2). A medida de corte a 1 casa corresponde ao milímetro.
- **Por quê**: a prévia tem de atualizar na hora e offline (Princípio II); a constituição exige a regra testada e parametrizada (Princípio IV). O cálculo oficial no servidor é da HU-12 (`CalculoEsquadria`); os vetores de teste são os mesmos da HU-12 (V1, V3, V4, V5, V6), o que evita divergência.
- **Alternativa**: endpoint de prévia (descartada: não funciona offline e adiciona latência).

## D4. Edição e exclusão
- **Decisão**: sem edição de tipologia salva (fora do escopo e YAGNI); "Excluir" faz exclusão lógica (`ativo = false`), só para próprias.
- **Por quê**: a HU pede só cadastrar e excluir; orçamentos usam snapshot (HU-12, FR-010), então excluir não os afeta.

## D5. Nome único
- **Decisão**: índice único parcial em `lower(nome)` onde `ativo = true`, valendo para próprias e biblioteca.
- **Por quê**: evita duas opções iguais na escolha do orçamento; nomes de tipologias excluídas ficam livres.

## D6. Offline
- **Decisão**: formulário e prévia usam as linhas do armazém `linhas` do banco offline (HU-22); salvar e excluir exigem conexão; após sucesso, o app grava a tipologia no armazém `tipologias`.
- **Por quê**: o escopo offline da constituição é calculadora, clientes e rascunho; cadastro de biblioteca é trabalho de escritório e evita conflito de sincronização.

## D7. Segurança
- **Decisão**: o `TipologiaController` (criado na HU-08) ganha `POST` e `DELETE`, com a mesma `@PreAuthorize("hasRole('ADMIN')")` na classe. O campo `propria` nunca vem do cliente; a API sempre grava `true`.
- **Por quê**: Princípio V; impede criar entrada "de biblioteca" pela API.

## D8. Estrutura do código
- **API**: acréscimos em `business/tipologias` (`TipologiaRequest`, `TipologiaValidation`, métodos de `TipologiaService` e `TipologiaController`); Flyway `V9_1`.
- **App**: `vidro-app/src/components/tipologias/FormularioTipologia.tsx` e `PreviaListaCorte.tsx`; `src/lib/esquadria/listaCorte.ts`; confirmação de exclusão em `ConfirmarExclusao.tsx`.
