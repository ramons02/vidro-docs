# Plano de implementação: HU-05 Cadastrar clientes

**Branch**: `005-hu-05-cadastrar-clientes` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Cadastro de clientes com lista, busca por nome (sem acento) e telefone, formulário, WhatsApp, histórico por contrato e remoção protegida por vínculos. A API nasce com o módulo `clientes` (tabela `clientes`, contratos para orçamentos e obras); o app porta a tela do protótipo e funciona sem conexão para consultar e cadastrar, usando a base local e a fila da HU-22.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; no app, `idb` e `fake-indexeddb` (já previstos pela HU-22).
- **Armazenamento**: PostgreSQL (`clientes`); IndexedDB no aparelho (armazém `clientes` e fila, HU-22).
- **Testes**: JUnit 5 e MockMvc, Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px, com modo offline.
- **Plataforma**: Docker Compose em servidor Linux; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista em até 2 s em 4G e busca em menos de 300 ms (SC-001).
- **Restrições**: LGPD (sem dado pessoal em log), uso offline, sem emoji.
- **Escala**: centenas de clientes; sem paginação até 500.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só o Administrador; sem multiempresa; sem recurso especulativo (sem importação, sem fusão). |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820; consulta e cadastro novo funcionam offline pela base local e fila (HU-22). |
| III Identidade e pt-BR | Atende: textos em português, telefone no formato brasileiro, sem emoji. |
| IV Cálculos testados | Não se aplica (sem cálculo); normalização de busca e telefone ganham testes antes da implementação. |
| V Segurança e privacidade | Atende: só dados necessários, sem log de dados pessoais, base local apagada ao sair, remoção definitiva sem vínculo (LGPD). |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a exceção à exclusão lógica (remoção física sem vínculo) está justificada na pesquisa (D5) e na análise.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/005-hu-05-cadastrar-clientes/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/clientes.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/clientes/
│   ClienteModel, ClienteDTO, ClienteRequest, ClienteMapper, ClienteRepository,
│   ClienteService, ClienteValidation, ClienteController,
│   VinculoClienteVerificador, HistoricoClienteFonte, HistoricoItemDTO
├── src/main/resources/db/migration/  (V5_1__criar_clientes.sql)
└── src/test/java/br/com/artevidros/clientes/

vidro-app/
└── src/
    ├── app/sistema/clientes/page.tsx
    ├── components/  (Clientes.tsx, ClienteForm.tsx, ClienteDetalhe.tsx)
    ├── lib/clientes/  (api.ts, repositorioClientes.ts, normalizarBusca.ts, telefone.ts)
    └── tests/ e e2e/
```

**Decisão de estrutura**: módulo `clientes` novo, independente dos módulos de orçamentos e obras, que o estendem por interfaces. O Spec Kit e a spec ficam só no `vidro-docs`.

## Fases

1. **Base da API**: migração, modelo, normalização, validações.
2. **API**: serviço (lista, busca, cadastro idempotente, edição, desativar, remover com vínculo), controlador, histórico.
3. **App**: lista e busca, formulário, WhatsApp, detalhe com histórico, remoção e desativação.
4. **Offline**: repositório de clientes com base local, cadastro em fila, marca de pendência.
5. **Verificação**: e2e online e offline, conferência em 320/390/820, quickstart e pull request.

## Riscos

- Depende da HU-22 para a base local e a fila; o tipo `CRIAR_CLIENTE`, o campo `cidade` local e o `idLocal` do cliente precisam entrar nela (registrado em `analise.md`).
- Os contratos `VinculoClienteVerificador` e `HistoricoClienteFonte` só ganham implementação nas HU-11 e HU-19; até lá a remoção nunca encontra vínculo, e a HU-11 deve incluir o teste de bloqueio.
- Sem paginação: acima de 500 clientes a lista pesa; nova especificação trata o caso.
- Normalização de busca duplicada em Java e TypeScript pode divergir; os testes dos dois lados usam os mesmos casos (T004 e T018).
