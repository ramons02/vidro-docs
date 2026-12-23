# Contrato da API: tela Início (HU-23)

Base: `/api/inicio`, controlador `InicioController` com `@PreAuthorize("hasRole('ADMIN')")` na classe. Respostas no envelope `ApiResponse`:

```json
{ "sucesso": true, "mensagem": "texto", "dados": {}, "erros": [] }
```

Mensagens em português do Brasil. Datas em ISO 8601 com fuso. Valores monetários como texto decimal com ponto (`"38450.00"`); o app formata em R$ com vírgula. Autenticação por `Authorization: Bearer <tokenAcesso>` (HU-01).

## GET /api/inicio

Sem corpo e sem parâmetros. O mês de referência é o corrente no fuso `America/Sao_Paulo`.

| Situação | Status | `mensagem` |
|---|---|---|
| Sucesso | 200 | "Resumo carregado." |
| Sem token ou token expirado | 401 | "Sessão expirada. Entre novamente." |
| Sessão restrita (`TROCA_SENHA`) | 403 | "Acesso negado." |
| Falha em alguma fonte | 500 | "Não foi possível carregar o resumo." |

`dados` é `InicioDTO`:

```json
{
  "usuarioNome": "Paulo Exemplo",
  "mesReferencia": "2026-12",
  "indicadores": {
    "aprovadoNoMes": "38450.00",
    "orcamentosAbertos": 9,
    "aReceber": "11200.00",
    "obrasEmAndamento": 4
  },
  "ultimosOrcamentos": [
    { "id": 48, "numeroFormatado": "#0148", "clienteNome": "Maria Exemplo", "descricao": "Box de banheiro 1,20 x 1,90", "status": "APROVADO", "valorTotal": "1850.00" }
  ],
  "proximosCompromissos": [
    { "id": 5, "tipo": "MEDICAO", "clienteNome": "Maria Exemplo", "dataHora": "2026-12-23T14:00:00-03:00" }
  ],
  "geradoEm": "2026-12-23T10:15:00-03:00"
}
```

### Regras

- `ultimosOrcamentos`: no máximo 4, por `atualizado_em` decrescente e, no empate, `numero` decrescente; `status` em `RASCUNHO`, `ENVIADO`, `APROVADO` ou `RECUSADO`.
- `proximosCompromissos`: no máximo 3, com `dataHora` maior ou igual a agora, ordem crescente, sem cancelados.
- `obrasEmAndamento` conta orçamentos Aprovados sem entrega assinada (HU-18).
- Listas vazias retornam `[]`; indicadores sem dados retornam `"0.00"` e `0`.
- A resposta NÃO inclui telefone, endereço, e-mail, hash ou token.

## Navegação associada (app)

| Elemento | Destino |
|---|---|
| Atalho Orçamento e botão "+" | `/sistema/orcamentos/novo` |
| Atalho Calculadora | `/sistema/calculadora` |
| Atalho Cliente | `/sistema/clientes` |
| Atalho Agenda e toque em compromisso | `/sistema/agenda` |
| Toque em orçamento | `/sistema/orcamentos/{id}` (a HU-15 decide edição, envio ou relatório conforme o status) |

## Regras de segurança

- Nenhuma rota pública; `InicioController` NÃO entra em `PUBLICOS` do `ControllersProtegidosTest`.
- Nenhum nome de cliente, descrição ou valor em log; erros sem detalhe de pilha.
- `GlobalExceptionHandler` trata 401, 403 e 500 com o envelope padrão.
