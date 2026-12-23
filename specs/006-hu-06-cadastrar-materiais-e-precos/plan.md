# Plano de implementação: HU-06 Cadastrar materiais e preços

**Branch**: `006-hu-06-cadastrar-materiais-e-precos` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Cadastro de materiais (vidro, ferragem, perfil e acessório) com unidade e preço decimal exato, busca, inativação e remoção protegida por uso. A API nasce com o módulo `materiais` isolado dos orçamentos, que guardam cópia do preço; o app porta a tela do protótipo, aceita vírgula decimal sem arredondar em silêncio e deixa os preços disponíveis offline, somente leitura, pela base local da HU-22.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; ArchUnit (teste de arquitetura); no app, `idb` e `fake-indexeddb` (HU-22).
- **Armazenamento**: PostgreSQL (`materiais`); IndexedDB no aparelho (armazém `materiais`, HU-22).
- **Testes**: JUnit 5 e MockMvc, Testcontainers, ArchUnit (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px, com modo offline.
- **Plataforma**: Docker Compose em servidor Linux; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista em até 2 s em 4G e busca em menos de 300 ms (SC-001).
- **Restrições**: decimal exato (`BigDecimal`, `NUMERIC`), sem `double`; sem emoji.
- **Escala**: dezenas a poucas centenas de materiais; sem paginação até 500.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só o Administrador; sem preço por cliente ou plano; sem recurso especulativo (sem lote, sem histórico). |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820; preços disponíveis offline na base local; edição exige conexão. |
| III Identidade e pt-BR | Atende: R$ com vírgula, unidades m², un, kit e barra, textos em português, sem emoji. |
| IV Cálculos testados | Atende: regra de preço (decimal exato, 2 casas, recusa sem arredondar, 1000 valores) escrita como testes antes da implementação (T004 e T021). |
| V Segurança e privacidade | Atende: ADMIN em todo controlador, sem dado de cliente, sem log de valores. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a exceção à exclusão lógica (remoção física sem uso) está justificada na pesquisa (D6) e na análise.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/006-hu-06-cadastrar-materiais-e-precos/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/materiais.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/materiais/
│   MaterialModel, MaterialDTO, MaterialRequest, MaterialMapper, MaterialRepository,
│   MaterialService, MaterialValidation, MaterialController,
│   CategoriaMaterial, UnidadeMaterial, VinculoMaterialVerificador
├── src/main/resources/db/migration/  (V6_1__criar_materiais.sql)
└── src/test/java/br/com/artevidros/materiais/

vidro-app/
└── src/
    ├── app/sistema/materiais/page.tsx
    ├── components/  (Materiais.tsx, MaterialForm.tsx)
    ├── lib/dinheiro.ts, lib/materiais/  (api.ts, repositorioMateriais.ts)
    └── tests/ e e2e/

vidro-infra/
└── scripts/exemplo-materiais.sql  (só desenvolvimento, preços fictícios)
```

**Decisão de estrutura**: módulo `materiais` novo, sem dependência dos módulos de orçamentos e estoque, que o estendem por interface. O Spec Kit e a spec ficam só no `vidro-docs`.

## Fases

1. **Base da API**: migração, enums, modelo, validação e normalização de preço e nome.
2. **API**: serviço (lista, busca, cadastro, edição, inativar, remover com uso), controlador, teste de arquitetura.
3. **App**: `dinheiro.ts`, lista e busca, formulário, inativar e remover.
4. **Offline**: repositório de materiais com base local, somente leitura, e avisos de conexão.
5. **Verificação**: e2e, conferência em 320/390/820, quickstart e pull request.

## Riscos

- O congelamento de preço depende de a HU-11 guardar cópia do nome e do preço e congelar no envio (HU-11 FR-011); o teste de arquitetura e o teste de isolamento (T012 e T013) protegem a parte desta HU.
- `VinculoMaterialVerificador` só ganha implementação nas HU-11 e HU-25; até lá a remoção nunca encontra uso, mas a chave estrangeira futura impede a remoção indevida (conferir nos testes da HU-11).
- A remoção física não deixa marca para a sincronização incremental da HU-22 (impacto registrado em `analise.md`).
- Arredondamento no app: converter texto decimal para `Number` só para exibição; a regra de exatidão (SC-002) tem teste com 1000 valores (T021).
