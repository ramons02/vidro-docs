# Modelo de dados: HU-14 Coletar a assinatura eletrônica na proposta

Banco PostgreSQL, `JdbcTemplate`, Flyway. Colunas padrão do `BaseModel`: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true`.

Dependências de schema (HUs de número menor): `orcamentos` (HU-11) e `propostas_pdf` (HU-13). Nenhuma FK para tabela de HU maior.

## Migração `V14_1__criar_assinaturas_proposta.sql`

```sql
CREATE TABLE assinaturas_proposta (
    id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    ativo               BOOLEAN      NOT NULL DEFAULT true,
    orcamento_id        BIGINT       NOT NULL REFERENCES orcamentos (id),
    imagem_png          BYTEA        NOT NULL,
    imagem_sha256       CHAR(64)     NOT NULL,
    documento_hash      CHAR(64)     NOT NULL,
    assinado_em         TIMESTAMPTZ  NOT NULL DEFAULT now(),
    assinado_por        VARCHAR(120) NOT NULL,
    ip                  VARCHAR(45)  NOT NULL,
    aparelho            VARCHAR(300) NOT NULL,
    codigo_verificacao  CHAR(16)     NOT NULL,
    CONSTRAINT uk_assinaturas_orcamento UNIQUE (orcamento_id),
    CONSTRAINT ck_assinaturas_tamanho CHECK (octet_length(imagem_png) <= 204800)
);
```

## Migração `V14_2__bloquear_alteracao_assinaturas.sql`

```sql
CREATE FUNCTION bloquear_alteracao_assinatura() RETURNS trigger AS $$
BEGIN
    RAISE EXCEPTION 'Assinatura registrada não pode ser alterada nem excluída.';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tg_assinaturas_imutavel
    BEFORE UPDATE OR DELETE ON assinaturas_proposta
    FOR EACH ROW EXECUTE FUNCTION bloquear_alteracao_assinatura();
```

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `AssinaturaModel` | `orcamentoId`, `imagemPng` (byte[]), `imagemSha256`, `documentoHash`, `assinadoEm`, `assinadoPor`, `ip`, `aparelho`, `codigoVerificacao` |

## Regras de estado

- Criação (única por orçamento), numa transação: valida a imagem; exige `status` ENVIADO ou APROVADO; calcula `documento_hash` do PDF mais recente sem assinatura; grava a assinatura; gera `propostas_pdf` nova versão com `assinada = true`.
- Falha ao gerar o PDF desfaz a assinatura (transação única).
- Sem atualização nem exclusão (gatilho). O campo `ativo` existe por convenção do core e permanece `true`.
- `assinado_por` é cópia do nome do cliente no momento da assinatura.
- IP e aparelho nunca saem da API: não vão em DTO nem em log; o DTO mostra apenas data e hora, nome e código.

## Impactos em outras tabelas

Nenhuma coluna nova em `orcamentos`; o status só muda pela HU-15. A HU-15 consulta `assinaturas_proposta` para bloquear Recusado em orçamento assinado.
