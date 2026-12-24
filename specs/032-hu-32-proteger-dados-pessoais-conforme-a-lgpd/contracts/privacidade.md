# Contrato da API: privacidade e proteção de dados (HU-32)

Envelope `ApiResponse`; todas as rotas exigem Administrador e respondem com `Cache-Control: no-store`.

## Clientes (rotas da HU-05, alteradas)

- `POST /api/clientes/busca`: corpo `{ "termo": "ana", "incluirDesativados": false }`. Substitui `GET /api/clientes?busca=`, que passa a responder 410 "Use a busca por POST." por uma versão e depois é removida. Nome: contém, sem acento e sem diferença de caixa, sobre os valores decifrados. Telefone, e-mail e documento: igualdade exata (dígitos ou texto normalizado) por índice cego.
- Lista e busca devolvem por cliente: `id`, `nome`, `telefoneMascarado`, `emailMascarado`, `tipoDocumento`, `cidade`, `ativo`.
- `GET /api/clientes/{id}`: devolve `documentoMascarado` (`***.456.789-**`, `**.ABC.345/****-35`) e os demais campos completos.
- `GET /api/clientes/{id}/documento`: 200 `{ "documento": "..." }`; 404 "Cliente não encontrado.".

## Fornecedores (rotas da HU-21)

Lista com `telefoneMascarado` e `whatsappMascarado`; detalhe completo. Sem mudança de campos na escrita.

## Titular

Para `{tipo}` igual a `clientes` ou `fornecedores`:

- `GET /api/{tipo}/{id}/dados-do-titular`: 200 "Dados do titular." com `cadastro`, `orcamentos`, `agendamentos`, `contratos`, `recibos`, `lancamentos` (ids, datas, valores e situação, sem texto de outros titulares). Parâmetro `formato=arquivo` devolve JSON para download.
- `POST /api/{tipo}/{id}/eliminacao`: corpo `{ "confirmacao": "ELIMINAR", "recebidaEm": "2026-12-24" }`. 200 `{ "resultado": "ELIMINADO" }` ou `{ "resultado": "ANONIMIZADO", "reterAte": "2031-12-24" }`; 400 "Digite ELIMINAR para confirmar."; 404 "Cadastro não encontrado.".
- Correção: `PUT` existente do cadastro. A resposta traz `documentosJaEmitidos` (quantidade) para o app avisar.

## Privacidade

- `GET /api/privacidade/situacao`: `idChave`, `valoresPorChave` (contagem por identificador, sem valor), `fase` (`EXPANDIDO`, `PREENCHIDO`, `VERIFICADO`, `CONTRAIDO`), `pendentesMigracao` (contagem), `solicitacoesAbertas`.
- `GET /api/privacidade/solicitacoes`: lista com `diasRestantes` (15 dias a partir de `recebidaEm`).
- `POST /api/privacidade/solicitacoes`: `{ "tipo", "titularTipo", "titularId", "recebidaEm" }`. 201 "Solicitação registrada."; 400 por campo.

## Comandos de linha (não são rotas)

`arte-vidros.lgpd.comando` com `preencher`, `verificar` e `regravar`. Saem com código 0 só se não houver divergência; imprimem apenas contagens por tabela e coluna, nunca valores.

## Erros

| Situação | Status | `mensagem` |
|---|---|---|
| Valor protegido ilegível | 500 | "Não foi possível ler o dado." (sem valor) |
| Chave errada na subida | a API não sobe | "A chave de proteção dos dados não confere." no log de inicialização |
