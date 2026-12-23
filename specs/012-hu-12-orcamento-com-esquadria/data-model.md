# Modelo de dados: HU-12 Montar orçamento com esquadria de alumínio

Banco PostgreSQL, `JdbcTemplate`, Flyway. Colunas padrão do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

Dependências de schema (HUs de número menor): `linhas_aluminio` (HU-07), `tipologias` (HU-08 e HU-09), `orcamento_itens` (HU-11). Nomes e colunas assumidos estão em `analise.md`.

Tabelas lidas, conforme as specs 007 e 008: `linhas_aluminio` (`id`, `nome`, `preco_metro NUMERIC(7,2)`, `trespasse_cm NUMERIC(4,1)`, `desconto_altura_cm NUMERIC(4,1)`, `ativo`) e `tipologias` (`id`, `nome`, `categoria` com `ALUMINIO`, `folhas` de 1 a 8, `linha_aluminio_id`, `trespasse_cm` e `desconto_altura_cm` nulos na biblioteca, `meia_esquadria`, `propria`, `ativo`). As colunas do item de esquadria abaixo (`num_folhas`, `marco_meia_esquadria`) são cópias congeladas desses campos.

## Migração `V12_1__criar_cores_aluminio.sql`

```sql
CREATE TABLE cores_aluminio (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    nome               VARCHAR(60)  NOT NULL,
    CONSTRAINT uk_cores_aluminio_nome UNIQUE (nome)
);
INSERT INTO cores_aluminio (nome) VALUES ('Branco'), ('Preto'), ('Bronze'), ('Natural anodizado');
```

## Migração `V12_2__criar_orcamento_itens_esquadria.sql`

```sql
CREATE TABLE orcamento_itens_esquadria (
    id                   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo                BOOLEAN      NOT NULL DEFAULT true,
    item_id              BIGINT       NOT NULL REFERENCES orcamento_itens (id),
    tipologia_id         BIGINT       NOT NULL REFERENCES tipologias (id),
    tipologia_nome       VARCHAR(120) NOT NULL,
    linha_id             BIGINT       NOT NULL REFERENCES linhas_aluminio (id),
    linha_nome           VARCHAR(120) NOT NULL,
    cor_id               BIGINT       NOT NULL REFERENCES cores_aluminio (id),
    cor_nome             VARCHAR(60)  NOT NULL,
    num_folhas           SMALLINT     NOT NULL,
    marco_meia_esquadria BOOLEAN      NOT NULL,
    preco_metro          NUMERIC(12,2) NOT NULL,
    trespasse_cm         NUMERIC(5,1) NOT NULL,
    desconto_altura_cm   NUMERIC(5,1) NOT NULL,
    perfil_total_m       NUMERIC(12,3) NOT NULL,
    valor_perfil         NUMERIC(14,2) NOT NULL,
    CONSTRAINT uk_item_esquadria_item UNIQUE (item_id),
    CONSTRAINT ck_item_esquadria_folhas CHECK (num_folhas BETWEEN 1 AND 8),
    CONSTRAINT ck_item_esquadria_params CHECK (trespasse_cm >= 0 AND desconto_altura_cm >= 0 AND preco_metro >= 0)
);
```

## Migração `V12_3__criar_orcamento_item_cortes.sql`

```sql
CREATE TABLE orcamento_item_cortes (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    item_id            BIGINT       NOT NULL REFERENCES orcamento_itens (id),
    ordem              SMALLINT     NOT NULL,
    peca               VARCHAR(60)  NOT NULL,
    perfil             VARCHAR(160) NOT NULL,
    quantidade         INTEGER      NOT NULL,
    medida_cm          NUMERIC(8,1) NOT NULL,
    angulo_graus       SMALLINT     NOT NULL,
    CONSTRAINT ck_cortes_qtd    CHECK (quantidade > 0),
    CONSTRAINT ck_cortes_medida CHECK (medida_cm > 0),
    CONSTRAINT ck_cortes_angulo CHECK (angulo_graus IN (45, 90))
);
CREATE INDEX ix_cortes_item ON orcamento_item_cortes (item_id) WHERE ativo;
```

Peças: `Marco superior/inferior`, `Marco lateral`, `Folha travessa`, `Folha montante`; perfil no formato `Marco Suprema 25`, `Travessa Suprema 25`, `Montante Suprema 25`. O ângulo 45 ou 90 é exibido como "45° / 45°" ou "90° / 90°".

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `CorAluminioModel` | `nome` |
| `ItemEsquadriaModel` | `itemId`, `tipologiaId`, `tipologiaNome`, `linhaId`, `linhaNome`, `corId`, `corNome`, `numFolhas`, `marcoMeiaEsquadria`, `precoMetro`, `trespasseCm`, `descontoAlturaCm`, `perfilTotalM`, `valorPerfil` |
| `CorteModel` | `itemId`, `ordem`, `peca`, `perfil`, `quantidade`, `medidaCm`, `anguloGraus` |

Medidas e valores são `BigDecimal`.

## Regras de estado

- Salvar rascunho: recalcula a lista de corte e substitui os cortes do item (os antigos ficam `ativo = false`), atualiza `perfil_total_m`, `valor_perfil` e `orcamento_itens.valor_item`, `area_m2` e `valor_vidro`.
- Item que deixa de ser esquadria: o registro de esquadria e os cortes ficam `ativo = false`.
- Fora de `RASCUNHO`: nada é regravado.
- Sem chave estrangeira para tabela de HU de número maior.
