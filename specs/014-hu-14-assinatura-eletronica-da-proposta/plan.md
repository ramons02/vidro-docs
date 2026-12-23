# Plano de implementação: HU-14 Coletar a assinatura eletrônica na proposta

**Branch**: `014-hu-14-assinatura-eletronica-da-proposta` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Campo de assinatura por desenho na proposta, com botões Assinar e Limpar, registro imutável no servidor (imagem, data e hora, nome, IP, aparelho, hash e código de verificação) e nova versão do PDF da proposta com a assinatura. A assinatura não aprova o orçamento: o status é decidido na HU-15.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: Spring Boot, JDBC, Flyway, PostgreSQL, PDFBox 3 (HU-13), `javax.imageio` para validar PNG; Next.js.
- **Armazenamento**: PostgreSQL (`assinaturas_proposta`, `bytea` até 200 KB); PDFs em volume (HU-13).
- **Testes**: JUnit 5, MockMvc, Testcontainers (inclui o gatilho de imutabilidade), `PDFTextStripper`; Vitest com canvas simulado; Playwright com mouse e toque em 320, 390 e 820 px.
- **Plataforma**: PWA; servidor Docker Compose com proxy HTTPS.
- **Desempenho**: registro em até 2 s (SC-001).
- **Restrições**: exige conexão; sem emoji; IP e imagem fora de log.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: só Administrador; o cliente assina no aparelho do Administrador, sem conta. |
| II Celular e tablet, offline | Atende: campo testado em 320/390/820 e sem rolar a página; exigência de conexão registrada como esclarecimento. |
| III Identidade e pt-BR | Atende: textos, data dd/mm/aaaa HH:mm, cor índigo, sem emoji. |
| IV Cálculos testados | Não se aplica a cálculo; hash e código de verificação têm testes. |
| V Segurança e privacidade | Atende: ADMIN, imutabilidade, IP e imagem fora de log, coleta mínima. |
| VI Especificação antes do código | Atende: decisões em `analise.md`. |

Sem violações.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/014-hu-14-assinatura-eletronica-da-proposta/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/assinatura.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/src/main/java/br/com/artevidros/business/propostas/assinatura/
├── AssinaturaController, AssinaturaService, AssinaturaRepository, AssinaturaModel, AssinaturaDTO, AssinaturaRequest
└── ImagemAssinaturaValidador, CodigoVerificacao
vidro-api/src/main/java/br/com/artevidros/business/propostas/PropostaPdfGerador.java   (ganha o bloco de assinatura)
vidro-api/src/main/resources/db/migration/ (V14_1, V14_2)
vidro-app/src/components/proposta/AssinaturaCampo.tsx
vidro-app/src/lib/propostas/assinaturaApi.ts
vidro-infra/proxy/ (encaminhar X-Forwarded-For)
```

**Decisão de estrutura**: o validador de imagem e o código de verificação são classes puras e testáveis; o serviço faz a transação com o gerador de PDF.

## Fases

1. **Base (testes primeiro)**: validador de imagem, código de verificação, migração com gatilho.
2. **API**: assinatura, nova versão do PDF, integração com a proposta.
3. **App**: campo de desenho, botões, estados, aviso sem conexão.
4. **Verificação**: toque e mouse em 320/390/820, quickstart.

## Riscos

- Valor jurídico limitado a assinatura eletrônica simples (decisão registrada; os donos podem pedir reforço).
- IP registrado é o do aparelho do Administrador, não do cliente (aceito e documentado).
- Gesto de rolagem em navegadores móveis: mitigado por `touch-action: none` e teste e2e.
- Dependência da HU-13 (PDF e link) e da HU-15 (status e bloqueio de recusa).
