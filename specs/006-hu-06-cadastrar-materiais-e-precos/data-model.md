# Modelo de dados: HU-06 Cadastrar materiais e preços

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

## Migração `V6_1__criar_materiais.sql`

```sql
CREATE TABLE materiais (
    id                    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao     TIMESTAMPTZ   NOT NULL DEFAULT now(),
    ativo                 BOOLEAN       NOT NULL DEFAULT true,
    nome                  VARCHAR(120)  NOT NULL,
    nome_busca            VARCHAR(120)  NOT NULL,
    categoria             VARCHAR(10)   NOT NULL,
    unidade               VARCHAR(5)    NOT NULL,
    preco                 NUMERIC(12,2) NOT NULL,
    preco_atualizado_em   TIMESTAMPTZ   NOT NULL DEFAULT now(),
    atualizado_em         TIMESTAMPTZ   NOT NULL DEFAULT now(),
    CONSTRAINT uk_materiais_nome_busca UNIQUE (nome_busca),
    CONSTRAINT ck_materiais_nome_nao_vazio CHECK (length(btrim(nome)) > 0),
    CONSTRAINT ck_materiais_categoria CHECK (categoria IN ('VIDRO','FERRAGEM','PERFIL','ACESSORIO')),
    CONSTRAINT ck_materiais_unidade CHECK (unidade IN ('M2','UN','KIT','BARRA')),
    CONSTRAINT ck_materiais_categoria_unidade CHECK (
        (categoria = 'VIDRO' AND unidade = 'M2') OR (categoria <> 'VIDRO' AND unidade <> 'M2')),
    CONSTRAINT ck_materiais_preco CHECK (preco >= 0.01 AND preco <= 999999.99)
);
CREATE INDEX ix_materiais_categoria ON materiais (categoria) WHERE ativo;
```

Sem chave estrangeira. Orçamentos (HU-11) e estoque (HU-25) têm número maior e acrescentam a própria chave para `materiais (id)`. A HU-21 acrescenta `fornecedor_id` por `ALTER TABLE` na migração dela.

## Entidade (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `MaterialModel` | `nome`, `nomeBusca`, `categoria` (enum `CategoriaMaterial`), `unidade` (enum `UnidadeMaterial`), `preco` (`BigDecimal`), `precoAtualizadoEm`, `atualizadoEm` |

## DTOs

| Classe | Campos |
|---|---|
| `MaterialRequest` | `nome`, `categoria`, `unidade`, `preco` (texto decimal com ponto, por exemplo `"380.00"`) |
| `MaterialDTO` | `id`, `nome`, `categoria`, `unidade`, `preco` (texto decimal com ponto), `precoAtualizadoEm`, `ativo`, `emUso` |

## Regras de estado

- **Normalização ao gravar**: `nome` com `trim` e espaços internos únicos; `nome_busca` = `nome` em minúsculas, sem acento; `preco` lido de texto por `new BigDecimal(texto)` com validação de padrão `^[0-9]{1,6}(\.[0-9]{1,2})?$` e conversão para escala 2.
- **Preço**: valor fora de 0,01 a 999.999,99 é recusado; mais de 2 casas é recusado, nunca arredondado.
- **Alterar preço**: atualiza `preco` e `preco_atualizado_em = now()` somente se o valor mudou; qualquer edição atualiza `atualizado_em = now()` (usado pela sincronização incremental da HU-22).
- **Categoria e unidade**: pareamento por `CHECK` e pela validação; em material em uso só `nome` e `preco` podem mudar.
- **Inativar e reativar**: alternam `ativo`; inativo não entra na lista padrão nem na escolha de material; orçamentos existentes não mudam.
- **Remover**: `DELETE` físico só quando nenhum `VinculoMaterialVerificador` informa uso; com uso (ou violação de chave estrangeira) responde 409 e a linha permanece.
- **Busca**: termo normalizado igual a `nome_busca`, com `LIKE '%termo%'`. Lista padrão: `ativo = true`, ordenada por `nome_busca`.
- **Congelamento**: nenhum campo desta tabela é lido de volta por orçamentos depois do envio; o orçamento guarda cópia (HU-11).

## Base local do aparelho (IndexedDB `vidro-offline`, HU-22)

| Armazém | Chave | Conteúdo |
|---|---|---|
| `materiais` | `id` | `nome`, `nomeBusca`, `categoria`, `unidade`, `preco` (texto decimal), somente leitura |

## Dados de exemplo (só desenvolvimento)

`vidro-infra/scripts/exemplo-materiais.sql` insere os tipos de vidro do protótipo com preços fictícios; nunca executado em produção e nunca com preços reais.
