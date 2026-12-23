# Plano de implementação: HU-18 Usar o guia do instalador e do cliente

**Branch**: `018-hu-18-guia-do-instalador-e-do-cliente` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Duas listas de conferência por orçamento Aprovado (instalador e cliente), com progresso salvo no banco, contador por lista e assinatura final de entrega que registra data, hora e usuário e conclui a obra para o financeiro. O app reutiliza o componente de assinatura da HU-14.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01; no app, o componente `AssinaturaCampo` da HU-14.
- **Armazenamento**: PostgreSQL (`guia_etapas`, `entregas_obra`).
- **Testes**: JUnit 5, MockMvc e Testcontainers; Vitest e Testing Library; Playwright em 320, 390 e 820 px.
- **Plataforma**: servidor Linux em Docker Compose; PWA.
- **Desempenho**: marcar etapa em até 1 s (SC-001).
- **Restrições**: exige conexão; sem emoji; sem menção a ferramenta geradora; imagem de assinatura fora de log.
- **Escala**: 12 etapas por obra, dezenas de obras por mês.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem modelos editáveis e sem fotos (YAGNI). |
| II Celular e tablet, offline | Atende: alvos de toque confortáveis, 320/390/820; guia exige conexão (D7), em linha com a HU-22. |
| III Identidade e pt-BR | Atende: textos da HU, datas dd/mm/aaaa HH:mm, sem emoji. |
| IV Cálculos testados | Não se aplica (sem cálculo); regras de estado (assinar com pendência, duplicidade) têm testes antes. |
| V Segurança | Atende: Administrador, imagem e dados do cliente fora de log, limite de tamanho da imagem. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/018-hu-18-guia-do-instalador-e-do-cliente/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/guia-obra.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/guiaobra/
│   (GuiaObraController, GuiaObraService, ModeloGuia, repositórios, Models, DTOs, Requests, enum ListaGuia)
├── src/main/resources/db/migration/  (V18_1, V18_2)
└── src/test/java/br/com/artevidros/guiaobra/

vidro-app/
└── src/
    ├── components/relatorio/GuiaObra.tsx, Checklist.tsx
    ├── lib/orcamentos/relatorio/abas.ts   (registro da aba)
    ├── lib/guiaObra/api.ts
    └── tests/ e e2e/
```

## Fases

1. **Base**: migrações e modelos de etapas.
2. **Testes** (antes da implementação).
3. **API**: serviço, controlador, regras de entrega.
4. **App**: aba, listas, assinatura.
5. **Verificação**: quickstart, 320/390/820 px, pull request.

## Riscos

- O `AssinaturaCampo` da HU-14 é feito para a proposta; se não aceitar rótulo e retorno da imagem por parâmetro, T027 o parametriza sem mudar o comportamento da proposta.
- Armazenar imagem em `BYTEA` é aceitável para poucas obras; o limite de 200 KB evita crescimento.
- Entrega definitiva sem desfazer: o botão "Assinar" pede confirmação.
