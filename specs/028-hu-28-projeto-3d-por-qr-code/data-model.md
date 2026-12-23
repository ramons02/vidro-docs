# Modelo de dados: HU-28 Mostrar o projeto em 3D por QR Code

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

Dependências de schema: `orcamentos` (HU-11, `V11_*`) e `usuarios` (HU-01, `V1`). Os itens do orçamento são lidos por interface de consulta, não por chave estrangeira. Nenhuma chave estrangeira aponta para tabela de HU de número maior.

## Migração `V28_1__criar_projeto_3d_links.sql`

```sql
CREATE TABLE projeto_3d_links (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    orcamento_id       BIGINT      NOT NULL REFERENCES orcamentos (id),
    token              VARCHAR(64) NOT NULL,
    usuario_id         BIGINT      NOT NULL REFERENCES usuarios (id),
    revogado_em        TIMESTAMPTZ,
    CONSTRAINT uk_projeto_3d_token UNIQUE (token),
    CONSTRAINT ck_projeto_3d_token_tamanho CHECK (char_length(token) = 43),
    CONSTRAINT ck_projeto_3d_revogado CHECK ((ativo AND revogado_em IS NULL) OR (NOT ativo AND revogado_em IS NOT NULL))
);
CREATE UNIQUE INDEX ux_projeto_3d_vigente ON projeto_3d_links (orcamento_id) WHERE ativo;
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `Projeto3dLinkModel` | `orcamentoId`, `token`, `usuarioId`, `revogadoEm` |

## Modelo de leitura (sem tabela)

`ItemProjeto3d`, obtido pela interface `OrcamentoProjeto3dConsulta` a partir dos itens do orçamento (HU-11 e HU-12) e das tipologias (HU-08 e HU-09):

| Campo | Tipo | Observação |
|---|---|---|
| `tipo` | `ESQUADRIA` ou `VIDRO` | |
| `rotulo` | texto | Nome da tipologia (por exemplo "Janela de correr 2 folhas") ou do tipo de vidro |
| `folhas` | inteiro opcional | Nulo para vidro |
| `corPerfil` | texto opcional | Nulo para vidro |
| `vidro` | texto | Tipo de vidro (por exemplo "Temperado incolor 8 mm") |
| `larguraCm`, `alturaCm` | decimal | Em cm, maiores que zero |
| `quantidade` | inteiro | Maior que zero |

O DTO público (`Projeto3dPublicoDTO`) tem só `empresa` ("Arte Vidros") e a lista de itens acima. Nada de cliente, valores, número do orçamento ou observações.

## Regras de estado

- Obter ou criar: se existe link vigente para o orçamento, devolve-o; se o orçamento nunca teve link, cria um com token novo; se só existem links desativados, recusa (422) e exige "Gerar novo link". Assim, desativar não é desfeito por abrir a proposta.
- Desativar: `ativo = false` e `revogado_em = now()`. O índice único parcial permite criar outro link vigente depois.
- Gerar novo: desativa o vigente (se houver) e cria outro, na mesma transação.
- Consulta pública por token: só links com `ativo = true`; qualquer outro caso é "não encontrado" (404 único).
- Estado do orçamento: `NAO_CRIADO` (nenhum registro), `VIGENTE` (um registro ativo) ou `DESATIVADO` (só registros inativos).
- Um orçamento tem no máximo um link vigente e pode ter vários desativados (histórico).

## Geometria do modelo (calculada no app, sem persistência)

Unidades em cm. Espessura do perfil 5, divisão entre folhas 2, espessura do vidro 1 (ilustrativas).

- Esquadria com `n` folhas: marco com 4 barras (topo, base, esquerda, direita) de espessura 5; área interna de largura `larguraCm - 10` e altura `alturaCm - 10`; `n - 1` divisões verticais de 2; `n` placas de vidro com largura `(larguraCm - 10 - 2 * (n - 1)) / n` e altura `alturaCm - 10`.
- Vidro: uma placa `larguraCm` por `alturaCm`.
- A extensão total do modelo é sempre `larguraCm` por `alturaCm` (SC-007).
- Se `larguraCm` ou `alturaCm` for menor ou igual a 10 em esquadria, o item cai para placa de vidro sem folhas.

## Carga inicial

Nenhuma.
