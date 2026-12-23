# Modelo de dados: HU-05 Cadastrar clientes

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

## Migração `V5_1__criar_clientes.sql`

```sql
CREATE TABLE clientes (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    nome               VARCHAR(120) NOT NULL,
    nome_busca         VARCHAR(120) NOT NULL,
    telefone           VARCHAR(11),
    email              VARCHAR(254),
    endereco           VARCHAR(200),
    cidade             VARCHAR(80),
    id_local           UUID,
    atualizado_em      TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uk_clientes_id_local UNIQUE (id_local),
    CONSTRAINT ck_clientes_telefone CHECK (telefone IS NULL OR telefone ~ '^[0-9]{10,11}$'),
    CONSTRAINT ck_clientes_email_minusculo CHECK (email IS NULL OR email = lower(email)),
    CONSTRAINT ck_clientes_nome_nao_vazio CHECK (length(btrim(nome)) > 0)
);
CREATE INDEX ix_clientes_nome_busca ON clientes (nome_busca);
CREATE INDEX ix_clientes_telefone ON clientes (telefone);
```

Sem chave estrangeira: orçamentos (HU-11) e obras (HU-19) têm número maior e acrescentam a própria chave para `clientes (id)` nas migrações delas.

## Entidade (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `ClienteModel` | `nome`, `nomeBusca`, `telefone`, `email`, `endereco`, `cidade`, `idLocal`, `atualizadoEm` |

## DTOs

| Classe | Campos |
|---|---|
| `ClienteRequest` | `nome`, `telefone`, `email`, `endereco`, `cidade`, `idLocal` (só no cadastro) |
| `ClienteDTO` | `id`, `nome`, `telefone`, `email`, `endereco`, `cidade`, `ativo`, `idLocal` |
| `HistoricoItemDTO` | `tipo` (`ORCAMENTO` ou `OBRA`), `id`, `titulo`, `situacao`, `valor` (decimal, opcional), `data` |

## Regras de estado

- **Normalização ao gravar**: `nome` com `trim` e espaços internos únicos; `nome_busca` = `nome` em minúsculas, sem acento; `telefone` = só dígitos da entrada (vazio vira `NULL`); `email` com `trim` e minúsculas (vazio vira `NULL`); `endereco` e `cidade` com `trim` (vazio vira `NULL`).
- **Busca**: termo normalizado igual a `nome_busca`; `nome_busca LIKE '%termo%'` ou, quando o termo tem dígitos, `telefone LIKE '%dígitos%'`. Lista padrão: `ativo = true`, ordenada por `nome_busca`.
- **Cadastro idempotente**: se já existe linha com o mesmo `id_local`, devolve o cliente existente (200) sem inserir.
- **Desativar e reativar**: alternam `ativo`; o histórico fica. Desativado não aparece na lista padrão nem na escolha de cliente.
- **Remover**: `DELETE` físico só quando nenhum `VinculoClienteVerificador` informa vínculo; com vínculo, 409 e a linha permanece.
- **Edição**: atualiza os campos e `atualizado_em`; não altera `id_local`.

## Base local do aparelho (IndexedDB `vidro-offline`, HU-22)

| Armazém | Chave | Conteúdo |
|---|---|---|
| `clientes` | `id` (servidor) ou `idLocal` | `nome`, `nomeBusca`, `telefone`, `cidade`, `endereco`, `pendente` (booleano); sem e-mail |

A operação `CRIAR_CLIENTE` na fila guarda o formulário completo (inclusive e-mail) até ser enviada, e depois é removida. Ao sair, tudo é apagado (HU-01 e HU-22).

## Dados pessoais

Nome, telefone, e-mail e endereço são dados pessoais (LGPD): coletados só se informados, nunca em log, nunca em dados de exemplo reais.
