# Plano de implementação: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

**Branch**: `013-hu-13-proposta-pdf-e-whatsapp` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Tela da proposta, geração do PDF no servidor com a logo, link público com token e envio por link do WhatsApp. O envio congela o orçamento, muda o status para Enviado e registra a validade, numa transação junto com a geração do PDF. Sem conexão o app avisa e mantém o Rascunho.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: Spring Boot, JDBC, Flyway, PostgreSQL, Apache PDFBox 3; Next.js.
- **Armazenamento**: PostgreSQL (`propostas_pdf`, `proposta_links`, colunas novas em `orcamentos`); arquivos PDF em volume Docker.
- **Testes**: JUnit 5, MockMvc, Testcontainers, `PDFTextStripper` para extrair texto; Vitest; Playwright (320, 390, 820 px).
- **Plataforma**: PWA; servidor Linux em Docker Compose com proxy HTTPS.
- **Desempenho**: PDF e abertura do WhatsApp em até 5 s (SC-001).
- **Restrições**: envio exige conexão; sem backup; sem emoji; LGPD no PDF e na rota pública.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio | Atende: sem multiempresa; WhatsApp só da própria vidraçaria. |
| II Celular e tablet, offline | Atende: tela verificada em 320/390/820; envio exige conexão (previsto); visualização offline. |
| III Identidade e pt-BR | Atende: logo oficial, cores, slogan, R$, dd/mm/aaaa, sem emoji. |
| IV Cálculos testados | Atende: o PDF só lê valores congelados; validade tem teste de data; valores monetários em `BigDecimal`. |
| V Segurança e privacidade | Atende: ADMIN, rota pública única com token e expiração, sem dados pessoais além do nome, sem token em log. |
| VI Especificação antes do código | Atende: decisões em `analise.md`. |

Sem violações.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/013-hu-13-proposta-pdf-e-whatsapp/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/propostas.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/src/main/java/br/com/artevidros/business/propostas/
├── PropostaController, PropostaService, PropostaRepository, PropostaPdfModel, PropostaLinkModel, PropostaDTO, EnvioDTO
├── PropostaPdfGerador, TelefoneWhatsapp, MensagemWhatsapp, ArmazenamentoArquivos
└── publico/PropostaPublicaController
vidro-api/src/main/resources/pdf/logo.png
vidro-api/src/main/resources/db/migration/ (V13_1, V13_2, V13_3)
vidro-app/src/app/sistema/orcamentos/[ref]/proposta/page.tsx
vidro-app/src/components/proposta/PropostaFolha.tsx
vidro-app/src/lib/propostas/api.ts
vidro-infra/ (volume arquivos, variáveis ARTE_VIDROS_ARQUIVOS e ARTE_VIDROS_URL_PUBLICA, log do proxy sem URI em /api/publico)
```

**Decisão de estrutura**: o gerador de PDF e a normalização de telefone são classes sem Spring, testáveis; o serviço orquestra a transação.

## Fases

1. **Base**: migrações, armazenamento de arquivos, telefone, mensagem, validade (testes primeiro).
2. **PDF e link**: gerador, link público, controladores.
3. **Envio**: transação de envio, reenvio, mensagens de erro.
4. **App**: tela da proposta, botões, aviso sem conexão, abertura do WhatsApp.
5. **Infra e verificação**: volume, variáveis, log do proxy, quickstart, larguras.

## Riscos

- O link do WhatsApp não confirma a entrega (aceito).
- Link público do PDF acessível a quem o tiver até a validade (mitigado por token e expiração).
- Log do proxy pode registrar o token: exige configuração em `vidro-infra`.
- Dependência de tabelas das HUs 05 (telefone do cliente) e 11 (orçamento).
