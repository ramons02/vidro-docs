# Pesquisa e decisões: HU-16 Projeto para têmpera

## D1. Onde guardar as folgas de vidro
- **Decisão**: duas colunas novas em `linhas_aluminio` (`desconto_vidro_largura_cm`, `desconto_vidro_altura_cm`), `NUMERIC(5,1)`, nulas até serem informadas, com `CHECK >= 0`.
- **Por quê**: a folga depende da linha e do fabricante (HU-16, regra de negócio), a constituição pede parametrização por linha e a tela de configuração já existe na HU-07. Colunas nulas evitam gerar medida de vidro com folga zero por esquecimento.
- **Cópia por item**: como a HU-07 (critério 4) e a HU-12 (FR-010) impedem que mudança de linha altere orçamento aprovado, as folgas de vidro são copiadas para `projeto_tempera_itens` na primeira abertura em que existirem; depois só mudam pela ação "Atualizar folgas da linha", bloqueada após o primeiro envio.
- **Alternativas**: tabela própria por linha e tipologia (descartada: YAGNI, a HU pede só por linha); constantes no código (proibido pela constituição IV).

## D2. Fórmula do vidro
- **Decisão**: `larguraVidro = (vão.largura / nFolhas + trespasse) - descontoVidroLargura`; `alturaVidro = (vão.altura - descontoAltura) - descontoVidroAltura`; `quantidade = nFolhas x quantidadeDoItem`. Número de folhas, trespasse e desconto de altura vêm do snapshot em `orcamento_itens_esquadria` (HU-12), passados ao `CalculoEsquadria`; vão e quantidade vêm de `orcamento_itens`.
- **Arredondamento**: `BigDecimal`, divisão com escala 6 `HALF_UP`, arredondamento final da medida a 1 casa `HALF_UP`. Como as folgas têm uma casa decimal, arredondar no fim ou subtrair da folha já arredondada dá o mesmo resultado, então o vidro nunca diverge da folha mostrada no plano de corte (HU-17).
- **Referência**: protótipo `Screens2.tsx` usa folha menos 6 e menos 7 (ilustrativos). Exemplo do teste: vão 200 x 120, 4 folhas, trespasse 3, desconto de altura 4, folgas 6 e 7: folha 53 x 116, vidro 47 x 109, 4 peças, área 2,0492 m² (exibida 2,05).

## D3. Quais vidros entram
- **Decisão**: itens de vidro avulso e vidros de esquadria cujo material tem `temperado = true`. Vidro comum e espelho ficam fora e viram aviso.
- **Por quê**: a beneficiadora só trata vidro temperado; mandar comum geraria pedido errado.

## D4. Lapidação e furos
- **Decisão**: tabela `projeto_tempera_itens`, uma linha por item de vidro temperado (criada na primeira abertura ou ao salvar), com lapidação (`RETA`, `POLIDA`, `BISOTE`), furos, diâmetro e as folgas de vidro guardadas. A lista é montada a cada abertura dos itens do orçamento e junta os dados dessa tabela; sem linha, vale o padrão (Reta, sem furos).
- **Por quê**: os itens do orçamento (HU-11 e HU-12) não têm esses campos; guardar à parte evita mexer no orçamento congelado. A lista em si não é guardada (CA-4).

## D5. Fornecedor
- **Decisão**: o fornecedor é o do material de vidro (`materiais.fornecedor_id`, HU-21, critério 3). O PDF é por fornecedor.
- **Por quê**: HU-21 diz que o fornecedor é usado no projeto para têmpera; evita escolher manualmente a cada envio.
- **Dependência de migração**: a coluna `fornecedor_id` e a chave estrangeira em `materiais` nascem na HU-21, que também acrescenta `fk_envios_tempera_fornecedor` (conferido na spec dela); esta HU só lê.

## D6. PDF e WhatsApp
- **Decisão**: a API gera o PDF com Apache PDFBox 3 (mesma biblioteca e visual da proposta, HU-13) e devolve o binário; o app baixa ou compartilha o arquivo (Web Share API com arquivo quando existir) e, no WhatsApp, abre `https://wa.me/<telefone>` com a mensagem pronta quando o aparelho não aceitar anexo. O registro do envio é uma segunda chamada, feita depois que o app concluir a entrega.
- **Por quê**: a API não precisa guardar arquivo nem criar link público (diferente da proposta, que vai ao cliente final); a beneficiadora recebe o arquivo. Integração prevista é link, sem API paga de WhatsApp.

## D7. Uso offline
- **Decisão**: a aba e o envio exigem conexão (a HU-22 não inclui produção no uso offline). Sem rede, aviso claro e o formulário de lapidação mantém o que foi digitado até a conexão voltar.

## D8. Atributos do vidro no cadastro de materiais
- **Decisão**: `materiais` ganha `espessura_mm` e `temperado` (migração V16_1), editados no formulário de materiais da HU-06 só para a categoria Vidro. Os valores usados são os atuais do material (o item do orçamento guarda só o nome e o preço do vidro).
- **Por quê**: a HU-06 não tem esses dados e a HU-16 precisa deles para a espessura e para separar o vidro que vai à têmpera.

## D9. Estrutura do código
- **API**: módulo `business/projetotempera` com `ProjetoTemperaController`, `ProjetoTemperaService`, `CalculoVidroService` (cálculo puro, sem acesso a banco, fácil de testar), `ProjetoTemperaPdf`, repositórios com `JdbcTemplate`. Não estende `GenericController` (rota derivada de orçamento); `@PreAuthorize("hasRole('ADMIN')")` na classe.
- **App**: aba dentro do relatório do orçamento Aprovado, em `vidro-app/src/components/relatorio/ProjetoTempera.tsx`.
