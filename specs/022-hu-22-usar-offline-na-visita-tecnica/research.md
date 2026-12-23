# Pesquisa e decisões: HU-22 Usar o app offline na visita técnica

## D1. PWA e service worker
- **Decisão**: `app/manifest.ts` do Next.js e service worker gerado com Serwist (`@serwist/next`), com precache do shell e das rotas `/sistema` e das páginas estáticas, e estratégia `NetworkOnly` para `/api`.
- **Por quê**: o App Router não traz service worker pronto; Serwist é a opção mantida para Next.js. Dados de negócio NÃO ficam no cache HTTP e sim no IndexedDB, onde há controle de limpeza.
- **Alternativas**: service worker escrito à mão (descartada: mais código para manter); cache de respostas da API pelo service worker (descartada: mistura dados sensíveis com cache de arquivos).

## D2. Armazenamento local
- **Decisão**: IndexedDB com a biblioteca `idb`, banco `vidro-offline` com os armazéns `meta`, `clientes`, `materiais`, `linhas`, `tipologias`, `orcamentos`, `fila`, `descartadas` e `resumoInicio` (usado pela HU-23).
- **Por quê**: estruturado, assíncrono e com capacidade para os volumes previstos; `localStorage` é pequeno e síncrono.
- **Persistência**: pedir `navigator.storage.persist()` após o primeiro login para reduzir o risco de o navegador apagar a base.

## D3. Escopo offline
- **Decisão**: offline apenas para calculadora, consulta de clientes (leitura) e criar e editar rascunho de orçamento. Tudo mais exige conexão com aviso (FR-012).
- **Por quê**: texto da constituição (Princípio II) e da HU; cada recurso offline extra é complexidade de conflito (YAGNI).

## D4. Fila de sincronização
- **Decisão**: fila durável no IndexedDB; cada operação tem `chave` UUID gerada no aparelho. O envio é em lote ordenado para `POST /api/sincronizacao/operacoes`; a API grava a chave e a resposta em `sincronizacao_operacoes` e, se a chave repetir, devolve a resposta guardada.
- **Gatilhos**: evento `online`, abertura do app, `visibilitychange` para visível e temporizador de 30 s com fila pendente. Background Sync do navegador é usado quando existir, mas não é requisito (não há em todos os navegadores).
- **Trava**: Web Locks API (`navigator.locks`) para uma sincronização por vez entre abas, com reserva por marca de tempo em `meta` quando indisponível.
- **Repetição**: espera 30 s, 1 min, 2 min, até 5 min; operação com erro de validação (4xx) vira "Com erro" e não repete sozinha.

## D5. Resolução de conflito (decisão recomendada pela HU)
- **Decisão**: última alteração vale, com aviso. Cada edição leva `versaoBase` (a `versao` do orçamento em que a edição partiu, campo que a HU-11 já tem) e `editadoEm` (horário do aparelho). Se `versaoBase` é igual à `versao` do servidor, aplica. Se difere, compara `editadoEm` com a nova coluna `editado_em` (horário da última edição aceita; `atualizado_em` da HU-11 é o instante de gravação no servidor e não serve, pois uma edição offline sincronizada tem gravação posterior à edição): o mais recente vence; empate vence o servidor. O `PUT` com 409 da HU-11 continua valendo; o app reenvia a edição por esta rota (FR-025).
- **Por quê**: poucos usuários (os dois donos); mesclar campo a campo é complexidade sem retorno. O aviso e a cópia descartada evitam perda silenciosa.
- **Relógios**: o servidor limita `editadoEm` ao horário atual (tolerância de 5 minutos para o futuro). Risco aceito: relógios muito diferentes entre aparelhos podem inverter a ordem; mitigado pelo aviso e pela versão preservada.
- **Aviso**: o aparelho que perdeu recebe `DESCARTADA_POR_CONFLITO` e guarda a cópia; o aparelho que venceu não é avisado na hora; o outro aparelho, ao sincronizar, vê `APLICADA_COM_AVISO` quando sobrescreve alteração de terceiro, e quem teve a alteração sobrescrita vê o aviso na próxima baixada da base (campo `avisos` da base).

## D6. Número do orçamento
- **Decisão**: o número oficial (#0149) é atribuído só pelo servidor na sincronização; offline mostra "Sem número". O vínculo é por `idLocal` (UUID).
- **Por quê**: números sequenciais gerados em dois aparelhos colidiriam. Coerente com a HU-11 (`numero` vem de `orcamento_numero_seq`; offline mostra "Sem número").

## D7. Recálculo
- **Decisão**: o `OrcamentoService` da HU-11 já recalcula tudo ao gravar (HU-11 FR-016); a sincronização o reutiliza e o app compara o `valorTotal` devolvido com a prévia local e avisa se mudou.
- **Por quê**: o servidor é a fonte da verdade dos valores; evita divergência por preço atualizado no meio do caminho (regra da HU-06: rascunho usa o preço atual).

## D8. Segurança e privacidade
- **Decisão**: o service worker não guarda `/api/auth`, usuários nem financeiro; a base local só tem dados necessários; "Sair" limpa o IndexedDB depois de sincronizar ou de confirmação (HU-01 T034); o aparelho perdido é risco residual, mitigado pelo "Sair" e pela expiração de sessão. Sem criptografia local adicional (YAGNI para dois donos; revisar se a equipe crescer).
- **Por quê**: constituição V e LGPD (coletar só o necessário).

## D9. Estrutura do código
- **API**: módulo `business/sincronizacao` (Controller, Service, BaseService, ConflitoResolver, OperacaoRepository, DTOs), `JdbcTemplate`, Flyway `V22_1` e `V22_2`. A sincronização chama o `OrcamentoService` (HU-11), sem duplicar regra de orçamento; o serviço passa a gravar `editado_em` em toda edição.
- **App**: `vidro-app/src/lib/offline/` (db, conectividade, base, fila, sincronizacao, conflitos), componentes `AvisoConexao`, `MarcaPendente`, `ExigeConexao`, `AvisoConflito`, service worker em `vidro-app/src/app/sw.ts`.
- **Testes**: Vitest com `fake-indexeddb`; Playwright com `context.setOffline`.
