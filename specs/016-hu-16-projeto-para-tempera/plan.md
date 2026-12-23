# Plano de implementação: HU-16 Gerar o projeto para têmpera

**Branch**: `016-hu-16-projeto-para-tempera` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Lista de vidros temperados calculada na API a partir dos itens do orçamento Aprovado, com a medida de cada vidro obtida da folha menos as folgas de vidro da linha. A API devolve a lista agrupada por fornecedor, guarda lapidação e furos por item, gera o PDF e registra os envios. O app mostra a aba "Projeto p/ têmpera" no relatório do orçamento Aprovado.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 mais Apache PDFBox 3 (a mesma da HU-13); sem dependência nova no app além da Web Share API do navegador.
- **Armazenamento**: PostgreSQL (`projeto_tempera_itens`, `envios_tempera`, colunas novas em `linhas_aluminio` e `materiais`). PDF não é guardado.
- **Testes**: JUnit 5 para o cálculo (puro, sem banco), MockMvc e Testcontainers para o controlador e os repositórios; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA.
- **Desempenho**: lista em até 2 s para 20 itens (SC-001).
- **Restrições**: `BigDecimal` em todo cálculo; envio exige conexão; sem emoji; sem menção a ferramenta geradora.
- **Escala**: dezenas de orçamentos por mês.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem multiempresa; só Administrador; sem recurso especulativo (sem pedido de compra). |
| II Celular e tablet, offline | Atende: aba verificada em 320/390/820; produção exige conexão por decisão (D7), alinhada à HU-22. |
| III Identidade e pt-BR | Atende: cm com vírgula, m², dd/mm/aaaa, logo no PDF, sem emoji. |
| IV Cálculos testados | Atende: testes do cálculo escritos antes (Fase 2); folgas parametrizadas por linha (D1); `BigDecimal` e `HALF_UP` definidos. |
| V Segurança | Atende: rotas de Administrador, dados do cliente fora de log. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/016-hu-16-projeto-para-tempera/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/projeto-tempera.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/
│   ├── projetotempera/   (Controller, Service, CalculoVidroService, Repository, Pdf, DTOs, Request, enums Lapidacao e CanalEnvio)
│   ├── linhas/           (campos de folga de vidro: Model, Request, DTO, Validation)
│   └── materiais/        (campos espessuraMm e temperado: Model, Request, DTO, Validation)
├── src/main/resources/db/migration/  (V16_1, V16_2, V16_3)
└── src/test/java/br/com/artevidros/projetotempera/

vidro-app/
└── src/
    ├── components/relatorio/ProjetoTempera.tsx, LapidacaoForm.tsx
    ├── components/linhas/LinhaForm.tsx   (campos de folga de vidro)
    ├── components/materiais/MaterialForm.tsx   (espessura e temperado)
    ├── lib/orcamentos/relatorio/abas.ts   (registro da aba)
    ├── lib/projetoTempera/api.ts
    └── tests/ e e2e/
```

**Decisão de estrutura**: o cálculo fica isolado em `CalculoVidroService`, sem acesso a banco, para ser testado primeiro e reutilizado pelo PDF.

## Fases

1. **Base**: migrações e campos de folga de vidro na linha.
2. **Testes do cálculo e da API** (antes da implementação).
3. **Implementação da API**: cálculo, repositório, serviço, PDF, controlador.
4. **App**: aba, formulário de lapidação, envio, campos de folga na linha.
5. **Verificação**: quickstart, 320/390/820 px, pull request.

## Riscos

- Nomes de tabelas e classes das HUs vizinhas foram conferidos nas specs delas (HU-06, HU-07, HU-11, HU-12, HU-15, HU-21); se mudarem na implementação, ajustar as consultas (ver `analise.md`).
- Folgas reais de vidro dependem dos donos e do fabricante; enquanto vazias o envio fica bloqueado.
- Compartilhamento de arquivo pelo navegador varia por aparelho; o plano de contingência é baixar o PDF e abrir o `wa.me` com a mensagem (o link `wa.me` não anexa arquivo, como na HU-13).
- As folgas de vidro ficam guardadas na primeira abertura; se a linha for corrigida depois, usar "Atualizar folgas da linha" antes do primeiro envio.
