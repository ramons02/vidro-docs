# Especificação: HU-05 Cadastrar clientes

**Branch**: `005-hu-05-cadastrar-clientes`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-05-cadastrar-clientes.md](../../HUs/HU-05-cadastrar-clientes.md)
**Módulo / Fase**: Cadastro / MVP

## Cenários de usuário e testes

### Cenário 1: Consultar e buscar clientes (Prioridade: P1)

O Administrador abre a tela Clientes, vê a lista em ordem alfabética e acha rapidamente um cliente pelo nome ou pelo telefone, inclusive sem conexão.

**Por que P1**: os clientes alimentam orçamentos e obras; sem achar o cliente na visita, o orçamento não começa.

**Teste independente**: com 5 clientes cadastrados, abrir a tela e buscar por parte do nome, com e sem acento, e por parte do telefone, com e sem conexão.

**Cenários de aceite**:

1. **Dado** a tela Clientes, **quando** o administrador abri-la, **então** vê a lista de clientes com nome, telefone e cidade, e um campo de busca (CA-1).
2. **Dado** o campo de busca, **quando** o administrador digitar parte do nome ou do telefone, **então** a lista mostra só os clientes que combinam (CA-2).

### Cenário 2: Cadastrar um cliente (Prioridade: P1)

**Por que P1**: sem cliente cadastrado não existe orçamento; na visita técnica o cliente muitas vezes é novo.

**Teste independente**: cadastrar um cliente completo e um só com o nome, com e sem conexão, e ver ambos na lista.

1. **Dado** o botão "+ Novo cliente", **quando** o administrador preencher o nome (obrigatório), telefone, e-mail, endereço e cidade e salvar, **então** o cliente aparece na lista e fica disponível nos orçamentos (CA-3).

### Cenário 3: Chamar no WhatsApp (Prioridade: P2)

**Por que P2**: agiliza o contato, mas o sistema funciona sem ele.

**Teste independente**: tocar no ícone do WhatsApp de um cliente com telefone e conferir o endereço aberto.

1. **Dado** um cliente, **quando** o administrador tocar no ícone do WhatsApp, **então** abre uma conversa com o telefone dele (CA-4).

### Cenário 4: Ver o histórico do cliente (Prioridade: P2)

**Por que P2**: depende de orçamentos (HU-11) e obras (HU-19) existirem; a tela e o contrato nascem aqui.

**Teste independente**: abrir um cliente sem histórico e um com orçamentos de teste.

1. **Dado** um cliente, **quando** o administrador abri-lo, **então** vê o histórico de orçamentos e obras desse cliente (CA-5).

### Cenário 5: Remover ou desativar (Prioridade: P2)

**Por que P2**: protege o histórico e a LGPD, mas não bloqueia o uso diário.

**Teste independente**: tentar remover um cliente com orçamento e outro sem nenhum.

1. **Dado** um cliente com orçamentos, **quando** o administrador tentar removê-lo, **então** o sistema não permite e oferece desativar (CA-6).

### Casos de borda

- Cliente só com nome: permitido; sem telefone o ícone do WhatsApp aparece desabilitado com "Sem telefone".
- Telefone digitado com máscara, espaços ou parênteses: guardar só os dígitos (10 ou 11, com DDD) e exibir formatado, por exemplo (31) 98822-1010.
- Telefone fora de 10 ou 11 dígitos: recusar com "Informe um telefone com DDD, de 10 ou 11 números.".
- E-mail inválido: recusar com "Informe um e-mail válido."; e-mail é opcional.
- Nome vazio ou só com espaços: recusar com "Informe o nome do cliente.".
- Busca com acento, maiúsculas ou espaços nas pontas: ignorar acento e caixa ("joao" acha "João Batista"); busca só com números procura no telefone, sem considerar máscara.
- Busca sem resultado: "Nenhum cliente encontrado.".
- Dois clientes com o mesmo nome ou o mesmo telefone: permitido (famílias, empresas); nenhuma duplicidade é bloqueada.
- Sem conexão: a lista, a busca e o cadastro de novo cliente funcionam com a base local; editar, desativar, reativar e remover exigem conexão e avisam "Sem conexão. Conecte-se para alterar este cliente.".
- Cliente cadastrado sem conexão: aparece na lista na hora com a marca "Aguardando sincronização" e é enviado ao servidor quando a rede voltar, uma única vez mesmo que o envio se repita.
- Duplo toque em "Salvar": enviar o pedido uma única vez (botão desabilitado durante o envio).
- Cliente desativado: some da lista padrão e da escolha de cliente nos orçamentos; aparece ao ligar "Mostrar desativados"; o histórico é mantido.
- Remover cliente sem orçamentos nem obras: permitido e definitivo (os dados pessoais são apagados, LGPD).
- Sair do sistema (HU-01): a base local de clientes é apagada do aparelho, com o aviso de pendências da HU-22.

## Requisitos

### Requisitos funcionais

- **FR-001**: A tela Clientes DEVE listar os clientes ativos em ordem alfabética com nome, telefone (formatado) e cidade, e ter um campo de busca (CA-1).
- **FR-002**: A busca DEVE filtrar por parte do nome, sem diferenciar acento nem maiúsculas, e por parte do telefone, ignorando a máscara; a mesma regra DEVE valer no servidor e na base local do aparelho (CA-2).
- **FR-003**: O botão "+ Novo cliente" DEVE abrir um formulário com nome (obrigatório, até 120 caracteres), telefone, e-mail, endereço (até 200) e cidade (até 80); ao salvar, o cliente DEVE aparecer na lista e na escolha de cliente dos orçamentos (CA-3).
- **FR-004**: O telefone DEVE ser guardado só com dígitos (10 ou 11); o e-mail DEVE ser guardado em minúsculas; só o nome é obrigatório; a API DEVE validar tudo de novo (CA-3).
- **FR-005**: O ícone do WhatsApp DEVE abrir `https://wa.me/55` seguido do telefone (só dígitos), em nova aba; sem telefone, DEVE ficar desabilitado (CA-4).
- **FR-006**: Ao abrir um cliente, a tela DEVE mostrar os dados e o histórico de orçamentos e obras; sem registros, DEVE mostrar "Nenhum orçamento ou obra ainda." (CA-5).
- **FR-007**: A API DEVE expor o histórico por `GET /api/clientes/{id}/historico`, montado pelos módulos de orçamentos (HU-11) e obras (HU-19) por um contrato comum (`HistoricoClienteFonte`); enquanto esses módulos não existem, devolve listas vazias (CA-5).
- **FR-008**: Remover um cliente com orçamentos ou obras DEVE ser recusado pela API com "Este cliente tem orçamentos ou obras e não pode ser removido. Você pode desativá-lo." e a tela DEVE oferecer "Desativar"; os módulos de orçamentos e obras informam o vínculo por um contrato comum (`VinculoClienteVerificador`) (CA-6).
- **FR-009**: Cliente sem nenhum vínculo PODE ser removido, e a remoção DEVE apagar os dados definitivamente; cliente com vínculo só pode ser desativado e reativado, mantendo o histórico (CA-6).
- **FR-010**: O Administrador DEVE poder editar os dados de um cliente, com as mesmas validações do cadastro.
- **FR-011**: Sem conexão, o app DEVE listar e buscar clientes a partir da base local e DEVE permitir cadastrar um novo cliente, que fica em fila de sincronização com a marca "Aguardando sincronização" e é enviado quando a conexão voltar; editar, desativar, reativar e remover DEVEM exigir conexão (CA-1, CA-2, CA-3).
- **FR-012**: O cadastro offline DEVE usar um identificador local (UUID) enviado ao servidor, que DEVE tratar o reenvio como o mesmo cliente, sem duplicar.
- **FR-013**: A base local do aparelho DEVE guardar de cada cliente apenas o necessário para consulta (nome, telefone, cidade e endereço), sem e-mail, e DEVE ser apagada ao sair do sistema.
- **FR-014**: Dados pessoais de clientes (nome, telefone, e-mail, endereço) NUNCA DEVEM aparecer em log, na API ou no app, nem em mensagens de erro (LGPD, constituição).
- **FR-015**: Toda rota de clientes DEVE exigir sessão de Administrador (`@PreAuthorize("hasRole('ADMIN')")` na classe), inclusive as herdadas do controlador genérico; as respostas DEVEM enviar `Cache-Control: no-store`.
- **FR-016**: O service worker NÃO DEVE guardar em cache as respostas de `/api/clientes`; a base local usa o armazenamento próprio do app (HU-22).

### Entidades principais

- **Cliente**: pessoa ou empresa atendida (nome obrigatório; telefone, e-mail, endereço e cidade opcionais; situação ativo ou desativado; identificador local opcional para o cadastro offline).
- **Vínculos do cliente** (HU-11 e HU-19): orçamentos e obras ligados ao cliente; não são tabelas desta HU, só contratos de consulta (`VinculoClienteVerificador`, `HistoricoClienteFonte`).

## Critérios de sucesso

- **SC-001**: A lista de até 500 clientes carrega em até 2 segundos em rede 4G e a busca responde em menos de 300 ms, inclusive sem conexão.
- **SC-002**: Um cliente é cadastrado em menos de 1 minuto no celular, com e sem conexão.
- **SC-003**: A tela, o formulário e o detalhe do cliente não têm rolagem horizontal em 320, 390 e 820 px nem em desktop.
- **SC-004**: Nenhum dado pessoal de cliente aparece nos registros (logs) em testes de cadastro, busca, edição e remoção, com sucesso e com falha.
- **SC-005**: 100% dos cadastros enviados mais de uma vez pela fila (mesmo identificador local) resultam em um único cliente.

## Premissas

- Limites de tamanho, regra de telefone (10 ou 11 dígitos), permissão de nomes e telefones repetidos, remoção definitiva só sem vínculo e uso offline limitado ao cadastro novo foram adotados como decisão recomendada (ver `analise.md`, Decisões tomadas).
- A fila de sincronização, a base local, a trava e o reenvio são da HU-22; esta HU define o tipo de operação de cliente e os campos guardados. O módulo de clientes do app (`vidro-app/src/lib/clientes/repositorioClientes.ts`) usa os repositórios locais da HU-22 (`vidro-app/src/lib/offline/repositorios.ts`).
- O histórico e o vínculo dependem de orçamentos (HU-11) e obras (HU-19), de número maior; por isso esta migração não tem chave estrangeira para eles e as HUs maiores acrescentam a chave e implementam os contratos.
- A lista cresce sem paginação até 500 clientes; passando disso, a paginação entra por nova especificação.
- O protótipo `vidro-docs/prototipo/components/Screens.tsx` (`Clientes`) traz o comportamento de referência (lista, busca, ícone do WhatsApp e "+ Novo cliente").
- Os dados de exemplo são fictícios; nenhum dado real de cliente entra no git.

## Fora do escopo

- Importação de clientes de planilha.
- Edição offline de clientes.
- Fusão de clientes duplicados.
- Campos fiscais (CPF, CNPJ) e emissão de nota.
