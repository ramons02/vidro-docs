# Plano de implementação: HU-27 Gerar contratos e recibos

**Branch**: `027-hu-27-contratos-e-recibos` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Contrato de prestação de serviços e recibos gerados a partir de um orçamento Aprovado. O contrato nasce de um modelo editável e versionado, com campos substituídos por função pura e guardado já preenchido; o recibo é um comprovante numerado, com soma limitada ao valor do orçamento. PDF com a logo gerado sob demanda (sem guardar arquivo) e envio por compartilhamento do aparelho ou link do WhatsApp, sem link público. Só online. A API ganha os módulos `business/contratos` e `business/recibos`; o app porta a tela `Contratos` do protótipo e adiciona o editor do modelo.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 mais o gerador de PDF da HU-13 (reutilizado; se não houver componente genérico, extrair o mínimo para `core/pdf`); `pdfbox` apenas em teste; Next.js App Router.
- **Armazenamento**: PostgreSQL (`modelos_contrato`, `contratos`, `recibos`); nada guardado no aparelho nem PDFs no servidor.
- **Testes**: JUnit 5 e MockMvc, Testcontainers PostgreSQL; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA em celular e tablet.
- **Tipo**: aplicação web (app + API).
- **Desempenho**: contrato em até 3 toques e PDF em até 5 s (SC-001); poucos usuários simultâneos.
- **Restrições**: `BigDecimal`; texto do modelo é só exemplo, sem dados jurídicos inventados; exige conexão; sem emoji; sem assinatura de ferramentas.
- **Escala**: dezenas de contratos e recibos por mês.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio e escopo enxuto | Atende: um modelo único editável, sem assinatura eletrônica, valor por extenso ou lançamento automático (YAGNI). |
| II Celular e tablet, offline | Atende: telas verificadas em 320/390/820; envio de documentos exige conexão e fica declarado (FR-015). |
| III Identidade e pt-BR | Atende: logo oficial, R$ com vírgula, datas dd/mm/aaaa, textos em português, sem emoji. |
| IV Cálculos corretos e testados | Atende: entrada e restante em `BigDecimal` com soma exata; testes antes da implementação. |
| V Segurança e privacidade | Atende: `@PreAuthorize` nas classes, sem link público, telefone não gravado, sem dados pessoais em log. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. A revisão jurídica do texto fica com os donos (D5). |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/027-hu-27-contratos-e-recibos/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/documentos.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/
│   ├── contratos/  (ModeloContratoModel, ContratoModel, DTOs, Requests, Mappers, Repositories, Services, Validation,
│   │                ContratoRenderizador, ContratoPdfService, ModeloContratoController, ContratoController)
│   └── recibos/    (ReciboModel, DTOs, Request, Mapper, Repository, Service, Validation, ReciboPdfService, ReciboController)
├── src/main/resources/db/migration/  (V27_1__criar_modelos_contrato.sql, V27_2__criar_contratos.sql, V27_3__criar_recibos.sql)
└── src/test/java/br/com/artevidros/{contratos,recibos}/

vidro-app/
└── src/
    ├── app/sistema/documentos/page.tsx
    ├── components/documentos/  (ContratoPapel, FormGerarContrato, ReciboPapel, ReciboForm, EditorModelo)
    ├── lib/documentos/         (api.ts, compartilhar.ts)
    └── tests/ e e2e/
```

`vidro-infra` não muda. A documentação fica em `vidro-docs`.

## Fases

1. **Base**: migrações, esqueleto dos módulos e verificação do gerador de PDF.
2. **Regras e documentos (API)**: testes primeiro (substituição de campos, modelo versionado, contrato, recibo, PDF), depois serviços e controladores.
3. **App**: abas Contrato e Recibo, geração, PDF, envio, editor do modelo, estado offline.
4. **Verificação**: 320/390/820, medição SC-001, quickstart e pull request.

## Riscos

- O gerador de PDF e a logo dependem da HU-13, sem spec no repositório quando esta foi escrita; se o componente não for genérico, esta HU extrai o mínimo para `core/pdf`.
- O modelo de exemplo não é revisão jurídica; o aviso na tela e a decisão D5 tratam o risco, mas um contrato mal redigido segue sendo responsabilidade dos donos.
- Sem a API oficial do WhatsApp não há confirmação de entrega, e o compartilhamento com arquivo não funciona em todos os navegadores; o plano prevê o caminho alternativo (baixar e abrir a conversa).
- O orçamento Aprovado precisa expor número, valor, descrição dos itens e cliente (nome e telefone); diferenças de formato ficam isoladas na interface de consulta.
