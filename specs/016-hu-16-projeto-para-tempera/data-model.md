# Modelo de dados: HU-16 Projeto para têmpera

Banco PostgreSQL, `JdbcTemplate`, Flyway. Padrão das tabelas como na HU-01 (`id`, `data_hora_criacao`, `ativo`). Esta HU não tem chave estrangeira para tabela de HU de número maior.

## Migração `V16_1__adicionar_folgas_de_vidro_em_linhas.sql`

```sql
ALTER TABLE linhas_aluminio
    ADD COLUMN desconto_vidro_largura_cm NUMERIC(5,1),
    ADD COLUMN desconto_vidro_altura_cm  NUMERIC(5,1),
    ADD CONSTRAINT ck_linhas_desc_vidro_largura CHECK (desconto_vidro_largura_cm IS NULL OR desconto_vidro_largura_cm >= 0),
    ADD CONSTRAINT ck_linhas_desc_vidro_altura  CHECK (desconto_vidro_altura_cm  IS NULL OR desconto_vidro_altura_cm  >= 0);

ALTER TABLE materiais
    ADD COLUMN espessura_mm SMALLINT,
    ADD COLUMN temperado    BOOLEAN NOT NULL DEFAULT false,
    ADD CONSTRAINT ck_materiais_espessura CHECK (espessura_mm IS NULL OR (espessura_mm BETWEEN 2 AND 30)),
    ADD CONSTRAINT ck_materiais_vidro_atributos CHECK (categoria = 'VIDRO' OR (espessura_mm IS NULL AND NOT temperado));
```

A tabela `materiais` (HU-06, `V6_1`) tem `categoria` (`VIDRO`, `FERRAGEM`, `PERFIL`, `ACESSORIO`) mas não tem espessura nem indicador de temperado; as duas colunas nascem aqui e valem só para a categoria Vidro. Vidros já cadastrados ficam com `temperado = false` até o administrador marcar.

## Migração `V16_2__criar_projeto_tempera_itens.sql`

```sql
CREATE TABLE projeto_tempera_itens (
    id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo               BOOLEAN      NOT NULL DEFAULT true,
    orcamento_item_id   BIGINT       NOT NULL REFERENCES orcamento_itens (id),
    lapidacao           VARCHAR(10)  NOT NULL DEFAULT 'RETA',
    furos_quantidade    INTEGER      NOT NULL DEFAULT 0,
    furo_diametro_mm    NUMERIC(5,1),
    observacao          VARCHAR(200),
    desconto_vidro_largura_cm NUMERIC(5,1),
    desconto_vidro_altura_cm  NUMERIC(5,1),
    folgas_guardadas_em TIMESTAMPTZ,
    atualizado_em       TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uk_projeto_tempera_item UNIQUE (orcamento_item_id),
    CONSTRAINT ck_tempera_lapidacao CHECK (lapidacao IN ('RETA','POLIDA','BISOTE')),
    CONSTRAINT ck_tempera_furos CHECK (furos_quantidade >= 0 AND furos_quantidade <= 50),
    CONSTRAINT ck_tempera_diametro CHECK (
        (furos_quantidade = 0 AND furo_diametro_mm IS NULL)
        OR (furos_quantidade > 0 AND furo_diametro_mm > 0)),
    CONSTRAINT ck_tempera_folgas CHECK (
        (desconto_vidro_largura_cm IS NULL AND desconto_vidro_altura_cm IS NULL AND folgas_guardadas_em IS NULL)
        OR (desconto_vidro_largura_cm >= 0 AND desconto_vidro_altura_cm >= 0 AND folgas_guardadas_em IS NOT NULL))
);
```

## Migração `V16_3__criar_envios_tempera.sql`

```sql
CREATE TABLE envios_tempera (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    orcamento_id       BIGINT      NOT NULL REFERENCES orcamentos (id),
    fornecedor_id      BIGINT,
    canal              VARCHAR(10) NOT NULL,
    enviado_em         TIMESTAMPTZ NOT NULL DEFAULT now(),
    usuario_id         BIGINT      NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_envios_tempera_canal CHECK (canal IN ('PDF','WHATSAPP'))
);
CREATE INDEX ix_envios_tempera_orcamento ON envios_tempera (orcamento_id);
```

`fornecedor_id` fica sem chave estrangeira aqui porque `fornecedores` nasce na HU-21 (número maior); a migração da HU-21 adiciona `fk_envios_tempera_fornecedor` (já descrito na spec dela). Nulo significa "Sem fornecedor" (somente canal PDF).

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `ProjetoTemperaItemModel` | `orcamentoItemId`, `lapidacao` (enum `Lapidacao`), `furosQuantidade`, `furoDiametroMm`, `observacao`, `descontoVidroLarguraCm`, `descontoVidroAlturaCm`, `folgasGuardadasEm`, `atualizadoEm` |
| `EnvioTemperaModel` | `orcamentoId`, `fornecedorId`, `canal` (enum `CanalEnvio`), `enviadoEm`, `usuarioId` |

Alterações em classes existentes: `LinhaAluminioModel`, `LinhaAluminioRequest`, `LinhaAluminioDTO` e `LinhaAluminioValidation` (HU-07) ganham os dois descontos de vidro; `MaterialModel`, `MaterialRequest`, `MaterialDTO` e `MaterialValidation` (HU-06) ganham `espessuraMm` e `temperado`.

Fontes lidas de outras HUs: `orcamento_itens` (HU-11: `tipo`, `material_id`, `vidro_nome`, `largura_cm`, `altura_cm`, `quantidade`, `ativo`), `orcamento_itens_esquadria` (HU-12: `num_folhas`, `trespasse_cm`, `desconto_altura_cm`, `linha_id`, `linha_nome`, `tipologia_nome`), `materiais` (nome, espessura, temperado, `fornecedor_id` da HU-21) e `fornecedores` (`nome`, `whatsapp`).

## Objetos calculados (sem tabela)

- `PecaVidro`: `itemId`, `peca`, `quantidade`, `larguraCm`, `alturaCm`, `espessuraMm`, `tipoVidro`, `lapidacao`, `furosQuantidade`, `furoDiametroMm`, `areaM2`, `fornecedorId`, `erro` (nulo ou texto).
- `GrupoFornecedor`: `fornecedor` (ou nulo), `pecas`, `areaTotalM2`.

## Regras de estado

- Só orçamento `APROVADO` gera lista; qualquer outro status responde 422.
- `furos_quantidade = 0` exige diâmetro nulo; `> 0` exige diâmetro maior que zero.
- Registro em `projeto_tempera_itens` é criado na primeira abertura da aba (padrão Reta, sem furos) ou atualizado por `PUT` (upsert pelo `orcamento_item_id`); item inativo no orçamento é ignorado na lista.
- Folgas guardadas: na primeira abertura em que a linha do item tiver as duas folgas, são copiadas para o registro (`folgas_guardadas_em`); enquanto a linha não as tiver, ficam nulas e a esquadria é bloqueada. Depois de guardadas só mudam pela ação "Atualizar folgas da linha", proibida se houver linha em `envios_tempera` do orçamento.
- Envio só é gravado depois de o PDF ter sido gerado para o mesmo fornecedor no mesmo orçamento.
