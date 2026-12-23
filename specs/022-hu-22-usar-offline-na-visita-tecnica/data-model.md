# Modelo de dados: HU-22 Usar o app offline na visita técnica

Servidor: PostgreSQL, `JdbcTemplate`, Flyway. Aparelho: IndexedDB (`vidro-offline`). Padrão herdado do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

## Migração `V22_1__criar_operacoes_sincronizadas.sql`

```sql
CREATE TABLE sincronizacao_operacoes (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    chave              UUID        NOT NULL,
    dispositivo_id     UUID        NOT NULL,
    tipo               VARCHAR(30) NOT NULL,
    orcamento_id       BIGINT      REFERENCES orcamentos (id),
    resultado          VARCHAR(30) NOT NULL,
    mensagem           VARCHAR(255),
    editado_em         TIMESTAMPTZ NOT NULL,
    resposta           JSONB       NOT NULL,
    CONSTRAINT uk_sincronizacao_chave UNIQUE (chave),
    CONSTRAINT ck_sincronizacao_tipo CHECK (tipo IN ('CRIAR_ORCAMENTO','EDITAR_ORCAMENTO','CRIAR_CLIENTE')),
    CONSTRAINT ck_sincronizacao_resultado CHECK (resultado IN
        ('APLICADA','APLICADA_COM_AVISO','DESCARTADA_POR_CONFLITO','REJEITADA'))
);
CREATE INDEX ix_sincronizacao_orcamento ON sincronizacao_operacoes (orcamento_id);
```

`orcamentos` nasce na HU-11 (número menor), portanto a FK pode ficar aqui. `resposta` guarda o resultado devolvido ao aparelho, para repetir a mesma resposta quando a chave repetir. A coluna não guarda dados pessoais de clientes além do que o orçamento já contém.

## Migração `V22_2__preparar_orcamentos_para_sincronizacao.sql`

```sql
ALTER TABLE orcamentos
    ADD COLUMN editado_em TIMESTAMPTZ NOT NULL DEFAULT now();
```

- `versao` e `id_local` já existem desde a HU-11 (`V11_1`) e não são recriados: `versao` incrementa a cada gravação e `id_local` (UUID único) liga as edições ao orçamento criado offline.
- `editado_em`: horário da última edição aceita (horário do aparelho limitado ao do servidor); a HU-11 passa a preenchê-lo com `now()` em gravações online, e a sincronização com o `editadoEm` da operação. `atualizado_em` continua sendo o instante de gravação no servidor.

## Entidades da API (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `OperacaoSincronizadaModel` | `chave`, `dispositivoId`, `tipo`, `orcamentoId`, `resultado`, `mensagem`, `editadoEm`, `resposta` |
| `OrcamentoModel` (HU-11, estendido) | `editadoEm` (além de `versao` e `idLocal`, já existentes) |

Enums: `TipoOperacao` (`CRIAR_ORCAMENTO`, `EDITAR_ORCAMENTO`, `CRIAR_CLIENTE`) e `ResultadoOperacao` (`APLICADA`, `APLICADA_COM_AVISO`, `DESCARTADA_POR_CONFLITO`, `REJEITADA`).

## Armazéns do aparelho (IndexedDB `vidro-offline`, versão 1)

| Armazém | Chave | Conteúdo |
|---|---|---|
| `meta` | `chave` | `dispositivoId` (UUID gerado no primeiro uso), `ultimaSincronizacao`, `travaSincronizacao` |
| `clientes` | `id` (ou `idLocal` enquanto pendente) | nome, telefone, endereço, cidade (somente o necessário), `pendente` |
| `materiais` | `id` | nome, categoria, unidade, preço, espessura e temperado (HU-16) |
| `linhas` | `id` | parâmetros da linha de alumínio (preço, trespasse, desconto de altura) |
| `tipologias` | `id` | todos os campos do `TipologiaDTO` (HU-08): nome, categoria, folhas, modelo, própria, linha, trespasse, desconto, meia esquadria |
| `orcamentos` | `idLocal` | registro `OrcamentoLocal` da HU-11 (dados editáveis, `idServidor`, `versao`, `sincronizado`, `ultimaAlteracao`) mais `numero` e `editadoEm`; `sincronizado = false` significa pendente |
| `fila` | `chave` | `tipo`, `idLocal`, `dados`, `editadoEm`, `versaoBase`, `tentativas`, `proximaTentativa`, `situacao` (`PENDENTE`, `ENVIANDO`, `COM_ERRO`) |
| `descartadas` | `chave` | cópia do rascunho descartado, motivo, data, situação do aviso |
| `resumoInicio` | `id` | último resumo da tela Início (HU-23) e data de atualização |

## Regras de estado

- Salvar rascunho offline: grava em `orcamentos` com `sincronizado = false` e acrescenta (ou funde, se já houver operação pendente do mesmo rascunho) uma operação na `fila`.
- Operação `APLICADA` ou `APLICADA_COM_AVISO`: atualiza `orcamentos` com `idServidor`, `numero`, `versao`, `sincronizado = true` e remove da `fila`.
- `DESCARTADA_POR_CONFLITO` ou `REJEITADA` por não ser mais rascunho: move a cópia local para `descartadas`, substitui `orcamentos` pelo estado do servidor e remove da `fila`.
- `REJEITADA` por validação: `situacao = COM_ERRO`, mantém dados.
- Sair: com `fila` vazia, esvazia todos os armazéns; com pendências, exige confirmação.
- A base local NUNCA contém senha, hash, token de renovação, usuários nem lançamentos financeiros.
