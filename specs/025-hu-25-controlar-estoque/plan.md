# Plano de implementação: HU-25 Controlar o estoque

**Branch**: `025-hu-25-controlar-estoque` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Controle de estoque de materiais já cadastrados (HU-06): lista com marca "Baixo" e aviso de itens abaixo do mínimo, entrada e saída manuais com data, bloqueio de saldo negativo (regra no serviço e restrição no banco, com atualização atômica) e histórico imutável de movimentos. Só funciona online. A API ganha o módulo `business/estoque`; o app porta a tela `Estoque` do protótipo.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 (Spring Boot, JDBC, Flyway, PostgreSQL, security); Next.js App Router. Nenhuma biblioteca nova.
- **Armazenamento**: PostgreSQL (`estoque_itens`, `estoque_movimentos`); nada guardado no aparelho.
- **Testes**: JUnit 5 e MockMvc, Testcontainers PostgreSQL (repositório e concorrência); Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista de 500 itens em até 2 s (SC-005); poucos usuários simultâneos.
- **Restrições**: `BigDecimal` e `NUMERIC`; sem negativo; exige conexão; sem emoji; sem assinatura de ferramentas.
- **Escala**: centenas de itens, dois usuários.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio e escopo enxuto | Atende: sem reserva, inventário ou baixa automática (YAGNI). |
| II Celular e tablet, offline | Atende: tela verificada em 320/390/820; offline não exigido para estoque e declarado (D7), com aviso claro. |
| III Identidade e pt-BR | Atende: textos em português, vírgula decimal, datas dd/mm/aaaa, sem emoji. |
| IV Cálculos corretos e testados | Atende: saldo com `BigDecimal`; regras de saldo e "Baixo" têm testes antes da implementação. |
| V Segurança e privacidade | Atende: `@PreAuthorize` na classe, rotas herdadas protegidas, sem dado pessoal. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/025-hu-25-controlar-estoque/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/estoque.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/estoque/
│   (EstoqueItemModel, EstoqueMovimentoModel, DTOs, Requests, Mapper, Repository, Service, Validation, Controller)
├── src/main/resources/db/migration/  (V25_1__criar_estoque_itens.sql, V25_2__criar_estoque_movimentos.sql)
└── src/test/java/br/com/artevidros/estoque/  (testes de serviço, concorrência, repositório, controller)

vidro-app/
└── src/
    ├── app/sistema/estoque/page.tsx
    ├── components/estoque/  (EstoqueLista, MovimentoForm, ItemEstoqueForm, HistoricoMovimentos)
    ├── lib/estoque/         (api.ts, quantidade.ts)
    └── tests/ e e2e/
```

`vidro-infra` não muda. A documentação fica em `vidro-docs`.

## Fases

1. **Base**: migrações e esqueleto do módulo.
2. **Regra de estoque (API)**: testes primeiro (quantidade por unidade, saldo, concorrência, "Baixo"), depois repositório atômico, serviço e controlador.
3. **App**: tela, formulários, aviso do topo, estado offline.
4. **Verificação**: 320/390/820, medições SC-001 e SC-005, quickstart e pull request.

## Riscos

- Dependência da forma final da tabela `materiais` e do vínculo `fornecedor_id` (HU-06 e HU-21), ainda sem spec no repositório quando esta foi escrita; ajustar nomes se divergirem.
- Dois itens de estoque para materiais "iguais" cadastrados em duplicidade: fora do controle desta HU (limpeza no cadastro de materiais).
- Sem baixa automática, o saldo depende de disciplina de lançamento; registrado como limitação aceita.
