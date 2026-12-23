# Pesquisa e decisões: HU-17 Plano de corte

## D1. Algoritmo de encaixe
- **Decisão**: first-fit decrescente (FFD) por grupo de perfil e cor, igual ao protótipo (`planoDeCorte` em `prototipo/lib/data.ts`), com a perda de serra incluída.
- **Por quê**: simples, determinístico e com resultado próximo do ótimo; o ótimo exato (empacotamento de barras) não compensa para poucas peças por obra.
- **Passos**: (1) expandir cada linha de corte da HU-12 em peças unitárias pela quantidade da linha (que já é total, HU-12 D6); (2) ordenar por medida decrescente com desempate pela ordem original; (3) para cada peça, procurar a primeira barra em que `uso + serra + medida <= barra` (barra vazia: `medida <= barra`); (4) se nenhuma serve, abrir barra nova.
- **Alternativas**: best-fit decrescente (descartada: ganho irrelevante e menos previsível); otimização entre obras (fora do escopo da HU).

## D2. Perda de serra
- **Decisão**: 0,3 cm (3 mm) entre peças consecutivas na mesma barra, ou seja, `uso = soma das medidas + serra x (n - 1)`. A sobra é `barra - uso`.
- **Por quê**: o corte que separa a última peça da sobra cai dentro da sobra; o que consome material é o corte entre duas peças. Valor de lâmina comum de serralheria; é parâmetro, não constante.
- **Exemplo**: 5 montantes de 116 cm: 580 + 4 x 0,3 = 581,2 cm, sobra 18,8 cm. Duas peças de 200 cm ocupam 400,3 cm; duas de 300 cm somam 600,3 cm e, por isso, não cabem juntas em uma barra de 600 cm.

## D3. Parâmetros
- **Decisão**: tabela de uma linha `parametros_producao` com `comprimento_barra_cm` e `perda_serra_cm`; rotas `GET` e `PUT /api/parametros-producao`; cartão "Parâmetros de corte" na aba.
- **Por quê**: a constituição proíbe parâmetro fixo no código; arquivo de propriedades exigiria acesso ao servidor pelos donos.
- **Alternativa**: perda de serra por linha de perfil (descartada: depende da lâmina da serralheria, não da linha).

## D4. Peças e perfis
- **Decisão**: a lista de corte por item vem da tabela `orcamento_item_cortes` da HU-12 (colunas `peca`, `perfil`, `quantidade` total, `medida_cm`, `angulo_graus` 45 ou 90, só `ativo`), ligada ao item de esquadria ativo (`orcamento_itens_esquadria`: `linha_nome`, `trespasse_cm`, `desconto_altura_cm`, `cor_nome`). O perfil já traz a linha (por exemplo "Marco Suprema 25"). O grupo do plano é `perfil + cor`; o ângulo é exibido como "45° / 45°" ou "90° / 90°".
- **Por quê**: barras de cores diferentes não se misturam; a regra de corte já está testada e congelada na HU-12, então o plano nunca diverge do que foi orçado.

## D5. Peça maior que a barra
- **Decisão**: não é encaixada, aparece em `pecasForaDaBarra` com aviso e bloqueia o envio.
- **Por quê**: abrir uma barra "estourada" esconderia o problema; é preciso rever o vão ou emendar o perfil.

## D6. Quando o plano existe
- **Decisão**: só orçamento Aprovado com esquadria; sempre recalculado, nunca guardado.
- **Por quê**: o relatório com as quatro abas só existe no orçamento Aprovado (HU-15, critério 6) e, em Rascunho, as medidas ainda mudam; guardar o plano criaria cópia que diverge do orçamento.

## D7. PDF e envio
- **Decisão**: igual à HU-16: a API gera o PDF com Apache PDFBox 3 (HU-13), o aparelho baixa ou compartilha, o envio é registrado numa segunda chamada. Tabela própria `envios_plano_corte`.
- **Por quê**: sem armazenamento de arquivos e sem integração paga.

## D8. Uso offline
- **Decisão**: a aba e o envio exigem conexão (produção fora do escopo offline da HU-22).

## D9. Estrutura do código
- **API**: módulo `business/planocorte` com `PlanoCorteController`, `PlanoCorteService`, `EncaixeBarrasService` (algoritmo puro, sem banco), `PlanoCortePdf`, `ParametrosProducaoController`, `ParametrosProducaoService`, repositórios `JdbcTemplate`. `@PreAuthorize("hasRole('ADMIN')")` em cada controlador.
- **App**: `vidro-app/src/components/relatorio/PlanoCorte.tsx`, com o desenho de barra do protótipo (`Screens2.tsx`, aba `corte`).
