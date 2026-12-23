# Arte Vidros — Esboço do Projeto

> Referência de mercado: *Meu Vidraceiro* (sistema de gestão para vidraçarias e serralherias). **A Arte Vidros usa um sistema de uso próprio, de uma única vidraçaria (não será vendido a outras empresas).**
> Identidade visual: logo em `vidro-app/prototipo/assets/logo.png` (índigo `#100072` + ciano vidro `#27B4D8`).

## 1. Visão

Sistema interno de gestão da **Arte Vidros** (slogan: "Tudo em vidros em um só lugar"), usado principalmente em **celular** e **tablet** (em obra, na medição, na casa do cliente), com versão web para o escritório. Objetivo: o vidraceiro mede, orça, envia ao cliente e controla o lucro da obra sem papel.

## 2. Módulos

Escopo alinhado ao produto de referência. Fase: **MVP** = primeira entrega; **F2** = segunda; **F3** = terceira.

### 2.1 Projetos e Orçamentos

| Módulo | Fase | Descrição |
|--------|------|-----------|
| Orçamento personalizado | MVP | Proposta em **PDF com a logomarca da Arte Vidros** e **assinatura eletrônica**, pronta para enviar por **WhatsApp**; status (rascunho/enviado/aprovado/recusado) |
| Itens de vidro | MVP | Tipo de vidro, medidas (cm), quantidade; cálculo de m² e valor |
| Itens de esquadria de alumínio | MVP | Tipologia + linha do perfil + cor; folgas/descontos por linha; **meia esquadria (45°)** no marco |
| Biblioteca de tipologias | MVP | Projetos prontos de **vidro temperado, vidro comum** e **linhas de esquadria de alumínio** (meta: 50+ linhas), com desenho e uso direto no orçamento. A **Arte Vidros cadastra as próprias tipologias** (nome, categoria, nº de folhas, modelo e linha do perfil), marcadas como "Minha". Em alumínio, a tipologia define os **descontos e folgas** (trespasse entre folhas, desconto na altura da folha, marco em meia esquadria 45° ou não), que alimentam o plano de corte |
| Projeto para têmpera | MVP | Projeto técnico e **lista de vidros** (medida, espessura, lapidação, furos) para envio direto à beneficiadora |
| Calculadora integrada | MVP | Medições e cálculos rápidos na visita técnica; "usar no orçamento" |
| Projetos em 3D | F3 | Visualização 3D do projeto no ambiente, acessada por **QR Code** no orçamento |

### 2.2 Produção e Obra

| Módulo | Fase | Descrição |
|--------|------|-----------|
| Plano de corte | MVP | Lista de materiais com medida exata e **ângulo (90° ou 45°)** por barra, encaixada em barras de 6 m com sobra |
| Guia do instalador e do cliente | MVP | Checklist de separação de materiais, etapas de montagem e **assinatura final de entrega** pelo cliente |
| Controle de estoque | F2 | Entrada e saída de perfis, vidros e acessórios; alerta de estoque mínimo |
| Lista de compras | F2 | Relatório de materiais **agrupado por fornecedor**, exportável em **Excel** |

### 2.3 Gestão, Financeiro e Captação

| Módulo | Fase | Descrição |
|--------|------|-----------|
| Financeiro | MVP | Receitas, despesas, lucro e **saldo pendente** por obra |
| Contratos e recibos | F2 | Contrato de prestação de serviço personalizável e recibos em poucos cliques |
| Cadastro e agenda | MVP | Clientes, fornecedores e cronograma de medições e instalações |

### 2.4 Acesso (login)

| Módulo | Fase | Descrição |
|--------|------|-----------|
| Login por e-mail e senha | MVP | Tela de entrada para a equipe da vidraçaria; "manter conectado"; recuperação de senha por e-mail. As contas são criadas por um administrador (sem cadastro aberto): inicialmente só as dos dois donos. Senha com hash (bcrypt/argon2), sessão via JWT com refresh |
| Usuários | MVP | Tela para o administrador **criar** novos administradores (nome, e-mail, senha provisória com troca obrigatória no 1º acesso), **redefinir senha** (gera nova provisória, com troca obrigatória) e **desativar/reativar** usuários. No **primeiro acesso** a pessoa entra com a provisória e é obrigada a definir a própria senha (mín. 8 caracteres, 1 letra e 1 número, diferente da provisória); só então entra no sistema. Não é possível desativar a si mesmo |
| Perfil de acesso: Administrador | MVP | **Um único perfil, Administrador**, usado pelos **dois donos**, com acesso total (orçamentos, clientes, financeiro, estoque, tipologias, contratos, usuários). Não há outros perfis por enquanto. Se a equipe passar a usar o sistema (ex.: instalador sem acesso a valores), novos perfis podem ser criados depois sem refazer o login |

## 3. Arquitetura proposta

```
vidro-app  (PWA responsivo: celular + tablet + web)  ──HTTPS/JSON──►  vidro-api  ──►  PostgreSQL
                                                                         │
                                                                         ├─► Armazenamento de arquivos (PDFs, fotos)
                                                                         └─► Integrações (WhatsApp link/API)
vidro-infra: Docker Compose + Caddy (HTTPS), sem backups
```

- **vidro-app**: PWA **offline** (decidido): instalável, com cache e fila de sincronização para a visita técnica (calculadora, clientes, rascunho de orçamento). **Next.js + TypeScript** (decidido). Layout adaptativo: celular = barra inferior; tablet = menu lateral + 2 colunas (como no protótipo).
- **vidro-api**: REST + JWT, **empresa única** (sem multiempresa). **Java 25 + Spring Boot + PostgreSQL** (decidido).
- **vidro-infra**: Docker Compose (api, app, postgres, caddy), `.env` por ambiente. **Sem rotina de backup** (decisão dos donos).

## 4. Modelo de dados (rascunho)

`usuario` (nome, e-mail, hash da senha, perfil = ADMIN, ativo) · `cliente` · `material` (tipo, unidade, preço) · `orcamento` (cliente, status, total, validade) · `orcamento_item` (tipo vidro/esquadria, material, largura_cm, altura_cm, qtd, valor) · `esquadria_item` (tipologia, linha_perfil, cor) · `perfil_linha` (nome, preço/m) · `corte` (item, peça, qtd, medida_cm, ângulo) · `obra` · `lancamento_financeiro` (receita/despesa, obra) · `agendamento` (tipo medição/instalação) · `fornecedor` · `estoque_item` / `estoque_movimento` · `documento` (contrato/recibo) · `assinatura` (proposta/entrega, imagem + data/hora) · `tipologia` (categoria, nº de folhas, desenho)

Regra central: `área(m²) = largura_cm × altura_cm / 10.000 × qtd`; `valor = área × preço_m²` (+ ferragens, + instalação %).

Esquadria: marco com **meia esquadria (45°/45°)** — 2 peças = largura, 2 peças = altura; por folha, 2 travessas = largura/nº folhas + 3 cm (trespasse) e 2 montantes = altura − 4 cm, em corte reto (90°). `valor = vidro(m²) + perfil(m) × preço_linha`. Os descontos reais variam por linha/fabricante e devem ser parametrizados por linha de perfil (os valores do protótipo são ilustrativos).

### Fluxo de esquadria (inspirado no Meu Vidraceiro)

1. No orçamento, o usuário escolhe a **tipologia** e a **linha de alumínio** (Suprema, Gold…) e informa largura × altura do vão.
2. O sistema calcula **folgas e descontos de cada perfil** a partir da configuração da linha (`perfil_linha`: trespasse, desconto de altura, preço/m).
3. Com o orçamento **aprovado**, o relatório traz três abas: **Resumo**, **Plano de corte** (lista de materiais com medida exata e ângulo por barra — 90° ou meia esquadria 45° —, encaixada em barras de 6 m com sobra) e **Guia do instalador** (checklist de separação, corte e montagem para a serralheria).

## 5. Telas do protótipo

**Site institucional da Arte Vidros** (rota `/`): cabeçalho com logo e botão **Entrar**, banner com o slogan, serviços, como atendemos, esquadrias e área da equipe. O botão **Entrar** leva ao login do sistema (rota `/sistema`).

**Login** (e-mail e senha, recuperar senha, sair) · **Troca de senha no primeiro acesso** · Início (KPIs + atalhos) · Orçamentos (lista + filtros) · **Mais** (menu dos módulos) · Biblioteca de tipologias · Estoque · Lista de compras · Contratos e recibos · **Usuários** · Relatório do orçamento aprovado (Proposta com assinatura e QR 3D, Têmpera, Plano de corte, Guia instalador/cliente) · **Novo orçamento** (itens de vidro ou esquadria, com desenho da peça, lista de corte em meia esquadria e total) · Clientes · Materiais · Financeiro · Calculadora · Agenda.
Protótipo em **Next.js** em `vidro-docs/prototipo` (`npm run dev`): `/` é o site e `/sistema` é o sistema, com alternância **Celular / Tablet / Tela cheia**. O HTML antigo em `vidro-app/prototipo` foi substituído.

## 6. Roteiro sugerido

1. **Fase 0** – validar protótipo e escopo do MVP.
2. **Fase 1** – API (auth, clientes, materiais, orçamentos) + app (login, orçamento, PDF).
3. **Fase 2** – financeiro, agenda, WhatsApp, fornecedores/estoque.
4. **Fase 3** – têmpera, plano de corte, contrato, 3D.

## 7. Decisões em aberto

- Dados de contato do site (WhatsApp, telefone, endereço, redes sociais) e textos reais dos serviços.
