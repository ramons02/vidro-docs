# Especificação: HU-22 Usar o app offline na visita técnica

**Branch**: `022-hu-22-usar-offline-na-visita-tecnica`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-22-usar-offline-na-visita-tecnica.md](../../HUs/HU-22-usar-offline-na-visita-tecnica.md)
**Módulo / Fase**: Offline / MVP

## Cenários de usuário e testes

### Cenário 1: Abrir o app sem conexão (Prioridade: P1)

O Administrador instalou o app no celular ou no tablet, já entrou ao menos uma vez e chega à casa do cliente sem sinal.

**Por que P1**: sem abrir o app, nada do uso offline existe.

**Teste independente**: entrar online, desligar a rede, fechar e abrir o app instalado e ver a tela Início.

**Cenários de aceite**:

1. **Dado** o app instalado no celular ou no tablet, **quando** o administrador abri-lo sem conexão depois de ter entrado ao menos uma vez, **então** o app abre (CA-1).
2. **Dado** um aparelho em que nunca houve login, **quando** o app for aberto sem conexão, **então** aparece "Conecte-se para entrar pela primeira vez." (login exige conexão, HU-01).

### Cenário 2: Medir e orçar sem conexão (Prioridade: P1)

**Por que P1**: é o objetivo da HU: a medição acontece onde não há sinal.

**Teste independente**: sem conexão, usar a calculadora, consultar um cliente e criar e editar um rascunho de orçamento.

1. **Dado** o app sem conexão, **quando** o administrador usar a calculadora, **então** o cálculo funciona com os mesmos resultados de quando há conexão (CA-2).
2. **Dado** o app sem conexão, **quando** o administrador consultar clientes, **então** vê a lista e os dados do cliente guardados no aparelho, somente para leitura (CA-2).
3. **Dado** o app sem conexão, **quando** o administrador criar ou editar um rascunho de orçamento, **então** o rascunho é salvo no aparelho e pode ser continuado (CA-2).

### Cenário 3: Saber que está sem conexão e o que falta enviar (Prioridade: P1)

**Por que P1**: sem o aviso, a pessoa não sabe se o que fez foi enviado.

**Teste independente**: desligar a rede, ver o aviso, criar um rascunho e ver a marca no orçamento.

1. **Dado** o app sem conexão, **quando** exibido, **então** mostra o aviso claro "Sem conexão" em todas as telas (CA-3).
2. **Dado** dados ainda não sincronizados, **quando** o administrador olhar o orçamento, **então** vê a marca "Aguardando sincronização" na lista e dentro do orçamento (CA-6).

### Cenário 4: Sincronizar quando a conexão voltar (Prioridade: P1)

**Por que P1**: o que foi feito sem rede não pode se perder.

**Teste independente**: com um rascunho criado e outro editado offline, religar a rede e conferir o servidor.

1. **Dado** o que foi feito sem conexão, **quando** a conexão voltar, **então** os dados são enviados ao servidor automaticamente, sem duplicar, e o aviso "Sem conexão" some (CA-4).
2. **Dado** o envio em andamento, **quando** a rede cair de novo, **então** o que não foi enviado continua na fila e é reenviado depois, sem perda e sem duplicidade (CA-4).
3. **Dado** o envio concluído, **quando** o administrador olhar o orçamento, **então** a marca "Aguardando sincronização" some e o orçamento recebe o número oficial pela sequência do servidor (CA-4, CA-6).

### Cenário 5: Ações que exigem conexão (Prioridade: P2)

**Por que P2**: protege a regra de segurança sem atrapalhar o uso offline.

**Teste independente**: sem rede, tentar entrar, abrir usuários e enviar uma proposta com campos preenchidos.

1. **Dado** uma ação que exige conexão (login, usuários e envio de proposta), **quando** tentada sem conexão, **então** o sistema avisa "Esta ação precisa de conexão." e não perde o que foi preenchido (CA-5).

### Cenário 6: Mesmo orçamento editado em dois aparelhos (Prioridade: P2)

**Por que P2**: é raro com dois donos, mas não pode apagar trabalho em silêncio.

**Teste independente**: editar o mesmo rascunho offline em dois aparelhos em horários diferentes e sincronizar os dois.

1. **Dado** o mesmo orçamento editado em dois aparelhos, **quando** os dois sincronizarem, **então** vale a última alteração (pelo horário da edição) e o usuário é avisado em cada aparelho (regra da HU, resolvida em FR-013).
2. **Dado** uma alteração descartada por conflito, **quando** o aviso aparecer, **então** a versão descartada continua guardada no aparelho para consulta até a pessoa dispensar o aviso (FR-014).

### Casos de borda

- Sem espaço de armazenamento: avisar "Sem espaço no aparelho. Libere espaço para continuar offline." e impedir novo rascunho local, sem apagar o existente.
- Conexão instável (online sem tráfego): o envio tem tempo limite de 15 segundos; ao falhar, mantém na fila e tenta de novo mais tarde.
- Rascunho criado offline e editado de novo antes de sincronizar: as operações seguem em ordem e o servidor aplica as duas.
- Rascunho que deixou de ser rascunho no servidor (foi enviado ou aprovado em outro aparelho): a edição offline é rejeitada com aviso e a cópia local é mantida (FR-015).
- Cliente alterado no servidor depois da última sincronização: o rascunho local usa os dados da base local; o servidor valida o cliente ao sincronizar e rejeita com aviso se ele foi removido.
- Preço de material mudou: o rascunho é recalculado com os preços atuais ao sincronizar, com aviso se o total mudou (FR-019).
- Duas abas ou janelas do app abertas ao mesmo tempo: só uma sincroniza por vez (trava de sincronização).
- Relógio do aparelho errado (horário no futuro): o servidor limita o horário da edição ao horário atual do servidor.
- Sessão expirada enquanto offline: o uso local continua; ao voltar a rede o app renova a sessão (HU-01); se a renovação falhar, volta ao login mantendo fila e rascunhos, e sincroniza depois de entrar.
- Sair com pendências: avisar e só limpar o aparelho depois de sincronizar ou da confirmação explícita (HU-01).
- Novo orçamento criado offline não tem número oficial: mostra "Sem número" até sincronizar (mesmo texto da HU-11).
- Primeiro uso no aparelho com sinal fraco: a base local ainda incompleta mostra "Preparando dados offline" e a calculadora só usa o que já foi baixado.

## Requisitos

### Requisitos funcionais

- **FR-001**: O app DEVE ser instalável (PWA) com manifesto (nome Arte Vidros, ícones da logo oficial, cor de tema índigo `#100072`, abertura em `/sistema`) e DEVE ter service worker que guarda o essencial para abrir sem conexão (CA-1).
- **FR-002**: Depois de ao menos um login, o app DEVE abrir sem conexão usando o perfil guardado no aparelho, sem passar pelo login (CA-1).
- **FR-003**: O app DEVE guardar no aparelho, a cada abertura online e depois de cada login, a base necessária: clientes (nome, telefone, endereço), materiais com preços, linhas de alumínio, tipologias e rascunhos de orçamento (CA-2).
- **FR-004**: A calculadora DEVE funcionar sem conexão com os mesmos resultados do modo online, usando o mesmo módulo de cálculo e a base local (CA-2).
- **FR-005**: A consulta de clientes DEVE funcionar sem conexão (CA-2); o cadastro de cliente novo offline segue o FR-026, e editar, desativar e remover continuam exigindo conexão.
- **FR-006**: O app DEVE permitir criar e editar rascunho de orçamento sem conexão, salvando no aparelho (CA-2).
- **FR-007**: Sem conexão, o app DEVE mostrar em todas as telas o aviso "Sem conexão", sem rolagem horizontal em 320, 390 e 820 px (CA-3).
- **FR-008**: Cada alteração offline DEVE entrar numa fila de sincronização durável no aparelho, com chave única (UUID), tipo, dados, horário da edição, versão-base e número de tentativas (CA-4).
- **FR-009**: Quando a conexão voltar (evento de rede, abertura do app ou tentativa periódica a cada 30 segundos com fila pendente), o app DEVE enviar a fila ao servidor em ordem, automaticamente, mostrar "Sincronizando..." e, ao terminar, remover o aviso "Sem conexão" e mostrar "Tudo sincronizado." (CA-4).
- **FR-010**: A API DEVE tratar cada operação de forma idempotente pela chave: reenviar a mesma operação devolve o resultado anterior sem aplicar de novo (CA-4).
- **FR-011**: Orçamento com alteração ainda na fila DEVE mostrar a marca "Aguardando sincronização" na lista e na tela do orçamento; a marca some quando a operação é aplicada (CA-6).
- **FR-012**: Ações que exigem conexão (login, usuários, envio de proposta, financeiro, fornecedores e demais fora do escopo offline) DEVEM avisar "Esta ação precisa de conexão." e manter o que foi preenchido (CA-5).
- **FR-013**: Em conflito (mesmo orçamento alterado por dois aparelhos), vale a última alteração pelo horário da edição; empate vale a do servidor; o usuário é avisado em ambos os aparelhos.
- **FR-014**: A versão descartada por conflito DEVE ficar guardada no aparelho, com as ações "Ver minha versão" e "Dispensar", até a pessoa decidir; nada é apagado em silêncio.
- **FR-015**: Edição offline de orçamento que já não é rascunho no servidor DEVE ser rejeitada com aviso e a cópia local DEVE ser mantida como descartada.
- **FR-016**: Falha de rede ou erro 5xx DEVE manter a operação na fila e tentar de novo com espera crescente (30 s, 1 min, 2 min, até 5 min); erro de validação 4xx DEVE marcar a operação como "Com erro", avisar e manter os dados.
- **FR-017**: O service worker NÃO DEVE guardar respostas de `/api/auth`, de usuários nem de financeiro; a base local NÃO DEVE conter senha, hash, token de renovação nem dados de usuários; ao sair, o app DEVE limpar a base local (com aviso se houver pendências, conforme HU-01).
- **FR-018**: O app NÃO DEVE guardar mais dados pessoais de clientes do que nome, telefone e endereço (LGPD) e NÃO DEVE registrá-los em log.
- **FR-019**: Ao sincronizar, a API DEVE recalcular o total do rascunho com `BigDecimal` e os preços atuais; se o total mudou em relação ao do aparelho, o app DEVE avisar "O valor foi recalculado com os preços atuais.".
- **FR-020**: Rascunho criado offline DEVE receber o número oficial somente ao sincronizar; antes mostra "Sem número".
- **FR-021**: Nova versão do app DEVE ser ativada na próxima abertura, sem apagar a fila nem os rascunhos locais.
- **FR-022**: Ao sincronizar, o app DEVE baixar de novo as alterações da base desde a última sincronização e atualizar os dados locais (CA-4).
- **FR-023**: Só uma sincronização DEVE rodar por vez no aparelho (trava), mesmo com várias abas abertas.
- **FR-024**: Toda rota da API desta HU DEVE exigir sessão de Administrador, inclusive o envio de operações.
- **FR-025**: Quando o salvamento online de um rascunho (HU-11, `PUT /api/orcamentos/{id}`) responder 409 por versão desatualizada, o app DEVE reenviar a edição pela fila de sincronização, para que a mesma regra de FR-013 e FR-014 valha online e offline.
- **FR-026**: O cliente novo cadastrado sem conexão (HU-05) DEVE entrar na fila como operação `CRIAR_CLIENTE`, idempotente por `idLocal`, aparecer na lista local com a marca "Aguardando sincronização" e poder ser escolhido em rascunhos de orçamento; ao sincronizar, o servidor atribui o `id` e a fila reaponta os rascunhos que usam o `idLocal` do cliente (campo `clienteIdLocal` da HU-11). A base local de clientes DEVE incluir `cidade`.
- **FR-027**: A base de sincronização DEVE levar todos os campos do `TipologiaDTO` da HU-08 e, nos materiais, os campos de espessura e temperado da HU-16, para a biblioteca e o projeto para têmpera funcionarem sem conexão; remoções físicas (cliente, material) chegam em `removidos` com os ids.

### Entidades principais

- **Base local (aparelho)**: cópia de clientes, materiais, linhas, tipologias e rascunhos, com a data da última sincronização.
- **Operação da fila (aparelho)**: alteração feita offline, com chave, tipo, dados, horário da edição, versão-base e tentativas.
- **Versão descartada (aparelho)**: cópia do rascunho que perdeu num conflito.
- **Operação sincronizada (servidor)**: registro da chave já aplicada e do resultado, para idempotência.
- **Orçamento (HU-11, estendido)**: já tem `versao` e `id_local`; ganha `editado_em` (horário da última edição aceita) para decidir o conflito.

## Critérios de sucesso

- **SC-001**: O app instalado abre sem conexão em até 3 segundos em celular de uso comum.
- **SC-002**: Em teste com 20 operações offline e queda de rede no meio do envio, 100% são aplicadas uma única vez, sem duplicidade.
- **SC-003**: Em teste de conflito, nenhuma alteração é apagada sem aviso: a versão descartada fica no aparelho em 100% dos casos.
- **SC-004**: O aviso "Sem conexão" e a marca "Aguardando sincronização" não causam rolagem horizontal em 320, 390 e 820 px.
- **SC-005**: Nenhuma resposta de `/api/auth`, de usuários ou de financeiro, e nenhuma senha ou token aparece no cache do navegador nem na base local em teste.
- **SC-006**: Uma fila de até 20 operações sincroniza em até 10 segundos em rede 4G comum.
- **SC-007**: O resultado da calculadora offline é idêntico ao online para os mesmos dados em 100% dos casos de teste.

## Premissas

- Decisões desta HU (ver `analise.md`, Decisões tomadas): conflito resolvido por última alteração com aviso e versão descartada preservada; offline limitado a calculadora, clientes (leitura) e rascunhos; número do orçamento só no servidor; recálculo no servidor.
- O login e a sessão guardada vêm da HU-01 (D7); aqui só se completa o armazenamento local e a fila.
- Orçamento (HU-11) já define `id_local`, `versao`, a numeração por sequência no servidor, o `POST` idempotente por `idLocal`, o `PUT` com `versao` e o registro local `OrcamentoLocal`; esta HU acrescenta a fila, a trava e a regra de conflito sobre eles. Clientes (HU-05) e calculadora (HU-10) expõem módulos reutilizáveis no app (`lib/calculo`, repositório de clientes); nomes assumidos conforme o `ESBOCO.md` e registrados em `analise.md`.
- Não há backup no servidor (decisão dos donos): dados só no aparelho e no banco; a fila local é a única cópia até sincronizar.
- Dados de exemplo são fictícios.

## Fora do escopo

- Edição offline do financeiro e dos usuários.
- Cadastro offline de materiais e fornecedores (o cliente novo é a exceção, FR-026).
- Envio offline de proposta ou de assinatura.
- Mesclagem campo a campo de conflitos.
- Notificações push.
