# Plano de implementação: HU-22 Usar o app offline na visita técnica

**Branch**: `022-hu-22-usar-offline-na-visita-tecnica` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

O app vira PWA instalável, guarda no aparelho a base de clientes, materiais, linhas, tipologias e rascunhos, permite calculadora, consulta de clientes e rascunhos sem rede, enfileira as alterações e as envia automaticamente quando a conexão volta. A API ganha o módulo `sincronizacao` (base e operações idempotentes) e a resolução de conflito por última alteração, com aviso e versão descartada preservada no aparelho.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; no app, `@serwist/next` (service worker) e `idb` (IndexedDB); testes com `fake-indexeddb`.
- **Armazenamento**: PostgreSQL (`sincronizacao_operacoes`, colunas novas em `orcamentos`); IndexedDB no aparelho.
- **Testes**: JUnit 5, MockMvc e Testcontainers (API); Vitest e Testing Library (app); Playwright com `context.setOffline` em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA em celular e tablet (Chrome e Safari).
- **Tipo**: aplicação web (app + API).
- **Desempenho**: abrir offline em 3 s (SC-001); 20 operações em 10 s (SC-006).
- **Restrições**: HTTPS (service worker exige); sem backup; sem emoji; sem menção a IA; sem cache de rotas sensíveis.
- **Escala**: dois aparelhos por dono, dezenas de rascunhos.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador; sem recurso especulativo (sem mesclagem campo a campo). |
| II Celular e tablet, offline | Atende: é a própria implementação do princípio; resolução de conflito definida aqui. |
| III Identidade e pt-BR | Atende: textos em português, ícones da logo oficial, sem emoji. |
| IV Cálculos testados | Atende: cálculo offline reutiliza o módulo testado; servidor recalcula com `BigDecimal` (SC-007, FR-019). |
| V Segurança e LGPD | Atende: sem cache de rotas sensíveis, dados mínimos, limpeza ao sair. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica. Complexidade justificada pela exigência explícita da constituição.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/022-hu-22-usar-offline-na-visita-tecnica/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/sincronizacao.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/
│   ├── sincronizacao/  (SincronizacaoController, SincronizacaoService, BaseService, ConflitoResolver,
│   │                    OperacaoSincronizadaModel/Repository, DTOs, TipoOperacao, ResultadoOperacao)
│   └── orcamentos/     (extensão da HU-11: editadoEm; a sincronização reutiliza o OrcamentoService)
├── src/main/resources/db/migration/  (V22_1__criar_operacoes_sincronizadas.sql, V22_2__preparar_orcamentos_para_sincronizacao.sql)
└── src/test/java/br/com/artevidros/sincronizacao/

vidro-app/
└── src/
    ├── app/manifest.ts  app/sw.ts  app/sistema/ (integração)
    ├── components/offline/   (AvisoConexao, MarcaPendente, ExigeConexao, AvisoConflito)
    ├── lib/offline/          (db, conectividade, base, fila, sincronizacao, conflitos)
    ├── public/icons/         (ícones 192, 512 e maskable)
    └── tests/ e e2e/

vidro-infra/
└── proxy: HTTPS obrigatório; cabeçalho Service-Worker-Allowed e cache de /sw.js sem cache longo
```

**Decisão de estrutura**: três repositórios tocados; spec só no `vidro-docs`.

## Fases

1. **Banco e API**: migrações, base, operações, conflito, recálculo.
2. **PWA**: manifesto, service worker, instalação.
3. **Base local e fila**: IndexedDB, conectividade, sincronização com trava e repetição.
4. **Telas**: aviso "Sem conexão", marca "Aguardando sincronização", ações que exigem conexão, aviso de conflito, integração de calculadora, clientes e rascunhos.
5. **Verificação**: e2e offline, conflito entre dois aparelhos, 320/390/820 px, quickstart.

## Riscos

- Safari e iOS limitam armazenamento e não têm Background Sync: por isso a sincronização também roda na abertura e por temporizador.
- Relógios diferentes entre aparelhos podem inverter a ordem em conflito: mitigado por aviso e versão preservada.
- Nomes de módulos de clientes e calculadora (HU-05 e HU-10) assumidos; o orçamento segue a HU-11 já escrita. Ajustar nas tarefas de integração.
- Perda do aparelho com fila pendente perde o que não sincronizou (sem backup, risco aceito pelos donos).
