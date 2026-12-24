# Plano de implementação: HU-30

**Branch**: `030-hu-30-completar-dados-para-a-emissao-fiscal` | **Spec**: [spec.md](./spec.md)

## Resumo

Ampliar cliente e orçamento e criar o cadastro único da vidraçaria, sem novas dependências. API em `business/clientes`, `business/orcamentos`, `business/propostas` e no módulo novo `business/vidracaria`; app no formulário de cliente, no editor de orçamento e na tela "Dados da vidraçaria".

## Contexto técnico

Java 25, Spring Boot, `JdbcTemplate`, Flyway, PostgreSQL; Next.js e TypeScript estrito. Testes: JUnit, MockMvc, Testcontainers, Vitest, Playwright.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I | Atende: registro único, sem multiempresa |
| II | Atende: 320, 390 e 820 px; campos novos na fila offline |
| III | Atende: pt-BR, R$, sem emoji |
| IV | Atende: total com desconto e dígitos verificadores com testes antes, mesmos vetores na API e no app |
| V | Atende: documento fora de log; lista e cópia local sem o número |
| VI | Atende |

## Fases

1. Validadores e cálculo do total. 2. Cliente. 3. Vidraçaria. 4. Desconto, pagamento e proposta. 5. Data de conclusão (depois da HU-15). 6. Verificação.

## Riscos

- Ordem das migrações (research.md, D7).
- PDF da proposta: conferir a quebra de página com as duas linhas novas.
