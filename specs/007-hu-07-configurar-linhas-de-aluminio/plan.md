# Plano de implementação: HU-07 Configurar linhas de alumínio

**Branch**: `007-hu-07-configurar-linhas-de-aluminio` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Cadastro simples (listar, criar, editar, inativar e reativar) das linhas de perfil de alumínio, com preço por metro, trespasse e desconto de altura guardados em tipo decimal exato e sempre editáveis. A API ganha o módulo `linhasaluminio` sobre o `core/` da HU-01; o app ganha a tela de linhas e um cache local da lista ativa para uso offline.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 (Spring Boot, JDBC, Flyway, PostgreSQL, Security); Next.js App Router; IndexedDB pelo módulo offline da HU-22 (armazém `linhas`).
- **Armazenamento**: PostgreSQL (`linhas_aluminio`); no aparelho, lista de linhas ativas (sem dado pessoal).
- **Testes**: JUnit 5, MockMvc e Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista com dezenas de linhas no máximo; resposta em menos de 1 s.
- **Restrições**: valor decimal exato; sem exclusão física; consulta offline; sem emoji.
- **Escala**: de 3 a 20 linhas.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador, sem recurso especulativo (sem cores, sem histórico). |
| II Celular e tablet, offline | Atende: tela verificada em 320/390/820; lista ativa consultável offline (D7). |
| III Identidade e pt-BR | Atende: R$ com vírgula, cm, sem emoji. |
| IV Cálculos testados | Atende: descontos parametrizados por linha; `BigDecimal`; testes de validação e de ida e volta dos valores antes da implementação. |
| V Segurança | Atende: `@PreAuthorize` na classe, `ControllersProtegidosTest`, sem dado pessoal. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/007-hu-07-configurar-linhas-de-aluminio/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/linhas-aluminio.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/linhasaluminio/
│   (LinhaAluminioModel, LinhaAluminioRequest, LinhaAluminioDTO, LinhaAluminioMapper,
│    LinhaAluminioRepository, LinhaAluminioService, LinhaAluminioValidation, LinhaAluminioController)
├── src/main/resources/db/migration/V7_1__criar_linhas_aluminio.sql
└── src/test/java/br/com/artevidros/linhasaluminio/  (validação, repositório, controlador)

vidro-app/
└── src/
    ├── app/sistema/linhas-aluminio/page.tsx
    ├── components/linhas/  (ListaLinhas, FormularioLinha, ConfirmarInativar)
    ├── lib/linhas/  (api.ts, cache.ts, tipos.ts)
    ├── lib/decimal.ts  (leitura e formatação pt-BR, compartilhada)
    └── tests/linhas/

vidro-infra/  (sem alteração)
```

**Decisão de estrutura**: dois repositórios de código tocados, mais a documentação em `vidro-docs`.

## Fases

1. **Base da API**: migração e módulo criado com a skill `java-arquitetura`.
2. **Regras**: validação, cadastro, edição, inativação, sem exclusão (testes antes).
3. **App**: utilitário decimal, tela, formulário, confirmação de inativar e cache offline.
4. **Verificação**: 320/390/820, quickstart e pull request.

## Riscos

- Os valores reais das linhas ainda não foram informados; a tela os recebe sem depender de código.
- A cópia dos parâmetros no envio do orçamento é responsabilidade da HU-12 e da HU-13; se for esquecida, orçamentos fechados mudam. Registrado como requisito nelas (FR-007).
- O utilitário `lib/decimal.ts` pode já existir pela HU-06; reaproveitar em vez de duplicar.
- O banco `vidro-offline` e a base completa pertencem à HU-22; se ela ainda não existir na implementação, o adaptador cria só o armazém `linhas` com o nome definido lá.
