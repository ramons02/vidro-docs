# Plano de implementação: HU-08 Consultar a biblioteca de tipologias

**Branch**: `008-hu-08-consultar-biblioteca-de-tipologias` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Biblioteca de tipologias em cartões com desenho, nome e categoria, filtros no aparelho, faixa de linhas de alumínio e botão "Usar" que abre um novo orçamento. A API cria a tabela `tipologias` (completa, usada também pela HU-09), carrega 12 tipologias de amostra e expõe só leitura; o app porta a tela do protótipo e guarda a biblioteca para uso offline.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 e da HU-07; Next.js App Router; IndexedDB pelo módulo offline da HU-22 (armazéns `tipologias` e `linhas`).
- **Armazenamento**: PostgreSQL (`tipologias`, FK para `linhas_aluminio`); no aparelho, lista de tipologias e de linhas ativas.
- **Testes**: JUnit 5, MockMvc, Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista de dezenas a poucas centenas de registros; tela em até 2 s (SC-001).
- **Restrições**: consulta offline; sem emoji; somente leitura nesta HU.
- **Escala**: meta de 50 ou mais esquadrias, mais os vidros.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador; sem importação de fabricantes. |
| II Celular e tablet, offline | Atende: grade 2 colunas no celular, verificada em 320/390/820; biblioteca e linhas em cache; "Usar" offline cria rascunho local. |
| III Identidade e pt-BR | Atende: rótulos em português, cores índigo e ciano do protótipo, sem emoji. |
| IV Cálculos testados | Não há cálculo aqui; a regra de qual valor vale (tipologia ou linha) fica documentada para a HU-12 e testada lá. |
| V Segurança | Atende: `@PreAuthorize` na classe; leitura somente; sem dado pessoal. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/008-hu-08-consultar-biblioteca-de-tipologias/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/tipologias.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/tipologias/
│   (TipologiaModel, TipologiaDTO, TipologiaMapper, TipologiaRepository, TipologiaService, TipologiaController)
├── src/main/resources/db/migration/  (V8_1__criar_tipologias.sql, V8_2__carga_biblioteca_inicial.sql)
└── src/test/java/br/com/artevidros/tipologias/

vidro-app/
└── src/
    ├── app/sistema/tipologias/page.tsx
    ├── components/tipologias/  (DesenhoTipologia, CartaoTipologia, FiltrosTipologia, PainelLinhas)
    ├── lib/tipologias/  (api.ts, cache.ts, filtros.ts, tipos.ts, usar.ts)
    └── tests/tipologias/

vidro-infra/  (sem alteração)
```

**Decisão de estrutura**: dois repositórios de código tocados, mais a documentação em `vidro-docs`.

## Fases

1. **Base da API**: migrações, carga de amostra e módulo somente de leitura.
2. **App**: desenho, cartões, filtros, faixa de linhas, estados e cache.
3. **Ligação com orçamentos**: endereço de "Usar".
4. **Verificação**: 320/390/820, quickstart e pull request.

## Riscos

- A HU-11 e a HU-12 precisam ler `?tipologia=<id>`; se atrasarem, "Usar" abre o novo orçamento sem o item (registrado em `analise.md`).
- A meta de 50 esquadrias depende de medidas dos donos; não bloqueia a entrega.
- A base de sincronização da HU-22 precisa levar todos os campos da tipologia (research D7).
- A tabela é compartilhada com a HU-09; mudanças de coluna aqui afetam o cadastro das próprias.
