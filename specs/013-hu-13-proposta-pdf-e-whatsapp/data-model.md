# Modelo de dados: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

Banco PostgreSQL, `JdbcTemplate`, Flyway. Colunas padrão do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

Dependências de schema (HUs de número menor): `orcamentos` (HU-11). Nenhuma FK para tabela de HU maior.

## Migração `V13_1__acrescentar_envio_ao_orcamento.sql`

```sql
ALTER TABLE orcamentos
    ADD COLUMN enviado_em TIMESTAMPTZ,
    ADD COLUMN valido_ate DATE,
    ADD CONSTRAINT ck_orcamentos_envio CHECK (status = 'RASCUNHO' OR (enviado_em IS NOT NULL AND valido_ate IS NOT NULL));
```

## Migração `V13_2__criar_propostas_pdf.sql`

```sql
CREATE TABLE propostas_pdf (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo              BOOLEAN      NOT NULL DEFAULT true,
    orcamento_id       BIGINT       NOT NULL REFERENCES orcamentos (id),
    versao             INTEGER      NOT NULL,
    caminho            VARCHAR(300) NOT NULL,
    tamanho_bytes      BIGINT       NOT NULL,
    hash_sha256        CHAR(64)     NOT NULL,
    assinada           BOOLEAN      NOT NULL DEFAULT false,
    gerado_em          TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uk_propostas_pdf_versao UNIQUE (orcamento_id, versao)
);
CREATE INDEX ix_propostas_pdf_orcamento ON propostas_pdf (orcamento_id) WHERE ativo;
```

## Migração `V13_3__criar_proposta_links.sql`

```sql
CREATE TABLE proposta_links (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    orcamento_id       BIGINT      NOT NULL REFERENCES orcamentos (id),
    token              CHAR(43)    NOT NULL,
    expira_em          TIMESTAMPTZ NOT NULL,
    revogado_em        TIMESTAMPTZ,
    CONSTRAINT uk_proposta_links_token UNIQUE (token),
    CONSTRAINT uk_proposta_links_orcamento UNIQUE (orcamento_id)
);
```

Um link por orçamento (o reenvio reutiliza). O token é aleatório de 256 bits, impossível de adivinhar; é gravado como está porque precisa ser reapresentado no reenvio.

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `PropostaPdfModel` | `orcamentoId`, `versao`, `caminho`, `tamanhoBytes`, `hashSha256`, `assinada`, `geradoEm` |
| `PropostaLinkModel` | `orcamentoId`, `token`, `expiraEm`, `revogadoEm` |
| `OrcamentoModel` (acrescenta) | `enviadoEm`, `validoAte` |

## Regras de estado

- Envio (Rascunho para Enviado), numa transação: `OrcamentoService.congelar`, define `enviado_em = now()` e `valido_ate`, grava o PDF versão 1 e cria o link com `expira_em` = fim do dia de `valido_ate` em America/Sao_Paulo.
- Reenvio: não altera `status`, `enviado_em` nem `valido_ate`; reutiliza o PDF mais recente e o link.
- Link inválido: inexistente, `revogado_em` preenchido ou `expira_em` passado.
- Arquivo ausente: o serviço regenera o PDF da versão atual a partir dos valores congelados e atualiza `tamanho_bytes` e `hash_sha256`.
- PDF de Rascunho não gera linha em `propostas_pdf`.

## Arquivos

Diretório `ARTE_VIDROS_ARQUIVOS` (variável de ambiente), volume Docker `arquivos` em `vidro-infra`. Não há backup (constituição): nada aqui promete recuperação, e os PDFs de propostas não assinadas são regeneráveis.
