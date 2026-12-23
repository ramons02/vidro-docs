# HU-22: Usar o app offline na visita técnica

**Como** Administrador,
**quero** usar o app sem conexão durante a visita ao cliente e na obra,
**para** medir e orçar mesmo onde não há sinal.

**Módulo:** Offline
**Fase:** MVP

## Critérios de aceite
1. **Dado** o app instalado no celular ou no tablet, **quando** o administrador abri-lo sem conexão depois de ter entrado ao menos uma vez, **então** o app abre.
2. **Dado** o app sem conexão, **quando** o administrador usar a calculadora, consultar clientes e criar ou editar um rascunho de orçamento, **então** tudo funciona.
3. **Dado** o app sem conexão, **quando** exibido, **então** mostra um aviso claro de "Sem conexão".
4. **Dado** o que foi feito sem conexão, **quando** a conexão voltar, **então** os dados são enviados ao servidor automaticamente e o aviso some.
5. **Dado** uma ação que exige conexão (login, usuários e envio de proposta), **quando** tentada sem conexão, **então** o sistema avisa que precisa de conexão e não perde o que foi preenchido.
6. **Dado** dados ainda não sincronizados, **quando** o administrador olhar o orçamento, **então** vê a marca de "Aguardando sincronização".

## Regras e observações
- Funcionamento como PWA com cache e fila de sincronização (constituição, Princípio II).
- Não há backup no servidor (decisão dos donos): dados só no aparelho e no banco.
- A confirmar: resolução de conflito se o mesmo orçamento for editado em dois aparelhos (sugestão: vale a última alteração, avisando o usuário).

## Fora do escopo
- Edição offline do financeiro e dos usuários.

## Dependências
- HU-01, HU-05, HU-10 e HU-11.
