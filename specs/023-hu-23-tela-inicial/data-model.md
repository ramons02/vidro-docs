# Modelo de dados: HU-23 Ver a tela Início

A tela Início é um modelo de leitura: **não cria tabelas, colunas nem migração Flyway** (não há `V23_*`). Ela agrega dados de outras HUs, e nenhuma chave estrangeira é criada.

## Fontes de leitura

| Dado | Fonte | HU | Campos usados |
|---|---|---|---|
| Nome do usuário | `usuarios` | HU-01 | `nome` (do token e da consulta do usuário logado) |
| Aprovado no mês | `orcamentos` | HU-11 e HU-15 | `valor_total`, `status`, `decidido_em` (data da decisão registrada pela HU-15, válida quando o status é APROVADO) |
| Orçamentos abertos | `orcamentos` | HU-11 | `status` em (`RASCUNHO`, `ENVIADO`), `ativo` |
| Últimos orçamentos | `orcamentos` e `clientes` | HU-11 e HU-05 | `id`, `numero`, `descricao`, `status`, `valor_total`, `atualizado_em`, nome do cliente |
| A receber | `FinanceiroResumoService.totalAReceber()` | HU-19 | soma dos saldos pendentes |
| Obras em andamento | `orcamentos` e `entregas_obra` | HU-11, HU-15 e HU-18 | `status = 'APROVADO'` sem `entregas_obra.orcamento_id` correspondente |
| Próximos compromissos | `AgendaService.proximos(limite)` | HU-20 | tipo, cliente, data e hora |

## Consultas do módulo (sem Model)

```sql
/* Aprovado no mês (limites calculados na aplicação no fuso America/Sao_Paulo) */
SELECT COALESCE(SUM(valor_total), 0)
  FROM orcamentos
 WHERE ativo AND status = 'APROVADO'
   AND decidido_em >= :inicioMes AND decidido_em < :inicioProximoMes;

/* Orçamentos abertos */
SELECT COUNT(*) FROM orcamentos WHERE ativo AND status IN ('RASCUNHO', 'ENVIADO');

/* Obras em andamento (aprovadas sem entrega assinada) */
SELECT COUNT(*) FROM orcamentos o
 WHERE o.ativo AND o.status = 'APROVADO'
   AND NOT EXISTS (SELECT 1 FROM entregas_obra e WHERE e.orcamento_id = o.id);

/* Últimos orçamentos */
SELECT o.id, o.numero, c.nome AS cliente_nome, o.descricao, o.status, o.valor_total
  FROM orcamentos o JOIN clientes c ON c.id = o.cliente_id
 WHERE o.ativo
 ORDER BY o.atualizado_em DESC, o.numero DESC
 LIMIT 4;
```

`entregas_obra` tem `orcamento_id` único (HU-18). Os índices existentes de `orcamentos` (`status`, `cliente_id`) bastam para dezenas de registros; nenhum índice novo (YAGNI).

## Objetos de transferência (sem tabela)

| Classe | Campos |
|---|---|
| `InicioDTO` | `usuarioNome`, `mesReferencia`, `indicadores`, `ultimosOrcamentos`, `proximosCompromissos`, `geradoEm` |
| `IndicadoresDTO` | `aprovadoNoMes` (decimal), `orcamentosAbertos` (inteiro), `aReceber` (decimal), `obrasEmAndamento` (inteiro) |
| `OrcamentoResumoDTO` | `id`, `numeroFormatado`, `clienteNome`, `descricao`, `status`, `valorTotal` |
| `CompromissoResumoDTO` | `id`, `tipo` (`MEDICAO` ou `INSTALACAO`), `clienteNome`, `dataHora` |

## Armazenamento local (app)

Armazém `resumoInicio` do IndexedDB `vidro-offline` (HU-22): um registro com o último `InicioDTO` e `atualizadoEm`. Não guarda telefone, endereço, senha nem token. É apagado em "Sair" (HU-01 e HU-22).

## Regras

- Limites do mês calculados com `ZoneId.of("America/Sao_Paulo")`: início do mês às 00:00 inclusive, início do mês seguinte exclusive.
- Soma monetária com `BigDecimal`, escala 2, sem `double` nem `float`.
- Resultado vazio: soma `0.00`, contagem `0`, listas vazias.
