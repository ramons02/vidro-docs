# Modelo de dados: HU-28

Versões indicativas (research.md, D8).

## `V33_1__criar_projeto_3d_links.sql`

```sql
CREATE TABLE projeto_3d_links (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo             BOOLEAN     NOT NULL DEFAULT true,
    orcamento_id      BIGINT      NOT NULL REFERENCES orcamentos (id),
    token             CHAR(43)    NOT NULL,
    revogado_em       TIMESTAMPTZ,
    CONSTRAINT uk_projeto_3d_token UNIQUE (token),
    CONSTRAINT ck_projeto_3d_revogado CHECK (ativo = (revogado_em IS NULL))
);
CREATE UNIQUE INDEX ux_projeto_3d_vigente ON projeto_3d_links (orcamento_id) WHERE ativo;
```

## `V33_2__criar_projeto_3d_ambientes.sql`

```sql
CREATE TABLE projeto_3d_ambientes (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo             BOOLEAN      NOT NULL DEFAULT true,
    orcamento_id      BIGINT       NOT NULL REFERENCES orcamentos (id),
    caminho           VARCHAR(200) NOT NULL,
    largura_px        INTEGER      NOT NULL,
    altura_px         INTEGER      NOT NULL,
    item_id           BIGINT       REFERENCES orcamento_itens (id),
    pos_x             NUMERIC(6,5),
    pos_y             NUMERIC(6,5),
    largura_rel       NUMERIC(6,5),
    rotacao_graus     NUMERIC(5,1),
    giro_graus        NUMERIC(5,1),
    CONSTRAINT uk_projeto_3d_ambiente UNIQUE (orcamento_id),
    CONSTRAINT ck_projeto_3d_posicao CHECK (
        (item_id IS NULL AND pos_x IS NULL AND pos_y IS NULL AND largura_rel IS NULL AND rotacao_graus IS NULL AND giro_graus IS NULL)
        OR (item_id IS NOT NULL AND pos_x BETWEEN 0 AND 1 AND pos_y BETWEEN 0 AND 1 AND largura_rel > 0 AND largura_rel <= 1
            AND rotacao_graus BETWEEN -45 AND 45 AND giro_graus BETWEEN -60 AND 60))
);
```

Excluir a foto apaga a linha e o arquivo. Item posicionado que for inativado limpa a posição.

## Geometria (no app)

Perfil 5 cm, divisão 2 cm, vidro 1 cm (ilustrativos). Extensão total igual a largura por altura; item de esquadria com lado de 10 cm ou menos vira placa. `pos_x` e `pos_y` são o centro da peça e `largura_rel` a largura dela, como frações da foto.
