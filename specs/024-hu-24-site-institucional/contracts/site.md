# Contrato do site: rotas, âncoras, configuração e metadados (HU-24)

O site não expõe API. Este contrato define o que o app entrega publicamente e como é configurado.

## Rotas públicas (vidro-app)

| Rota | Conteúdo | Autenticação |
|---|---|---|
| `/` | Site institucional | Nenhuma |
| `/sistema` | Login e sistema (HU-01) | Login |
| qualquer outra inexistente | 404 em português com "Voltar ao site" | Nenhuma |

O proxy da `vidro-infra` serve `/` para o app sem exigir sessão e `/api` para a API; o site não chama `/api`.

## Estrutura da página e âncoras

| Seção | Âncora | Origem |
|---|---|---|
| Cabeçalho (marca, menu, Entrar) | `#topo` | FR-001 |
| Banner com slogan | `#topo` | FR-003 |
| Nossos serviços | `#servicos` | FR-004 |
| Como atendemos | `#como` | FR-005 |
| Esquadrias de alumínio sob medida | `#esquadria` | FR-006 |
| Fale com a gente (condicional) | `#contato` | FR-011 |
| Área da equipe | `#equipe` | FR-007 |
| Rodapé | | FR-018 |

Menu: Serviços (`#servicos`), Como atendemos (`#como`), Esquadrias (`#esquadria`) e o botão "Entrar" (`/sistema`).

## Links gerados

| Item | Formato |
|---|---|
| Entrar | `/sistema` (no cabeçalho e na área da equipe) |
| Pedir orçamento | `https://wa.me/55<dígitos>?text=Ol%C3%A1%2C%20gostaria%20de%20pedir%20um%20or%C3%A7amento.` |
| Telefone | `tel:+55<dígitos>` |
| WhatsApp (contato) | `https://wa.me/55<dígitos>` |
| E-mail | `mailto:<e-mail>` |
| Redes | URL informada; `target="_blank"` e `rel="noopener noreferrer"` |

## Configuração (ambiente do app)

Variáveis opcionais `SITE_WHATSAPP`, `SITE_TELEFONE`, `SITE_EMAIL`, `SITE_ENDERECO`, `SITE_INSTAGRAM` e `SITE_FACEBOOK`, com formato, validação e exemplos fictícios em `data-model.md`. Documentadas em `vidro-infra/.env.exemplo`; valores reais ficam só no `.env` do servidor, fora do git.

## Metadados

| Campo | Valor |
|---|---|
| `title` | "Arte Vidros | Tudo em vidros em um só lugar" |
| `description` | "Vidraçaria e esquadrias de alumínio: box, portas, janelas, sacadas, guarda-corpos e espelhos, da medição à instalação." |
| `lang` | `pt-BR` |
| Open Graph | `og:title`, `og:description`, `og:image` (logo), `og:locale` `pt_BR` |

## Cabeçalhos de segurança

`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`. Nenhum cookie é definido pelo site.

## Regras de conteúdo

- Os textos vêm só de `src/config/conteudo.ts` e passam pelo teste de termos proibidos (FR-009).
- Sem emoji; datas e moeda, quando houver, no padrão brasileiro.
- A logo usada é a oficial (`logo.png` e `logo-completa-branca.png`).
