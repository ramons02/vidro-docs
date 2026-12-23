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
| (nenhuma HU escrita ainda) | | | | |

Situações possíveis: `Rascunho`, `Pronta`, `Especificada`, `Implementada`, `Descartada`.

## Ligação com o Spec Kit

1. Escrever a HU nesta pasta e marcá-la como `Pronta` no índice.
2. Rodar `/speckit-specify` com a HU, gerando a especificação em `specs/`.
3. Seguir o rito: esclarecer, planejar, gerar tarefas e implementar.
4. Ao mesclar na `dev`, marcar a HU como `Implementada`.
