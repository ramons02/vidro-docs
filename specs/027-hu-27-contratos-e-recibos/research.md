# Pesquisa e decisões: HU-27 Gerar contratos e recibos

## D1. Modelo de contrato editável com versões
- **Decisão**: tabela `modelos_contrato` com uma versão vigente (`ativo = true`). Salvar uma edição insere nova versão e inativa a anterior, na mesma transação.
- **Por quê**: o CA-5 pede que os próximos contratos usem o texto novo; versões evitam apagar o histórico e deixam saber de qual modelo veio cada contrato.
- **Alternativa**: editar a linha única no lugar (descartada: perderia a origem dos contratos antigos).

## D2. Contrato guarda o texto preenchido
- **Decisão**: o contrato grava o texto final (com os campos substituídos), os valores e os parâmetros usados.
- **Por quê**: o documento assinado em papel precisa poder ser regerado igual meses depois, mesmo que o modelo, o preço ou o cliente mudem. Também evita refazer a substituição de campos a cada PDF.

## D3. Campos do modelo
- **Decisão**: campos entre chaves duplas, lista fechada (FR-011), substituídos por função pura testável (`ContratoRenderizador`). Campo desconhecido é recusado ao salvar o modelo.
- **Por quê**: texto livre sem erro de digitação em campo; a lista cobre os dados exigidos pela HU (contratada, contratante, objeto, valor, prazo, garantia) mais entrada, restante e data.
- Sem valor por extenso (YAGNI).

## D4. Valores padrão e parcelamento
- **Decisão**: 50% de entrada, 15 dias úteis e 12 meses entram como valores padrão do modelo inicial, editáveis no modelo e ao gerar. Entrada = total vezes o percentual (`HALF_UP`, 2 casas); restante = total menos entrada.
- **Por quê**: a HU declara os números como exemplos; deixá-los configuráveis evita decisão de negócio fixa no código. O restante por subtração mantém a soma exata (constituição IV).

## D5. Revisão jurídica do modelo
- **Decisão**: o sistema entrega um modelo de exemplo com as quatro cláusulas do protótipo, avisa na tela de edição até o administrador salvá-lo pela primeira vez, e não inventa documento da empresa, foro, multa nem penalidades. A revisão por advogado fica com os donos e não bloqueia o sistema.
- **Por quê**: texto jurídico real é decisão deles; bloquear o uso atrasaria sem ganho técnico. O aviso reduz o risco de usar o exemplo sem ler.

## D6. Recibo
- **Decisão**: recibo numerado por sequência do banco (`recibos_numero_seq`), com cliente (nome gravado no momento), valor, data, referência e orçamento. Sem edição; cancelamento por exclusão lógica; a soma dos recibos ativos não passa do valor do orçamento, verificada dentro de uma transação com trava por orçamento (`pg_advisory_xact_lock`).
- **Por quê**: comprovante não pode mudar depois de entregue; a trava evita dois recibos simultâneos estourarem o valor.
- **Sem lançamento automático no financeiro (HU-19)**: o recibo é comprovante; lançar a receita continua sendo ato do financeiro, evitando receita contada duas vezes.

## D7. PDF
- **Decisão**: reutilizar o gerador de PDF e a logo da HU-13 (proposta). Se a HU-13 ainda não expuser um componente de documento genérico, extrair o mínimo para `core/pdf` (cabeçalho com logo, título, parágrafos, rodapé). Documento gerado sob demanda a partir do registro, enviado na resposta, nunca guardado em disco.
- **Por quê**: mesma identidade visual da proposta; sem arquivo guardado, sem segredo de dados de cliente no servidor e coerente com a decisão de não ter backup.
- Biblioteca de leitura de PDF (PDFBox) apenas em teste, para conferir o texto.

## D8. WhatsApp
- **Decisão**: no app, usar o compartilhamento do aparelho (`navigator.share` com arquivo PDF) quando houver suporte; senão, baixar o PDF e abrir `https://wa.me/55<telefone>?text=<mensagem>` para o administrador anexar. O telefone é lido do cliente na hora, normalizado só com dígitos.
- **Por quê**: não cria link público do documento (que exigiria token e exposição de dados de cliente) e é coerente com a escolha da HU-13 por link do WhatsApp (suposição, ver `analise.md`).
- **Risco**: sem a API oficial não há confirmação de entrega; aceito.

## D9. Uso offline
- **Decisão**: exige conexão (gerar, PDF e envio). Sem cache de `/api/contratos` e `/api/recibos` no service worker.
- **Por quê**: a constituição só exige offline para a visita técnica e o envio de documentos exige conexão.

## D10. Estrutura do código
- **API**: módulos `business/contratos` (modelo e contrato) e `business/recibos`, estendendo `BaseModel`, `GenericService` e `GenericController`; SQL por `JdbcTemplate`; Flyway `V27_1`, `V27_2`, `V27_3`; `@PreAuthorize("hasRole('ADMIN')")` em cada controlador.
- **App**: Next.js App Router, rota `/sistema/documentos` (tela `doc` do protótipo) com abas Contrato e Recibo e a edição do modelo.
