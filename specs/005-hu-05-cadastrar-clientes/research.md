# Pesquisa e decisões: HU-05 Cadastrar clientes

## D1. Dados do cliente (LGPD)
- **Decisão**: nome (obrigatório), telefone, e-mail, endereço e cidade, todos opcionais exceto o nome. Sem CPF, CNPJ, data de nascimento nem outro dado.
- **Por quê**: é o que o critério de aceite lista; coletar só o necessário (constituição, Princípio V).

## D2. Telefone
- **Decisão**: guardado só com dígitos, 10 (fixo) ou 11 (celular), com DDD, na coluna `telefone`; formatado na exibição. O link do WhatsApp usa `55` mais os dígitos.
- **Por quê**: facilita busca por número e o link `wa.me`; simplicidade. Telefone internacional fica fora (empresa local).

## D3. Busca sem acento e sem caixa
- **Decisão**: coluna `nome_busca` (nome em minúsculas e sem acento, calculada em Java com `java.text.Normalizer`); a busca normaliza o termo do mesmo jeito. Busca numérica procura em `telefone`. No app, a mesma função (`normalizarBusca`) filtra a base local.
- **Por quê**: evita a extensão `unaccent` do PostgreSQL (precisa de privilégio) e garante a mesma regra online e offline; testes com os mesmos casos nos dois lados.

## D4. Duplicidade
- **Decisão**: nenhuma duplicidade bloqueada (nome ou telefone repetidos são permitidos).
- **Por quê**: famílias compartilham telefone e há homônimos; bloquear atrapalharia a visita (YAGNI).

## D5. Remover, desativar e a convenção de exclusão lógica
- **Decisão**: "Remover" apaga a linha de fato, só se nenhum módulo indicar vínculo; com vínculo, recusa (409) e oferece "Desativar" (`ativo = false`). Desativado some da lista padrão e da escolha de cliente; o histórico fica.
- **Exceção justificada à exclusão lógica da arquitetura**: apagar de fato é a única forma de atender o direito de eliminação de dado coletado por engano (LGPD) sem deixar a linha oculta no banco; só é permitido sem vínculo, então nenhuma referência se perde.
- **Vínculo por contrato**: interface `VinculoClienteVerificador` (`boolean possuiVinculo(long clienteId)`), implementada por HU-11 e HU-19; o serviço coleta todas as implementações (`List<VinculoClienteVerificador>`). Sem implementações, nunca há vínculo.

## D6. Histórico por contrato
- **Decisão**: interface `HistoricoClienteFonte` (`List<HistoricoItemDTO> itens(long clienteId)`), implementada por HU-11 (orçamentos) e HU-19 (obras); `GET /api/clientes/{id}/historico` junta e ordena por data decrescente. Cada item traz `tipo` (`ORCAMENTO` ou `OBRA`), `id`, `titulo`, `situacao`, `valor` (opcional) e `data`.
- **Por quê**: a HU-05 não pode ter chave estrangeira para tabelas de HU maior; o contrato mantém o acoplamento mínimo.

## D7. Uso offline
- **Decisão**: consulta e cadastro novo funcionam sem conexão. A lista vem da base local (`clientes`, HU-22); o cadastro grava na base local com `pendente` e enfileira a operação `CRIAR_CLIENTE` com UUID (`idLocal`); o servidor trata o reenvio por `id_local` único. Editar, desativar, reativar e remover exigem conexão.
- **Por quê**: o HU-05 pede cadastro offline e a visita técnica é, muitas vezes, a de um cliente novo; editar offline exigiria resolução de conflito sem necessidade real (YAGNI).
- **Impacto na HU-22**: o tipo `CRIAR_CLIENTE` e o armazém `clientes` com `pendente` e `idLocal`; a base local passa a guardar também `cidade` (a lista exibe cidade). Registrado em `analise.md`.
- **Impacto na HU-11**: orçamento rascunho pode apontar para um cliente criado offline (`clienteIdLocal`) e o servidor resolve ao sincronizar na ordem da fila.

## D8. Segurança e logs
- **Decisão**: `@PreAuthorize("hasRole('ADMIN')")` na classe; `Cache-Control: no-store`; nenhum campo pessoal em log (nem em DEBUG); erros de validação devolvem só o nome do campo e a mensagem, nunca o valor.
- **Por quê**: LGPD e Princípio V.

## D9. Estrutura do código
- **API**: módulo `business/clientes` (`ClienteModel`, `ClienteDTO`, `ClienteRequest`, `ClienteMapper`, `ClienteRepository`, `ClienteService`, `ClienteValidation`, `ClienteController`, `VinculoClienteVerificador`, `HistoricoClienteFonte`, `HistoricoItemDTO`); migração `V5_1__criar_clientes.sql`.
- **App**: rota `app/sistema/clientes`, componentes `Clientes.tsx`, `ClienteForm.tsx`, `ClienteDetalhe.tsx`; `lib/clientes/` (`api.ts`, `repositorioClientes.ts`, `normalizarBusca.ts`, `telefone.ts`).
