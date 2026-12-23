# Modelo de dados: HU-17 Plano de corte

Banco PostgreSQL, `JdbcTemplate`, Flyway. Padrão das tabelas como na HU-01. Nenhuma chave estrangeira para tabela de HU de número maior.

## Migração `V17_1__criar_parametros_producao.sql`

```sql
CREATE TABLE parametros_producao (
    id                    BIGINT       PRIMARY KEY DEFAULT 1,
    data_hora_criacao     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo                 BOOLEAN      NOT NULL DEFAULT true,
    comprimento_barra_cm  NUMERIC(6,1) NOT NULL DEFAULT 600.0,
    perda_serra_cm        NUMERIC(3,1) NOT NULL DEFAULT 0.3,
    atualizado_em         TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT ck_parametros_unico CHECK (id = 1),
    CONSTRAINT ck_parametros_barra CHECK (comprimento_barra_cm > 0 AND comprimento_barra_cm <= 1200),
    CONSTRAINT ck_parametros_serra CHECK (perda_serra_cm >= 0 AND perda_serra_cm <= 1.0)
);
INSERT INTO parametros_producao (id) VALUES (1);
```

O registro inicial traz os valores recomendados (barra de 6 m e perda de serra de 0,3 cm).

## Migração `V17_2__criar_envios_plano_corte.sql`

```sql
CREATE TABLE envios_plano_corte (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    orcamento_id       BIGINT      NOT NULL REFERENCES orcamentos (id),
    enviado_em         TIMESTAMPTZ NOT NULL DEFAULT now(),
    usuario_id         BIGINT      NOT NULL REFERENCES usuarios (id)
);
CREATE INDEX ix_envios_plano_corte_orcamento ON envios_plano_corte (orcamento_id);
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `ParametrosProducaoModel` | `comprimentoBarraCm`, `perdaSerraCm`, `atualizadoEm` |
| `EnvioPlanoCorteModel` | `orcamentoId`, `enviadoEm`, `usuarioId` |

## Objetos calculados (sem tabela)

- `PecaCorte`: `itemId`, `ordem`, `peca`, `perfil`, `tipoPerfil` (`MARCO`, `TRAVESSA`, `MONTANTE`), `cor`, `medidaCm`, `angulo`.
- `Barra`: `numero`, `pecas`, `usadoCm`, `sobraCm`.
- `GrupoPerfil`: `perfil`, `cor`, `barras`, `totalPecas`, `totalMetros`.
- `PlanoCorte`: `linhasUsadas` (nome, trespasse, desconto de altura), `grupos`, `pecasForaDaBarra`, `totalPerfilMetros`, `totalBarras`, `avisos`, `podeEnviar`.

Fonte das peças (HU-12, só registros `ativo`): `orcamento_item_cortes` (`peca`, `perfil`, `quantidade` total, `medida_cm`, `angulo_graus`) ligada a `orcamento_itens_esquadria` (`linha_nome`, `trespasse_cm`, `desconto_altura_cm`, `cor_nome`) por `item_id`, e a `orcamento_itens` (`orcamento_id`, `ativo`). `tipoPerfil` é derivado do início do nome do perfil (Marco, Travessa ou Montante).

## Regras de estado

- Só orçamento `APROVADO` com ao menos um item de esquadria gera plano.
- Uso da barra = soma das medidas + `perda_serra_cm` x (número de peças - 1); sobra = barra - uso; uso + sobra = barra (SC-004).
- Parâmetros: registro único; `PUT` atualiza `atualizado_em`. Não existe `POST` nem `DELETE`.
- Envio só é gravado se o plano tem `podeEnviar` verdadeiro no momento do registro.
