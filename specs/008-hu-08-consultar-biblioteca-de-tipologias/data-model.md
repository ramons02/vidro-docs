# Modelo de dados: HU-08 Consultar a biblioteca de tipologias

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

## Migração `V8_1__criar_tipologias.sql`

A chave estrangeira aponta para `linhas_aluminio` (HU-07, número menor), permitida.

```sql
CREATE TABLE tipologias (
    id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo               BOOLEAN      NOT NULL DEFAULT true,
    nome                VARCHAR(80)  NOT NULL,
    categoria           VARCHAR(20)  NOT NULL,
    folhas              SMALLINT     NOT NULL,
    modelo              VARCHAR(12)  NOT NULL,
    propria             BOOLEAN      NOT NULL DEFAULT false,
    linha_aluminio_id   BIGINT       REFERENCES linhas_aluminio (id),
    trespasse_cm        NUMERIC(4,1),
    desconto_altura_cm  NUMERIC(4,1),
    meia_esquadria      BOOLEAN,
    CONSTRAINT ck_tipologias_nome CHECK (length(btrim(nome)) > 0),
    CONSTRAINT ck_tipologias_categoria CHECK (categoria IN ('VIDRO_TEMPERADO', 'VIDRO_COMUM', 'ALUMINIO')),
    CONSTRAINT ck_tipologias_folhas CHECK (folhas BETWEEN 1 AND 8),
    CONSTRAINT ck_tipologias_modelo CHECK (modelo IN ('JANELA', 'PORTA', 'BOX', 'VIDRO_FIXO')),
    CONSTRAINT ck_tipologias_valores_par CHECK ((trespasse_cm IS NULL) = (desconto_altura_cm IS NULL)),
    CONSTRAINT ck_tipologias_faixa CHECK (
        (trespasse_cm IS NULL OR (trespasse_cm >= 0 AND trespasse_cm <= 99.9))
        AND (desconto_altura_cm IS NULL OR (desconto_altura_cm >= 0 AND desconto_altura_cm <= 99.9))),
    CONSTRAINT ck_tipologias_aluminio_campos CHECK (
        (categoria = 'ALUMINIO' AND meia_esquadria IS NOT NULL)
        OR (categoria <> 'ALUMINIO' AND meia_esquadria IS NULL AND linha_aluminio_id IS NULL
            AND trespasse_cm IS NULL AND desconto_altura_cm IS NULL)),
    CONSTRAINT ck_tipologias_propria_aluminio CHECK (
        NOT (propria AND categoria = 'ALUMINIO')
        OR (linha_aluminio_id IS NOT NULL AND trespasse_cm IS NOT NULL))
);
CREATE INDEX ix_tipologias_categoria ON tipologias (categoria) WHERE ativo;
```

## Migração `V8_2__carga_biblioteca_inicial.sql`

Carga de 12 tipologias de amostra (`propria = false`). Dados de catálogo, não pessoais.

| nome | categoria | folhas | modelo | meia_esquadria |
|---|---|---|---|---|
| Box frontal 2 folhas | VIDRO_TEMPERADO | 2 | BOX | nulo |
| Box de canto | VIDRO_TEMPERADO | 3 | BOX | nulo |
| Porta pivotante | VIDRO_TEMPERADO | 1 | PORTA | nulo |
| Porta de correr 2 folhas | VIDRO_TEMPERADO | 2 | PORTA | nulo |
| Sacada 6 folhas | VIDRO_TEMPERADO | 6 | JANELA | nulo |
| Guarda-corpo | VIDRO_TEMPERADO | 3 | VIDRO_FIXO | nulo |
| Espelho lapidado | VIDRO_COMUM | 1 | VIDRO_FIXO | nulo |
| Tampo de mesa | VIDRO_COMUM | 1 | VIDRO_FIXO | nulo |
| Janela 2 folhas | ALUMINIO | 2 | JANELA | verdadeiro |
| Janela 4 folhas | ALUMINIO | 4 | JANELA | verdadeiro |
| Porta de correr | ALUMINIO | 2 | PORTA | verdadeiro |
| Maxim-ar | ALUMINIO | 1 | JANELA | verdadeiro |

Nas de alumínio, `linha_aluminio_id`, `trespasse_cm` e `desconto_altura_cm` ficam nulos (usam a linha do orçamento).

## Entidade (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `TipologiaModel` | `nome`, `categoria` (enum `VIDRO_TEMPERADO`, `VIDRO_COMUM`, `ALUMINIO`), `folhas`, `modelo` (enum `JANELA`, `PORTA`, `BOX`, `VIDRO_FIXO`), `propria`, `linhaAluminioId`, `trespasseCm`, `descontoAlturaCm`, `meiaEsquadria` |

## Regras de estado

- Biblioteca: `propria = false`, imutável pela API (FR-008).
- Listagem: só `ativo = true`; ordem: próprias primeiro (mais recentes antes), depois a biblioteca por `id`.
- O cadastro e a exclusão lógica das próprias são da HU-09.
