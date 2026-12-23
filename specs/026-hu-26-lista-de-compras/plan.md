# Plano de implementação: HU-26 Gerar a lista de compras por fornecedor

**Branch**: `026-hu-26-lista-de-compras` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Consulta calculada que reúne as necessidades de material de um orçamento Aprovado (barras do plano de corte, m² do projeto para têmpera, ferragens e acessórios dos itens), abate o estoque por padrão, agrupa por fornecedor com subtotais e totais em `BigDecimal` e exporta o mesmo resultado em .xlsx. Sem tabelas novas, sem arquivo guardado, só online. A API ganha o módulo `business/listacompras`; o app porta a tela `Compras` do protótipo.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 mais `org.dhatim:fastexcel` (escrita .xlsx) e `fastexcel-reader` (teste); Next.js App Router.
- **Armazenamento**: nenhum novo. Leitura de `orcamentos`, `materiais`, `fornecedores` e `estoque_itens`; nada guardado no aparelho.
- **Testes**: JUnit 5 com dados simulados das interfaces de consulta, MockMvc, leitura do .xlsx com `fastexcel-reader`; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: lista com até 30 materiais em até 3 s (SC-001).
- **Restrições**: `BigDecimal` e arredondamentos definidos; exige conexão; sem dados pessoais do cliente no arquivo; sem emoji; sem assinatura de ferramentas.
- **Escala**: dezenas de materiais por orçamento.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio e escopo enxuto | Atende: sem pedido ao fornecedor, reserva ou comparação de preços (YAGNI). |
| II Celular e tablet, offline | Atende: tela verificada em 320/390/820; offline não exigido e declarado (FR-012), com aviso. |
| III Identidade e pt-BR | Atende: R$ com vírgula, textos em português, arquivo com o nome Arte Vidros, sem emoji. |
| IV Cálculos corretos e testados | Atende: agrupamento, abatimento, arredondamento e totais têm testes antes da implementação. |
| V Segurança e privacidade | Atende: `@PreAuthorize` na classe, arquivo sem dados do cliente, nada gravado em disco. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/026-hu-26-lista-de-compras/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/lista-compras.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── pom.xml  (fastexcel, fastexcel-reader em teste)
├── src/main/java/br/com/artevidros/business/listacompras/
│   ├── ListaComprasController, ListaComprasService, CalculoListaCompras, ExcelExportService
│   ├── dto/ (ListaComprasDTO, GrupoFornecedorDTO, LinhaListaComprasDTO)
│   └── fonte/ (PlanoCorteConsulta, ProjetoTemperaConsulta, ItensMaterialConsulta, OrcamentoConsulta, EstoqueConsulta, NecessidadeMaterial e adaptadores)
└── src/test/java/br/com/artevidros/listacompras/

vidro-app/
└── src/
    ├── app/sistema/compras/page.tsx
    ├── components/compras/  (SeletorOrcamento, ListaCompras, GrupoFornecedor)
    ├── lib/compras/api.ts
    └── tests/ e e2e/
```

`vidro-infra` não muda. Sem migração Flyway.

## Fases

1. **Base**: dependências, interfaces de consulta e adaptadores.
2. **Cálculo e exportação (API)**: testes primeiro (agrupamento, barras, m², abatimento, totais, status, Excel), depois serviço, exportador e controlador.
3. **App**: seletor de orçamento, lista, chave de abatimento, exportação, estado offline.
4. **Verificação**: 320/390/820, medição SC-001, quickstart e pull request.

## Riscos

- As HU-16, HU-17, HU-21 e HU-25 ainda não tinham spec no repositório quando esta foi escrita; os nomes e formatos consumidos são suposições isoladas nas interfaces de consulta e em `analise.md`.
- O plano de corte pode identificar perfil por linha de alumínio (preço por metro, HU-07) e não por material do cadastro; nesse caso o adaptador procura o material de perfil correspondente, e a falta dele aparece como "Material não cadastrado".
- Sem reserva de estoque, dois orçamentos podem contar o mesmo saldo; a tela avisa.
- Biblioteca de planilha pode ser trocada sem mudar o contrato.
