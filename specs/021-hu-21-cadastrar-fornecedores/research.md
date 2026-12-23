# Pesquisa e decisões: HU-21 Cadastrar fornecedores

## D1. O que fornece: categorias fixas mais descrição
- **Decisão**: tabela `fornecedor_categorias (fornecedor_id, categoria)` com categorias VIDRO, ALUMINIO, FERRAGEM, ACESSORIO, mais `descricao` livre opcional.
- **Por quê**: a HU pede "vidro, alumínio e ferragens" e o protótipo mostra "Perfis e acessórios"; categorias fixas permitem filtrar (HU-16 busca beneficiadora de vidro; HU-26 agrupa por fornecedor) e a descrição cobre o resto.
- **Alternativas**: texto livre (descartada: não filtra); lista editável de categorias (descartada: YAGNI).
- **Alinhamento**: as categorias de material da HU-06 são vidro, ferragem, perfil e acessório; `ALUMINIO` cobre perfil. O mapeamento fica em `CategoriaFornecedor`.

## D2. Contato
- **Decisão**: telefone e WhatsApp opcionais individualmente, mas ao menos um é obrigatório; guardar só dígitos (10 ou 11).
- **Por quê**: o fornecedor pode ter só um dos canais; normalizar evita duplicidade e facilita o link `wa.me`.

## D3. Vínculo com material
- **Decisão**: coluna `fornecedor_id BIGINT NULL REFERENCES fornecedores(id)` na tabela `materiais`, criada por `V21_2` (a FK fica na HU maior); na mesma migração entra `fk_envios_tempera_fornecedor` em `envios_tempera`, que a HU-16 deixou sem chave estrangeira por ser anterior. O campo entra em `MaterialRequest` e `MaterialDTO` como `fornecedorId` e `fornecedorNome`.
- **Por quê**: um fornecedor por material cumpre a HU e a lista de compras; tabela N:N seria especulativa.

## D4. Remover versus inativar
- **Decisão**: `DELETE /api/fornecedores/{id}`: se em uso, 409 com `dados.podeInativar = true`; se sem uso, exclusão lógica. `PATCH /api/fornecedores/{id}/inativar` e `/reativar` fazem a mudança de situação.
- **Em uso**: existe ao menos um material ativo com o `fornecedor_id` ou um registro em `envios_tempera` (HU-16) com o fornecedor. `FornecedorUsoService` concentra a consulta e é o ponto onde a HU-26 soma seu uso, se houver.
- **Por quê**: a convenção do core é exclusão lógica; a diferença entre remover e inativar fica na confirmação e no aviso.

## D5. Unicidade do nome
- **Decisão**: índice único em `lower(btrim(nome))` entre registros ativos; a API também valida para devolver mensagem clara (422).

## D6. Uso offline
- **Decisão**: o cadastro de fornecedores exige conexão; a lista fica em cache de leitura apenas se a HU-22 a incluir na base offline (não inclui). Sem rede, os botões de salvar avisam "Esta ação precisa de conexão.".
- **Por quê**: a constituição limita o offline à visita técnica; HU-22 lista calculadora, clientes e rascunhos.

## D7. Estrutura do código
- **API**: módulo `business/fornecedores` (Model, DTO, Request, Mapper, Repository, Service, Validation, Controller) estendendo o core; `JdbcTemplate`, sem JPA; Flyway.
- **App**: seção Fornecedores em `vidro-app/src/app/sistema/materiais/` com componentes de lista, formulário e escolha de fornecedor no cadastro de material.
- **Rota**: `/api/fornecedores`, `@PreAuthorize("hasRole('ADMIN')")` na classe; `PerfilHerdadoConfig` já cobre as rotas herdadas (HU-01).
