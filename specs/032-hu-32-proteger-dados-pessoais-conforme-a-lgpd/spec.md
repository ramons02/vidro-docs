# Especificação: HU-32 Proteger dados pessoais conforme a LGPD

**Branch**: `032-hu-32-proteger-dados-pessoais-conforme-a-lgpd`
**Criada em**: 2026-12-24
**Status**: Rascunho
**Origem**: [HUs/HU-32-proteger-dados-pessoais-conforme-a-lgpd.md](../../HUs/HU-32-proteger-dados-pessoais-conforme-a-lgpd.md)
**Módulo / Fase**: Segurança e privacidade / F2
**Natureza**: retrofit. Aplica o Princípio V (constituição v1.5.0) às HUs 01 a 31 já implementadas. A HU-30 criou `CifradorCampo` e cifrou só os campos que ela mesma criou; esta HU cobre o restante.

## Como esta especificação atende ao Princípio V

| Exigência do Princípio V | Onde é tratada |
|---|---|
| Criptografia por campo, AES-256-GCM, chave do ambiente | FR-001 a FR-004, FR-012 |
| Chave trocável sem perda; índice cego com chave própria | FR-010, FR-011 |
| Proteção fora do banco: log, URL, erro, cache, arquivo | FR-006, FR-013, FR-014, FR-015 |
| Dados no aparelho apagados ao sair e protegidos | FR-016, FR-017 |
| Mostrar o mínimo, com máscara | FR-007, FR-008 |
| Direitos do titular: acesso, correção, eliminação | FR-018 a FR-021 |
| Migração dos dados já gravados | FR-005, FR-009 |

## Cenários de usuário e testes

### Cenário 1: Banco sem dado pessoal em claro (Prioridade: P1)

**Por que P1**: é o objetivo da LGPD para o vazamento do banco.

**Teste independente**: em ambiente de teste, cadastrar registros com valores sentinela em todos os campos do inventário e varrer o dump do banco e a pasta de arquivos.

1. **Dado** o dump do banco e os arquivos, **quando** varridos por qualquer sentinela, **então** nenhum aparece em claro (CA-1).
2. **Dado** o cadastro de clientes, **quando** o administrador buscar por nome, telefone, e-mail ou documento, **então** acha o cliente (CA-3).
3. **Dado** o login, **quando** o usuário entrar com o e-mail de sempre, **então** entra normalmente (CA-3).

### Cenário 2: Migração dos dados existentes (Prioridade: P1)

**Por que P1**: sem ela, o que já está gravado continua exposto.

**Teste independente**: carga sintética em claro, rodar as fases, conferir contagens e comparar valores decifrados com os originais.

1. **Dado** dados em claro, **quando** a migração rodar, **então** cada valor é cifrado, os índices são calculados e a verificação mostra zero divergência (CA-2).
2. **Dado** a migração interrompida no meio, **quando** rodar de novo, **então** continua de onde parou, sem duplicar nem perder (CA-2).
3. **Dado** um problema depois da migração e antes da remoção final, **quando** a versão anterior for restaurada, **então** ela lê os valores em claro e o sistema funciona (CA-2).

### Cenário 3: Chave guardada e trocada (Prioridade: P1)

**Por que P1**: sem backup, a perda da chave apaga os dados para sempre.

**Teste independente**: ensaio de troca em ambiente de teste com a carga sintética.

1. **Dado** a troca de chave, **quando** concluída, **então** nenhum valor usa a chave antiga e as buscas e o login funcionam antes, durante e depois (CA-4).
2. **Dado** a API subindo com chave errada, **quando** iniciar, **então** recusa subir, em vez de gravar dados com a chave errada (CA-5).
3. **Dado** o ensaio de guarda, **quando** a chave tirada do cofre gerar o mesmo identificador da chave em uso, **então** a guarda está conferida (CA-5).

### Cenário 4: Mostrar o mínimo (Prioridade: P2)

**Teste independente**: abrir lista e detalhe do cliente e do fornecedor e inspecionar as respostas.

1. **Dado** uma lista, **quando** exibida, **então** telefone e e-mail vêm mascarados e o documento não vem (CA-6).
2. **Dado** o detalhe, **quando** aberto, **então** o documento vem mascarado e o número completo só aparece ao tocar em "Mostrar", numa chamada própria (CA-6).

### Cenário 5: Aparelho (Prioridade: P2)

**Teste independente**: usar o app offline com sentinelas, sair e inspecionar IndexedDB, localStorage e caches.

1. **Dado** dados pessoais no aparelho, **quando** o administrador sair, **então** nada resta (CA-7).
2. **Dado** o administrador sair com alterações ainda não enviadas, **quando** tocar em sair, **então** o app avisa a quantidade e pede para sincronizar ou confirmar o descarte (CA-7).
3. **Dado** o aparelho em uso, **quando** o banco local for lido por fora do app, **então** os campos pessoais estão cifrados (CA-7).

### Cenário 6: Direitos do titular (Prioridade: P2)

**Teste independente**: registrar um pedido de cada tipo para um cliente com orçamento aprovado e para um sem vínculos.

1. **Dado** um pedido de acesso, **quando** o administrador gerar o relatório, **então** ele lista os dados do titular e onde são usados (CA-8).
2. **Dado** um pedido de correção, **quando** o cadastro for corrigido, **então** documentos já emitidos permanecem iguais (CA-9).
3. **Dado** um pedido de eliminação de cliente sem vínculos, **quando** confirmado, **então** o cadastro é removido de vez (CA-10).
4. **Dado** um pedido de eliminação de cliente com orçamento aprovado, contrato, recibo ou nota, **quando** confirmado, **então** o contato é apagado na hora e a identificação fiscal fica retida só até o fim do prazo de guarda (CA-10).

### Casos de borda

- Valor nulo ou vazio: continua nulo ou vazio, sem cifrar.
- Valor cifrado adulterado: a leitura falha sem mostrar o conteúdo e a ocorrência é registrada sem dado pessoal.
- Duas migrações ao mesmo tempo: a segunda espera (trava) ou recusa.
- Cliente com nome igual: aceito; o índice de nome serve só para localizar duplicado provável e nunca bloqueia.
- Fornecedor que é pessoa física: o pedido de eliminação anonimiza também o nome.
- Assinatura de proposta é imutável (HU-14): a migração só pode trocar as colunas cifradas; qualquer outra alteração continua barrada.
- Sessão expirada no app com dados locais: os dados ficam cifrados e são apagados se outro usuário entrar ou após 30 dias sem uso.
- Troca de chave com a API reiniciada no meio: continua pelo identificador de chave de cada valor.

## Requisitos

### Requisitos funcionais

**Inventário e cifragem**

- **FR-001**: Os campos do inventário (data-model.md) DEVEM ficar cifrados com `CifradorCampo` (AES-256-GCM, IV aleatório, identificador da chave no valor). O inventário cobre: cliente (nome, telefone, e-mail, logradouro), `usuarios.email`, fornecedor (telefone e WhatsApp), agendamento (endereço, observação), contrato (contratante, complemento, texto), recibo (nome, referência), assinatura de proposta (assinado_por, IP, aparelho, imagem), assinatura de entrega (imagem), textos livres (descrição do orçamento, do lançamento financeiro e da venda externa) e as respostas guardadas da sincronização.
- **FR-002**: Campos já cifrados pela HU-30 (documento, número, bairro, CEP do cliente; dados da vidraçaria) permanecem; cidade e UF continuam em claro por não identificarem a pessoa sozinhas.
- **FR-003**: O nome de fornecedor, a descrição do fornecedor e os nomes de materiais, linhas e tipologias continuam em claro (nome comercial, sem pessoa). Se o fornecedor for pessoa física, o pedido de eliminação anonimiza o nome (FR-020).
- **FR-004**: Arquivos com dado pessoal (PDFs de proposta, fotos do projeto 3D) DEVEM ser cifrados em repouso na pasta de arquivos, com cabeçalho de versão, gravação atômica e leitura que aceita o formato antigo até a migração terminar. O hash do PDF continua sendo o do conteúdo original.
- **FR-005**: Os índices cegos (HMAC-SHA-256 com chave própria, separados por contexto) DEVEM existir para: `clientes.nome`, `clientes.telefone`, `clientes.email`, `clientes.documento` (já existe), `usuarios.email` (único). As colunas `nome_busca` e `telefone` em claro de `clientes` e o `email` em claro de `usuarios` DEVEM deixar de existir ao fim da migração.

**Busca e telas**

- **FR-006**: A busca de clientes DEVE ser `POST /api/clientes/busca` com o termo no corpo. Nenhum dado pessoal DEVE ir em URL, query string, cabeçalho ou log. Busca parcial por nome DEVE ser feita na API sobre os valores decifrados (volume de uma vidraçaria); telefone, e-mail e documento usam índice cego, com igualdade exata dos dígitos ou do texto normalizado.
- **FR-007**: Listas DEVEM devolver telefone e e-mail mascarados (ex.: `(11) *****-4321`, `a***@dominio.com`) e o documento apenas como tipo. O detalhe DEVE devolver o documento mascarado; o número completo sai só em `GET /api/clientes/{id}/documento`, com `Cache-Control: no-store`, para Administrador.
- **FR-008**: O telefone completo continua disponível no detalhe do cliente e do fornecedor, onde é necessário para ligar ou abrir o WhatsApp. Os documentos que o exigem (proposta, contrato, recibo, resumo fiscal da HU-29) usam o dado completo no servidor.
- **FR-009**: A migração DEVE seguir expandir, preencher, verificar e contrair: (1) migrações aditivas criam colunas cifradas e de índice; (2) a versão transitória grava nos dois formatos e lê o cifrado, com a leitura do claro só como reserva; (3) o comando de preenchimento cifra os registros em lotes, é idempotente, retomável e usa trava; (4) o comando de verificação decifra e compara tudo, com zero divergência; (5) só então a versão final apaga as colunas em claro. A janela entre (2) e (5) tem no máximo 7 dias.
- **FR-010**: A troca de chave DEVE ser: nova chave em `ARTE_VIDROS_CHAVE_DADOS`, a antiga em `ARTE_VIDROS_CHAVE_DADOS_ANTERIOR`, comando de regravação (cifra com a atual, recalcula todos os índices, em lotes, idempotente), verificação de que nenhum valor usa a chave antiga e só então a retirada da antiga. As consultas por índice DEVEM aceitar os índices da chave atual e da anterior durante a troca.
- **FR-011**: A API DEVE verificar a chave ao subir com um valor canário cifrado e se recusar a subir com chave errada ou ausente. O identificador da chave em uso DEVE ser consultável, nunca a chave.
- **FR-012**: A chave DEVE ter no mínimo 32 caracteres, gerada com fonte aleatória, e ficar só no ambiente de produção e em dois lugares de guarda independentes, nunca no git, em imagem, log ou tela. A perda da chave é irrecuperável (sem backup). O procedimento e o ensaio periódico estão no `quickstart.md`.

**Fora do banco**

- **FR-013**: Nenhum dado pessoal DEVE aparecer em log da API, do proxy ou do banco, nem em mensagem de erro. Teste automatizado com sentinelas DEVE capturar os logs; a configuração do PostgreSQL e do proxy DEVE ser conferida (sem log de instrução com parâmetros, sem query string).
- **FR-014**: Respostas da API com dado pessoal DEVEM levar `Cache-Control: no-store`. O service worker DEVE continuar sem guardar `/api`, e a versão do cache DEVE ser trocada para descartar o que foi guardado antes.
- **FR-015**: Erros de violação de unicidade ou de formato NUNCA DEVEM repetir o valor recebido.
- **FR-016**: Os dados pessoais guardados no aparelho (IndexedDB e espelho em `localStorage`) DEVEM ser cifrados por campo com WebCrypto (AES-GCM, chave não extraível do aparelho) e o perfil guardado em `localStorage` DEVE conter só o necessário (sem e-mail).
- **FR-017**: Ao sair, o app DEVE apagar IndexedDB, caches do app e `localStorage` de dados; com pendências não sincronizadas, DEVE avisar a quantidade e exigir sincronizar ou confirmar o descarte. Trocar de usuário apaga tudo. Dados locais sem uso por 30 dias são apagados na próxima abertura.

**Direitos do titular**

- **FR-018**: O sistema DEVE gerar o relatório de acesso do titular (cliente ou fornecedor): dados cadastrais, orçamentos, agendamentos, contratos, recibos e lançamentos ligados, em tela e em arquivo, sem cache.
- **FR-019**: A correção usa a edição do cadastro. Contratos, recibos e propostas assinadas já emitidos NÃO mudam; a tela avisa e oferece emitir novo documento.
- **FR-020**: A eliminação DEVE exigir confirmação digitada. Sem vínculo com orçamento aprovado, contrato, recibo, lançamento ou nota, apaga de vez (e informa a remoção à base incremental da HU-22). Com vínculo, DEVE anonimizar na hora nome, telefone, e-mail e endereço, mantendo documento e nome nos registros fiscais até o fim do prazo de guarda (5 anos, ver research.md D9) e anonimizar tudo depois.
- **FR-021**: Todo pedido DEVE ser registrado (tipo, titular, recebido em, atendido em, usuário, resultado) sem dado pessoal, e a tela de privacidade DEVE mostrar os pedidos abertos e o prazo legal de 15 dias.
- **FR-022**: Propostas e contratos DEVEM trazer um aviso curto de privacidade (finalidade e canal do titular), e o texto-modelo fica em `quickstart.md`.

**Gerais**

- **FR-023**: Toda rota nova DEVE exigir Administrador; a tela de privacidade fica em "Mais" e fora do cache do service worker.
- **FR-024**: Telas sem rolagem horizontal em 320, 390 e 820 px, em português do Brasil, sem emoji.

### Entidades principais

- **Controle de proteção** (canário e estado da migração), **Solicitação do titular**, além das colunas cifradas e de índice das tabelas do inventário.

## Critérios de sucesso

- **SC-001**: Varredura do dump e dos arquivos de um ambiente de teste com sentinelas em todos os campos do inventário não encontra nenhum em claro.
- **SC-002**: 100% das colunas do inventário têm teste de ida e volta (cifrar e decifrar) e de ausência em claro.
- **SC-003**: Migração ensaiada com 10.000 clientes e carga proporcional nas demais tabelas termina em até 10 minutos, com zero divergência na verificação.
- **SC-004**: Troca de chave ensaiada com a mesma carga deixa zero valores com a chave antiga, e o login e a busca não falham durante a troca.
- **SC-005**: Busca de clientes com 2.000 cadastros responde em até 1 segundo no percentil 95.
- **SC-006**: Nenhuma sentinela em logs, caches e armazenamento do aparelho depois de sair.
- **SC-007**: Relatório de acesso do titular gerado em até 5 segundos.

## Premissas

- As HUs 01 a 31 estão implementadas; a HU-29 (resumo fiscal) lê documento completo no servidor.
- Volume de uma vidraçaria MEI: milhares de clientes no máximo, o que permite a busca por nome em memória.
- A PostgreSQL e o proxy ficam na VPS administrada pelos donos (repositório vidro-infra).

## Fora do escopo

- Backup do banco (decisão dos donos), criptografia de disco e de transporte além do HTTPS já existente, e cifragem do banco inteiro.
- Cifrar nomes comerciais de materiais, linhas, tipologias e fornecedores.
- Portal para o titular pedir direitos sozinho: o pedido chega à vidraçaria por contato direto e o Administrador o registra.
- Tokens de link público e hashes de sessão (não são dado pessoal).
