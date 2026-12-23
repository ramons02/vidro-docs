# Contrato da API: sincronização offline (HU-22)

Base: `/api/sincronizacao`, controlador com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas no envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. Autenticação por `Authorization: Bearer <tokenAcesso>` (HU-01). Rotas protegidas: sem token, 401; token de escopo `TROCA_SENHA`, 403.

## GET /api/sincronizacao/base

Query: `desde` (opcional, ISO 8601; ausente significa base completa).

200 com `BaseDTO`:

```json
{
  "geradaEm": "2026-12-23T10:00:00-03:00",
  "completa": false,
  "clientes": [ { "id": 1, "nome": "Maria Exemplo", "telefone": "31900000000", "endereco": "Rua Exemplo, 100", "cidade": "Cidade Exemplo" } ],
  "materiais": [ { "id": 1, "nome": "Vidro temperado incolor 8mm", "categoria": "VIDRO", "unidade": "M2", "preco": "380.00", "espessuraMm": 8, "temperado": true } ],
  "linhas": [ { "id": 1, "nome": "Linha Exemplo 25", "precoMetro": "38.00", "trespasseCm": "3.0", "descontoAlturaCm": "4.0" } ],
  "tipologias": [ { "id": 9, "nome": "Janela 2 folhas", "categoria": "ALUMINIO", "folhas": 2, "modelo": "JANELA", "propria": false, "linhaAluminioId": null, "trespasseCm": null, "descontoAlturaCm": null, "meiaEsquadria": true } ],
  "orcamentos": [ { "orcamento": { }, "editadoEm": "2026-12-23T09:50:00-03:00" } ],
  "removidos": { "clientes": [], "materiais": [], "linhas": [], "tipologias": [], "orcamentos": [] },
  "avisos": [ { "orcamentoId": 10, "mensagem": "Este orçamento foi alterado em outro aparelho." } ]
}
```

- Valores monetários e medidas como texto decimal (sem `double`); o app converte para o módulo de cálculo.
- Inclui só itens ativos alterados desde `desde`; itens inativados ou removidos vêm em `removidos`.
- `orcamentos` traz só os rascunhos, cada um como `OrcamentoDTO` da HU-11 (com itens, `versao` e `idLocal`) mais `editadoEm`. `avisos` lista conflitos que alteraram um rascunho enquanto este aparelho estava offline.
- NÃO inclui usuários, hash, tokens nem financeiro.

## POST /api/sincronizacao/operacoes

Request `OperacoesRequest` (máximo 50 operações por chamada, enviadas em ordem de `editadoEm`):

```json
{
  "dispositivoId": "7b0c9d0e-0000-4000-8000-000000000001",
  "operacoes": [
    {
      "chave": "11111111-1111-4111-8111-111111111111",
      "tipo": "CRIAR_ORCAMENTO",
      "idLocal": "22222222-2222-4222-8222-222222222222",
      "orcamentoId": null,
      "versaoBase": null,
      "editadoEm": "2026-12-23T09:40:00-03:00",
      "valorTotalPrevia": "1850.00",
      "dados": { "clienteId": 1, "itens": [], "observacoes": "texto" }
    }
  ]
}
```

`dados` segue o `OrcamentoRequest` da HU-11 (`POST` e `PUT /api/orcamentos`), inclusive `idLocal` do orçamento e dos itens; o servidor ignora valores calculados pelo aparelho. 200 com lista de `ResultadoOperacaoDTO`, uma por operação, na mesma ordem:

```json
{
  "chave": "11111111-1111-4111-8111-111111111111",
  "resultado": "APLICADA",
  "orcamentoId": 11,
  "numeroFormatado": "#0150",
  "versao": 1,
  "valorTotal": "1850.00",
  "totalMudou": false,
  "mensagem": null,
  "orcamento": {}
}
```

| `resultado` | Quando | `mensagem` |
|---|---|---|
| `APLICADA` | Sem conflito | nulo |
| `APLICADA_COM_AVISO` | Conflito em que esta edição é a mais recente, ou total recalculado diferente | "Esta alteração substituiu uma mais antiga feita em outro aparelho." ou "O valor foi recalculado com os preços atuais." |
| `DESCARTADA_POR_CONFLITO` | Conflito em que a edição do servidor é mais recente ou empata | "Este orçamento foi alterado em outro aparelho; foi mantida a alteração mais recente (dd/mm/aaaa hh:mm)." (`orcamento` traz o `OrcamentoDTO` atual) |
| `REJEITADA` | Orçamento não é mais rascunho, cliente removido ou dados inválidos | "Este orçamento já foi enviado e não pode mais ser editado.", "Cliente não encontrado." ou a mensagem do campo |

### Regras

- Chave repetida: devolve o `ResultadoOperacaoDTO` guardado em `sincronizacao_operacoes`, sem reaplicar (idempotência).
- Cada operação roda em transação própria; falha de uma NÃO desfaz as outras (resultado `REJEITADA` para ela).
- `CRIAR_ORCAMENTO`: chama a criação da HU-11 (`POST /api/orcamentos`, idempotente por `idLocal`): cria o rascunho, atribui o número pela sequência e `versao = 1`; `idLocal` existente devolve o orçamento existente.
- `CRIAR_CLIENTE`: chama o cadastro da HU-05 (`POST /api/clientes`, idempotente por `idLocal`) e devolve o `id` oficial; as operações seguintes da fila que citam `clienteIdLocal` são reapontadas para esse `id`. A ordem da fila é preservada (o cliente é criado antes do orçamento que o usa).
- `EDITAR_ORCAMENTO`: localiza por `orcamentoId` ou por `idLocal`. Se `versaoBase` for igual à `versao` atual, aplica. Senão compara `editadoEm` (limitado a agora + 5 min) com `orcamentos.editado_em`: maior vence; empate vence o servidor. Ao aplicar, usa a gravação da HU-11 (`versao + 1`, recálculo completo) e `editado_em = editadoEm`.
- Só rascunho aceita edição; outras situações respondem `REJEITADA`.
- O total é recalculado no servidor com `BigDecimal` e os preços atuais pelo serviço da HU-11 (FR-019); `totalMudou` indica diferença para a prévia enviada no campo opcional `valorTotalPrevia` da operação.

| Situação da chamada | Status | `mensagem` |
|---|---|---|
| Processada (mesmo com resultados mistos) | 200 | "Sincronização concluída." |
| Corpo inválido ou mais de 50 operações | 400 | "Pedido de sincronização inválido." |
| Sem sessão | 401 | "Sessão expirada. Entre novamente." |

## Regras de segurança

- Nenhuma rota pública; `SincronizacaoController` NÃO entra em `PUBLICOS` do `ControllersProtegidosTest`.
- Dados pessoais de clientes não vão para log; erros não incluem detalhe de pilha.
- A resposta guardada em `sincronizacao_operacoes.resposta` não contém senha, token ou hash.

## Códigos e exceções

401 `AuthenticationException`; 403 `AccessDeniedException`; 400 validação; 422 `NegocioException`; tratados no `GlobalExceptionHandler`.
