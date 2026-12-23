# Plano de implementação: HU-09 Cadastrar tipologia própria

**Branch**: `009-hu-09-cadastrar-tipologia-propria` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Formulário "+ Nova tipologia" na biblioteca, com desenho e, em alumínio, prévia da lista de corte calculada no aparelho para um vão de exemplo de 200 por 120 cm, mais gravação e exclusão lógica das tipologias próprias. A API ganha `POST` e `DELETE` no `TipologiaController` da HU-08 e um índice de nome único; o app ganha o formulário, a prévia e a função pura `listaDeCorte`, reaproveitada depois pela HU-12.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01, HU-07 e HU-08; `decimal.js` no app (já adotado pela HU-11).
- **Armazenamento**: PostgreSQL (`tipologias`, índice `uk_tipologias_nome_ativo`); no aparelho, armazéns `tipologias` e `linhas` da HU-22.
- **Testes**: JUnit 5, MockMvc, Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: prévia em menos de 200 ms por alteração (SC-002).
- **Restrições**: decimal exato; arredondamento HALF_UP a 1 casa; parâmetros nunca fixos no código; salvar exige conexão; sem emoji.
- **Escala**: dezenas de tipologias próprias.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador; sem edição nem duplicação (YAGNI). |
| II Celular e tablet, offline | Atende: formulário e prévia verificados em 320/390/820; funcionam offline com linhas guardadas; salvar exige conexão (decisão D6). |
| III Identidade e pt-BR | Atende: textos em português, cm, sem emoji. |
| IV Cálculos testados | Atende: `listaDeCorte` nasce de testes com vetores (P1 a P9), `decimal.js`, HALF_UP a 1 casa, parâmetros vindos da linha e da tipologia. |
| V Segurança | Atende: `@PreAuthorize` na classe; `propria` nunca vem do cliente; validação repetida na API. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/009-hu-09-cadastrar-tipologia-propria/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/tipologias-proprias.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/tipologias/
│   (TipologiaRequest, TipologiaValidation; acréscimos em TipologiaService, TipologiaRepository e TipologiaController)
├── src/main/resources/db/migration/V9_1__indice_nome_tipologia.sql
└── src/test/java/br/com/artevidros/tipologias/

vidro-app/
└── src/
    ├── components/tipologias/  (FormularioTipologia, PreviaListaCorte, ConfirmarExclusao)
    ├── lib/esquadria/listaCorte.ts
    ├── lib/tipologias/  (api.ts, cache.ts: acréscimos)
    └── tests/tipologias/, tests/esquadria/

vidro-infra/  (sem alteração)
```

**Decisão de estrutura**: dois repositórios de código tocados, mais a documentação em `vidro-docs`.

## Fases

1. **Regra de cálculo (testes primeiro)**: vetores e `listaDeCorte` no app.
2. **API**: índice, validação, cadastro e exclusão lógica.
3. **App**: formulário, prévia, exclusão e atualização do cache.
4. **Verificação**: 320/390/820, quickstart e pull request.

## Riscos

- Divergência entre a prévia (app) e o cálculo do orçamento (HU-12): mitigada pelos mesmos vetores (V1, V3 a V6 da HU-12 equivalem a P1, P3 a P6) e pela regra de reaproveitar `listaCorte.ts` na HU-12.
- O teste da HU-08 que espera 405 em `DELETE` precisa ser atualizado nesta HU (tarefa T010).
- Valores reais das linhas ainda não informados; a prévia usa os que estiverem cadastrados.
