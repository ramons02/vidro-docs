# Plano de implementação: HU-10 Usar a calculadora na visita técnica

**Branch**: `010-hu-10-calculadora` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Calculadora de vidro que roda no aparelho, inclusive sem conexão: largura, altura, quantidade e tipo de vidro dão a área em m² e o valor em R$ na hora, com arredondamento definido e testado, e um botão "Usar no orçamento" que abre um novo orçamento com o item preenchido. A regra crítica nasce de testes e de um arquivo de vetores compartilhado entre a API (`BigDecimal`) e o app (`decimal.js`); a calculadora não cria rota de API nem grava dados.

## Contexto técnico

- **Linguagem**: Java 25 (API, só classes puras); TypeScript estrito (app).
- **Dependências**: as da HU-01; `decimal.js` no app; vidros e preços da HU-06 pela base local da HU-22.
- **Armazenamento**: nenhum novo; lê o armazém `materiais` do banco offline da HU-22.
- **Testes**: JUnit 5 (classes puras, sem Spring); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px e com a rede desligada (`context.setOffline`).
- **Plataforma**: PWA em celular e tablet.
- **Tipo**: aplicação web (app) com regra espelhada na API.
- **Desempenho**: resultado em menos de 200 ms por alteração (SC-001).
- **Restrições**: decimal exato; HALF_UP; offline obrigatório; sem emoji.
- **Escala**: uso individual; sem requisitos de volume.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador; sem histórico nem recurso especulativo. |
| II Celular e tablet, offline | Atende: roda no aparelho e sem conexão (FR-010, SC-003); verificada em 320/390/820. |
| III Identidade e pt-BR | Atende: R$ com vírgula, cm e m², sem emoji. |
| IV Cálculos testados | Atende: testes antes da implementação, `BigDecimal` e `decimal.js`, arredondamento HALF_UP definido (FR-003), vetores compartilhados e preço vindo do cadastro. |
| V Segurança | Atende: tela atrás da guarda de rota; sem rota nova; nada enviado ao servidor; sem dado pessoal. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/010-hu-10-calculadora/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/calculo-vidro.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/orcamentos/calculo/  (Arredondamento, CalculoVidro, ResultadoVidro)
├── src/test/resources/calculo/vetores-calculo.json
└── src/test/java/br/com/artevidros/orcamentos/calculo/

vidro-app/
└── src/
    ├── app/sistema/calculadora/page.tsx
    ├── components/calculadora/  (FormularioCalculadora, ResultadoCalculadora)
    ├── lib/orcamentos/calculo.ts
    ├── lib/calculadora/  (entrada.ts, vidros.ts, usar.ts)
    └── tests/  (calculo.test.ts, fixtures/vetores-calculo.json, calculadora/)

vidro-infra/  (sem alteração)
```

**Decisão de estrutura**: dois repositórios de código tocados, mais a documentação em `vidro-docs`.

## Fases

1. **Regra crítica (testes primeiro)**: vetores, `Arredondamento` e `CalculoVidro` na API; cálculo e validação de entrada no app.
2. **Tela**: formulário, resultado, lista de vidros e estados de aviso.
3. **Integração**: "Usar no orçamento", menu e atalho.
4. **Verificação**: 320/390/820, modo avião, quickstart e pull request.

## Riscos

- Divergência entre o cálculo do app e o da API: mitigada pelos vetores idênticos e por teste que compara os dois arquivos (SC-002).
- A HU-11 precisa ler os parâmetros do endereço e estender (não recriar) as classes de cálculo; registrado em `analise.md`.
- A rota de materiais e a base local dependem da HU-06 e da HU-22; até existirem, os testes do app usam dados simulados.
- Preço desatualizado offline: mitigado pelo aviso com a data da última atualização.
