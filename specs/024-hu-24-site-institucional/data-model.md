# Modelo de dados: HU-24 Apresentar a Arte Vidros no site

O site institucional **não usa banco de dados, API nem migração Flyway** (não há `V24_*`). O conteúdo está no código e os contatos, no ambiente.

## Conteúdo (arquivo `vidro-app/src/config/conteudo.ts`)

| Estrutura | Campos |
|---|---|
| `slogan` | texto fixo "Tudo em vidros em um só lugar" |
| `banner` | `etiqueta` ("Vidraçaria e esquadrias de alumínio"), `apoio` (frase de apoio) |
| `servicos[6]` | `icone`, `titulo`, `descricao` |
| `passos[3]` | `titulo`, `descricao` |
| `esquadrias` | `titulo`, `texto`, `beneficios[3]` |
| `equipe` | `titulo` ("Área da equipe"), `texto` |

Serviços iniciais (texto do protótipo, rascunho): Box de banheiro; Portas e divisórias; Janelas e esquadrias de alumínio; Sacadas e envidraçamentos; Guarda-corpos; Espelhos e vidro comum. Passos: Visita e medição; Orçamento claro; Produção e instalação.

## Contatos (variáveis de ambiente, lidas no servidor)

| Variável | Formato | Exemplo fictício | Uso |
|---|---|---|---|
| `SITE_WHATSAPP` | 10 ou 11 dígitos com DDD | `31900000000` | botão "Pedir orçamento" e contato |
| `SITE_TELEFONE` | 10 ou 11 dígitos com DDD | `3133334444` | contato (`tel:`) |
| `SITE_EMAIL` | e-mail válido | `contato@exemplo.com.br` | contato (`mailto:`) |
| `SITE_ENDERECO` | texto até 200 caracteres | `Rua Exemplo, 123, Bairro Exemplo, Cidade Exemplo` | contato e rodapé |
| `SITE_INSTAGRAM` | URL `https://` | `https://www.instagram.com/exemplo` | rede social |
| `SITE_FACEBOOK` | URL `https://` | `https://www.facebook.com/exemplo` | rede social |

Todas opcionais. Valor ausente ou inválido: o item não aparece. Telefones são formatados na exibição, por exemplo `(31) 90000-0000`.

## Tipos (TypeScript)

```text
ContatosSite = { whatsapp?: string; telefone?: string; email?: string; endereco?: string; instagram?: string; facebook?: string }
temContato(c: ContatosSite): boolean   // verdadeiro se ao menos um campo existe
linkWhatsapp(c: ContatosSite): string | null   // https://wa.me/55<dígitos>?text=...
```

## Regras

- O valor de variável inválida é descartado e apenas o nome da variável é registrado em log (nunca o valor).
- A seção "Fale com a gente" aparece se `temContato` for verdadeiro; "Pedir orçamento" aparece se `linkWhatsapp` não for nulo.
- Nenhum dado de pessoa é coletado ou guardado pelo site.
