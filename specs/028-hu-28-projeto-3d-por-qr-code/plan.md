# Plano de implementação: HU-28 Mostrar o projeto em 3D por QR Code

**Branch**: `028-hu-28-projeto-3d-por-qr-code` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Cada orçamento ganha um link público com token aleatório de 256 bits. O QR Code desse link (PNG gerado pelo servidor) aparece na proposta, na tela e no PDF. O cliente abre a página pública pela câmera e vê, em 3D, um modelo montado no próprio aparelho a partir das medidas do orçamento, que pode girar e aproximar. A página é somente leitura, não mostra dado pessoal nem valor, não é guardada em cache e exige conexão. O administrador pode desativar o link e gerar outro. A API ganha o módulo `business/projeto3d`; o app ganha a rota pública `/3d/[token]` e o bloco do QR Code na proposta.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 mais `com.google.zxing:core` e `javase` (QR Code PNG) na API; `three` e `@types/three` no app (carga dinâmica só na rota `/3d`).
- **Armazenamento**: PostgreSQL (`projeto_3d_links`); nada guardado no aparelho do cliente nem arquivo 3D no servidor.
- **Testes**: JUnit 5, MockMvc e Testcontainers PostgreSQL; ZXing para decodificar o QR Code nos testes; Vitest e Testing Library (geometria e componentes); Playwright em 320, 390 e 820 px, com interação de girar e aproximar.
- **Plataforma**: servidor Linux em Docker Compose; navegador do cliente (celular e tablet) com WebGL; PWA do administrador.
- **Tipo**: aplicação web (app + API), com uma rota pública.
- **Desempenho**: modelo visível em até 3 s em 4G (SC-001).
- **Restrições**: sem dados pessoais na rota pública; token fora de logs; sem cache; exige conexão; sem emoji; sem assinatura de ferramentas.
- **Escala**: poucas centenas de links.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio e escopo enxuto | Atende: modelo gerado das medidas, sem arquivo 3D, sem foto do ambiente e sem expiração automática (YAGNI). |
| II Celular e tablet, offline | Atende: página pública e proposta verificadas em 320/390/820; exige conexão, conforme a HU, e o aviso está previsto. |
| III Identidade e pt-BR | Atende: nome e logo Arte Vidros, textos em português, medidas em cm com vírgula, sem emoji. |
| IV Cálculos corretos e testados | Atende: a geometria do modelo é função pura com testes antes da implementação (proporção, folhas, extensão total). |
| V Segurança e privacidade | Atende com exceção declarada: uma rota pública sem `@PreAuthorize`, sob token de 256 bits, sem dado pessoal, sem cache e fora dos logs; demais rotas protegidas. |
| VI Especificação antes do código | Atende: esta pasta; decisões e riscos em `analise.md`. |

Exceção a registrar no pull request: a rota pública é a única fora do padrão `@PreAuthorize("hasRole('ADMIN')")` de classe, justificada pela necessidade de o cliente abrir o QR Code sem conta, e está listada em `PUBLICOS` do `ControllersProtegidosTest`. Sem outras violações.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/028-hu-28-projeto-3d-por-qr-code/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/projeto-3d.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── pom.xml  (zxing core e javase)
├── src/main/java/br/com/artevidros/business/projeto3d/
│   ├── Projeto3dLinkModel, Projeto3dLinkRepository, Projeto3dService, TokenGerador, QrCodeService
│   ├── Projeto3dController (administrador), Projeto3dPublicoController (público)
│   ├── dto/ (Projeto3dLinkDTO, Projeto3dPublicoDTO, ItemProjeto3dDTO)
│   └── fonte/ (OrcamentoProjeto3dConsulta e adaptador)
├── src/main/java/br/com/artevidros/config/SecurityConfig.java  (libera só o GET público)
├── src/main/resources/db/migration/  (V28_1__criar_projeto_3d_links.sql)
└── src/test/java/br/com/artevidros/projeto3d/

vidro-app/
└── src/
    ├── app/3d/[token]/page.tsx  (rota pública, layout próprio, noindex)
    ├── components/projeto3d/  (Visualizador3D, SeletorItem3D, Qr3d)
    ├── lib/projeto3d/         (modelo.ts, api.ts)
    └── tests/ e e2e/

vidro-infra/
└── proxy: sem registro do caminho de /3d/* e /api/publico/projeto-3d/*; APP_URL_PUBLICA em .env.exemplo
```

## Fases

1. **Base**: migração, dependências, esqueleto do módulo e interface de consulta dos itens.
2. **Link, QR Code e rota pública (API)**: testes primeiro (token, link, QR Code, dados expostos, 404 uniforme, cabeçalhos, revogação, PDF), depois serviços e controladores.
3. **App**: geometria do modelo, visualizador, página pública, QR Code na proposta, ações de desativar e renovar.
4. **Infra e verificação**: proxy sem registro do caminho, variável do endereço público, 320/390/820, medição SC-001, quickstart e pull request.

## Riscos

- **Link vazado**: quem tem o link vê as medidas. Mitigado por token de 256 bits, ausência de dado pessoal e valor, e desativação pelo administrador. O link no PDF não expira sozinho.
- **Token em log de acesso do proxy**: mitigado por T038; o servidor da aplicação também não registra o token.
- **Sem limite de requisições**: aceito pela inviabilidade de adivinhar 256 bits; limitar no proxy se um dia for necessário.
- **Ilustração tomada como projeto técnico**: aviso na página (FR-009) e medidas visíveis; espessuras fixas.
- **Aparelhos sem WebGL ou muito simples**: alternativa com lista de medidas (FR-017) e carga dinâmica da biblioteca.
- **Dependência do endereço público (domínio)**, ainda não definido na infraestrutura: entra por variável de ambiente.
- **Dependência da HU-13 e da HU-12**: formato dos itens e do gerador de PDF são suposições isoladas na interface de consulta e no ponto de integração do PDF.
