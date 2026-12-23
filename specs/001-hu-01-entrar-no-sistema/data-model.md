# Modelo de dados: HU-01 Entrar no sistema

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. Padrão das tabelas: `id BIGINT GENERATED ALWAYS AS IDENTITY`, `data_hora_criacao TIMESTAMPTZ DEFAULT now()`, `ativo BOOLEAN DEFAULT true` (herdados do `BaseModel`).

## Migração `V1__criar_usuarios.sql`

```sql
CREATE TABLE usuarios (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    nome               VARCHAR(120) NOT NULL,
    email              VARCHAR(254) NOT NULL,
    senha_hash         VARCHAR(255) NOT NULL,
    senha_provisoria   BOOLEAN     NOT NULL DEFAULT false,
    perfil             VARCHAR(20) NOT NULL DEFAULT 'ADMIN',
    tentativas_falhas  INTEGER     NOT NULL DEFAULT 0,
    bloqueado_ate      TIMESTAMPTZ,
    CONSTRAINT uk_usuarios_email UNIQUE (email),
    CONSTRAINT ck_usuarios_perfil CHECK (perfil IN ('ADMIN')),
    CONSTRAINT ck_usuarios_email_minusculo CHECK (email = lower(email))
);
```

## Migração `V2__criar_sessoes.sql`

```sql
CREATE TABLE sessoes (
    id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao  TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo              BOOLEAN     NOT NULL DEFAULT true,
    usuario_id         BIGINT      NOT NULL REFERENCES usuarios (id),
    token_hash         CHAR(64)    NOT NULL,
    manter_conectado   BOOLEAN     NOT NULL DEFAULT false,
    expira_em          TIMESTAMPTZ NOT NULL,
    revogada_em        TIMESTAMPTZ,
    CONSTRAINT uk_sessoes_token UNIQUE (token_hash)
);
CREATE INDEX ix_sessoes_usuario ON sessoes (usuario_id) WHERE revogada_em IS NULL;
```

`token_hash` guarda o SHA-256 do token de renovação; o token em si nunca é gravado.

## Entidades (`BaseModel`)

| Classe | Campos além de `id`, `dataHoraCriacao`, `ativo` |
|---|---|
| `UsuarioModel` | `nome`, `email`, `senhaHash`, `senhaProvisoria`, `perfil` (enum `ADMIN`), `tentativasFalhas`, `bloqueadoAte` |
| `SessaoModel` | `usuarioId`, `tokenHash`, `manterConectado`, `expiraEm`, `revogadaEm` |

## Regras de estado

- `bloqueado_ate > now()`: login recusado (429) sem testar a senha.
- Falha de senha: `tentativas_falhas + 1`; ao chegar a 5, grava `bloqueado_ate = now() + 15 min` e zera o contador.
- Sucesso: `tentativas_falhas = 0`, `bloqueado_ate = NULL`.
- `ativo = false`: nenhuma sessão é renovada; sair revoga a sessão (`revogada_em`).
- Renovação gira o token: o antigo é revogado e um novo é emitido. Uso de token já revogado revoga todas as sessões do usuário.

## Carga inicial

Os dois administradores são criados na implantação por script de instalação (variáveis de ambiente, nunca no git), com `senha_provisoria = true`.
