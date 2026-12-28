# Histórias de usuário (HUs)

Cada história de usuário fica em **um arquivo separado**, nesta pasta. O arquivo é a fonte da
verdade da funcionalidade: o `/speckit-specify` parte dele para gerar a especificação em
`specs/`.

## Padrão

- Nome do arquivo: `HU-NN-nome-curto.md`, com número de dois dígitos e nome em minúsculas
  separado por hífen, sem acentos. Exemplo: `HU-01-entrar-no-sistema.md`.
- Título na primeira linha: `# HU-NN: Nome da história`.
- Escrita em português do Brasil, sem emoji e sem menção a ferramentas de IA (constituição).
- Um arquivo por HU. Não juntar duas histórias no mesmo arquivo; se crescer demais, dividir.
- A numeração é sequencial e **nunca é reaproveitada**: uma HU descartada fica marcada como
  `Descartada` no índice, e o número não volta a ser usado.
- Todo critério de aceite usa o formato **Dado / Quando / Então** e deve ser verificável.
- Quem usa o sistema é sempre o **Administrador** (perfil único, ver a constituição). Pessoas
  de fora, como clientes, aparecem apenas quando a HU trata de algo que elas recebem ou assinam.

Use o arquivo [`_modelo-HU.md`](_modelo-HU.md) como ponto de partida.

## Fases

As fases seguem o `ESBOCO.md`: **MVP**, **F2** (segunda entrega) e **F3** (terceira entrega).

## Índice

| HU | Nome | Módulo | Fase | Situação |
|----|------|--------|------|----------|
| [HU-01](HU-01-entrar-no-sistema.md) | Entrar no sistema | Acesso | MVP | Rascunho |
| [HU-02](HU-02-trocar-senha-no-primeiro-acesso.md) | Trocar a senha no primeiro acesso | Acesso | MVP | Rascunho |
| [HU-03](HU-03-recuperar-senha.md) | Recuperar a senha | Acesso | MVP | Rascunho |
| [HU-04](HU-04-gerenciar-usuarios.md) | Gerenciar usuários | Acesso | MVP | Rascunho |
| [HU-05](HU-05-cadastrar-clientes.md) | Cadastrar clientes | Cadastro | MVP | Rascunho |
| [HU-06](HU-06-cadastrar-materiais-e-precos.md) | Cadastrar materiais e preços | Cadastro | MVP | Rascunho |
| [HU-07](HU-07-configurar-linhas-de-aluminio.md) | Configurar linhas de alumínio | Esquadrias | MVP | Rascunho |
| [HU-08](HU-08-consultar-biblioteca-de-tipologias.md) | Consultar a biblioteca de tipologias | Esquadrias | MVP | Rascunho |
| [HU-09](HU-09-cadastrar-tipologia-propria.md) | Cadastrar tipologia própria | Esquadrias | MVP | Rascunho |
| [HU-10](HU-10-calculadora.md) | Usar a calculadora na visita técnica | Orçamentos | MVP | Rascunho |
| [HU-11](HU-11-orcamento-com-vidro.md) | Montar orçamento com itens de vidro | Orçamentos | MVP | Rascunho |
| [HU-12](HU-12-orcamento-com-esquadria.md) | Montar orçamento com esquadria de alumínio | Esquadrias | MVP | Rascunho |
| [HU-13](HU-13-proposta-pdf-e-whatsapp.md) | Gerar a proposta em PDF e enviar por WhatsApp | Orçamentos | MVP | Rascunho |
| [HU-14](HU-14-assinatura-eletronica-da-proposta.md) | Coletar a assinatura eletrônica na proposta | Orçamentos | MVP | Rascunho |
| [HU-15](HU-15-acompanhar-orcamentos.md) | Acompanhar os orçamentos | Orçamentos | MVP | Rascunho |
| [HU-16](HU-16-projeto-para-tempera.md) | Gerar o projeto para têmpera | Produção | MVP | Rascunho |
| [HU-17](HU-17-plano-de-corte.md) | Gerar o plano de corte | Produção | MVP | Rascunho |
| [HU-18](HU-18-guia-do-instalador-e-do-cliente.md) | Usar o guia do instalador e do cliente | Produção | MVP | Rascunho |
| [HU-19](HU-19-financeiro-por-obra.md) | Controlar o financeiro por obra | Financeiro | MVP | Rascunho |
| [HU-20](HU-20-agenda-medicoes-e-instalacoes.md) | Agendar medições e instalações | Agenda | MVP | Rascunho |
| [HU-21](HU-21-cadastrar-fornecedores.md) | Cadastrar fornecedores | Cadastro | MVP | Rascunho |
| [HU-22](HU-22-usar-offline-na-visita-tecnica.md) | Usar o app offline na visita técnica | Offline | MVP | Rascunho |
| [HU-23](HU-23-tela-inicial.md) | Ver a tela Início | Início | MVP | Rascunho |
| [HU-24](HU-24-site-institucional.md) | Apresentar a Arte Vidros no site | Site | MVP | Rascunho |
| [HU-25](HU-25-controlar-estoque.md) | Controlar o estoque | Produção | F2 | Rascunho |
| [HU-26](HU-26-lista-de-compras.md) | Gerar a lista de compras por fornecedor | Produção | F2 | Rascunho |
| [HU-27](HU-27-contratos-e-recibos.md) | Gerar contratos e recibos | Documentos | F2 | Rascunho |
| [HU-28](HU-28-projeto-3d-por-qr-code.md) | Mostrar o projeto em 3D por link e QR Code | Orçamentos | F3 | Rascunho |
| [HU-29](HU-29-resumo-de-execucao-para-nota-fiscal.md) | Gerar o resumo de execução de obra para a emissão fiscal | Financeiro | F2 | Rascunho |
| [HU-30](HU-30-completar-dados-para-a-emissao-fiscal.md) | Completar os dados necessários para a emissão fiscal | Cadastro | F2 | Rascunho |
| [HU-31](HU-31-acompanhar-o-limite-de-faturamento-do-mei.md) | Acompanhar o limite de faturamento do MEI | Financeiro | F2 | Rascunho |
| [HU-32](HU-32-proteger-dados-pessoais-conforme-a-lgpd.md) | Proteger dados pessoais conforme a LGPD | Segurança e privacidade | F2 | Rascunho |
| [HU-33](HU-33-maquete-3d-pronta-com-ferragens.md) | Mostrar a maquete 3D pronta da peça, com a lista de ferragens | Orçamentos | F3 | Implementada |
| [HU-34](HU-34-maquete-3d-de-vidro-temperado-blindex.md) | Mostrar a maquete 3D de vidro temperado (Blindex) com alumínio apenas de fixação | Orçamentos | F3 | Implementada |
| [HU-35](HU-35-aviso-de-privacidade.md) | Dar ao cliente o aviso de privacidade nos documentos e no site | Segurança e privacidade | F3 | Especificada |

Situações possíveis: `Rascunho`, `Pronta`, `Especificada`, `Implementada`, `Descartada`.

## Ligação com o Spec Kit

1. Escrever a HU nesta pasta e marcá-la como `Pronta` no índice.
2. Rodar `/speckit-specify` com a HU, gerando a especificação em `specs/`.
3. Seguir o rito: esclarecer, planejar, gerar tarefas e implementar.
4. Ao mesclar na `dev`, marcar a HU como `Implementada`.
