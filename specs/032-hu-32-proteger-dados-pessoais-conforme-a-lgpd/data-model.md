# Modelo de dados: HU-32

Números de versão: `V33_x`, maiores que a última migração aplicada (`V32_1`); ver research.md, D14. Sem comentários SQL em linha neste documento; a descrição está nas tabelas.

## Inventário

| Tabela | Coluna | Hoje | Depois | Índice cego | Observação |
|---|---|---|---|---|---|
| `clientes` | `nome` | claro | cifrado (`nome_cif`) | `nome_idx` | `nome_busca` some |
| `clientes` | `telefone` | claro | cifrado | `telefone_idx` | só dígitos |
| `clientes` | `email` | claro | cifrado | `email_idx` | minúsculas |
| `clientes` | `endereco` (logradouro) | claro | cifrado | não | |
| `clientes` | documento, número, bairro, CEP | cifrado (HU-30) | igual | `documento_idx` | |
| `usuarios` | `email` | claro, único | cifrado | `email_idx` único | login e recuperação de senha |
| `fornecedores` | `telefone`, `whatsapp` | claro | cifrado | não | CHECK de formato sai |
| `agendamentos` | `endereco`, `observacao` | claro | cifrado | não | |
| `contratos` | `contratante_nome`, `contratante_complemento`, `texto` | claro | cifrado | não | texto expandido com dados do cliente |
| `recibos` | `cliente_nome`, `referencia` | claro | cifrado | não | |
| `assinaturas_proposta` | `assinado_por`, `ip`, `aparelho`, `imagem_png` | claro | cifrado | não | tabela imutável (D6) |
| `entregas_obra` | `assinatura_png` | claro | cifrado | não | |
| `orcamentos` | `descricao` | claro | cifrado | não | texto livre |
| `lancamentos_financeiros` | `descricao` | claro | cifrado | não | texto livre |
| `vendas_externas` | `descricao` | claro | cifrado | não | texto livre |
| `sincronizacao_operacoes` | `resposta` | JSONB claro | texto cifrado | não | apagada após 30 dias |
| `dados_vidracaria` | vários | cifrado (HU-30) | igual | não | |
| arquivos | PDFs de proposta, fotos do 3D | claro | cifrado | não | cabeçalho `AVC1` |

Ficam em claro: nomes de materiais, linhas, tipologias e fornecedores, descrições de etapas da guia, de estoque e de fornecedor, valores, datas, status, UF e cidade, tokens e hashes.

## `V33_1__preparar_cifragem_de_clientes_e_usuarios.sql` (expandir)

```sql
ALTER TABLE clientes
    ADD COLUMN nome_cif      TEXT,
    ADD COLUMN nome_idx      CHAR(64),
    ADD COLUMN telefone_cif  TEXT,
    ADD COLUMN telefone_idx  CHAR(64),
    ADD COLUMN email_cif     TEXT,
    ADD COLUMN email_idx     CHAR(64),
    ADD COLUMN endereco_cif  TEXT;
CREATE INDEX ix_clientes_nome_idx     ON clientes (nome_idx)     WHERE nome_idx IS NOT NULL;
CREATE INDEX ix_clientes_telefone_idx ON clientes (telefone_idx) WHERE telefone_idx IS NOT NULL;
CREATE INDEX ix_clientes_email_idx    ON clientes (email_idx)    WHERE email_idx IS NOT NULL;

ALTER TABLE usuarios
    ADD COLUMN email_cif TEXT,
    ADD COLUMN email_idx CHAR(64);
CREATE UNIQUE INDEX uk_usuarios_email_idx ON usuarios (email_idx) WHERE email_idx IS NOT NULL;
```

## `V33_2__preparar_cifragem_dos_demais_dados.sql` (expandir)

```sql
ALTER TABLE fornecedores
    ADD COLUMN telefone_cif TEXT,
    ADD COLUMN whatsapp_cif TEXT;
ALTER TABLE agendamentos
    ADD COLUMN endereco_cif   TEXT,
    ADD COLUMN observacao_cif TEXT;
ALTER TABLE contratos
    ADD COLUMN contratante_nome_cif        TEXT,
    ADD COLUMN contratante_complemento_cif TEXT,
    ADD COLUMN texto_cif                   TEXT;
ALTER TABLE recibos
    ADD COLUMN cliente_nome_cif TEXT,
    ADD COLUMN referencia_cif   TEXT;
ALTER TABLE assinaturas_proposta
    ADD COLUMN assinado_por_cif TEXT,
    ADD COLUMN ip_cif           TEXT,
    ADD COLUMN aparelho_cif     TEXT,
    ADD COLUMN imagem_cif       TEXT;
ALTER TABLE entregas_obra
    ADD COLUMN assinatura_cif TEXT;
ALTER TABLE orcamentos
    ADD COLUMN descricao_cif TEXT;
ALTER TABLE lancamentos_financeiros
    ADD COLUMN descricao_cif TEXT;
ALTER TABLE vendas_externas
    ADD COLUMN descricao_cif TEXT;
ALTER TABLE sincronizacao_operacoes
    ADD COLUMN resposta_cif TEXT;
```

As colunas em claro que são `NOT NULL` (por exemplo `assinaturas_proposta.ip`, `contratos.contratante_nome`, `orcamentos.descricao`) passam a aceitar nulo nesta migração, para a versão final deixar de gravá-las antes da contração; a obrigatoriedade passa à aplicação e a CHECK `col_cif IS NOT NULL` entra na contração.

## `V33_3__liberar_cifragem_das_assinaturas.sql`

```sql
CREATE OR REPLACE FUNCTION bloquear_alteracao_assinatura() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'UPDATE'
       AND (to_jsonb(NEW) - 'assinado_por' - 'ip' - 'aparelho' - 'imagem_png'
                          - 'assinado_por_cif' - 'ip_cif' - 'aparelho_cif' - 'imagem_cif')
         = (to_jsonb(OLD) - 'assinado_por' - 'ip' - 'aparelho' - 'imagem_png'
                          - 'assinado_por_cif' - 'ip_cif' - 'aparelho_cif' - 'imagem_cif') THEN
        RETURN NEW;
    END IF;
    RAISE EXCEPTION 'Assinatura registrada não pode ser alterada nem excluída.';
END;
$$ LANGUAGE plpgsql;
```

O gatilho continua barrando `DELETE` e qualquer mudança em `orcamento_id`, hashes, data e código de verificação.

## `V33_4__criar_controle_e_solicitacoes_do_titular.sql`

```sql
CREATE TABLE lgpd_controle (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo             BOOLEAN     NOT NULL DEFAULT true,
    unico             BOOLEAN     NOT NULL DEFAULT true,
    canario           TEXT,
    fase              VARCHAR(20) NOT NULL DEFAULT 'EXPANDIDO',
    verificado_em     TIMESTAMPTZ,
    CONSTRAINT uk_lgpd_controle_unico UNIQUE (unico),
    CONSTRAINT ck_lgpd_controle_fase CHECK (fase IN ('EXPANDIDO','PREENCHIDO','VERIFICADO','CONTRAIDO'))
);

CREATE TABLE solicitacoes_titular (
    id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_hora_criacao TIMESTAMPTZ NOT NULL DEFAULT now(),
    ativo             BOOLEAN     NOT NULL DEFAULT true,
    tipo              VARCHAR(12) NOT NULL,
    titular_tipo      VARCHAR(12) NOT NULL,
    titular_id        BIGINT      NOT NULL,
    recebida_em       DATE        NOT NULL,
    atendida_em       TIMESTAMPTZ,
    resultado         VARCHAR(14),
    reter_ate         DATE,
    usuario_id        BIGINT      NOT NULL REFERENCES usuarios (id),
    CONSTRAINT ck_solic_tipo CHECK (tipo IN ('ACESSO','CORRECAO','ELIMINACAO')),
    CONSTRAINT ck_solic_titular CHECK (titular_tipo IN ('CLIENTE','FORNECEDOR','USUARIO')),
    CONSTRAINT ck_solic_resultado CHECK (resultado IS NULL OR resultado IN ('ATENDIDA','ELIMINADO','ANONIMIZADO')),
    CONSTRAINT ck_solic_atendida CHECK ((atendida_em IS NULL) = (resultado IS NULL))
);
CREATE INDEX ix_solic_abertas ON solicitacoes_titular (recebida_em) WHERE atendida_em IS NULL;
```

A tabela guarda `titular_id`, nunca nome nem contato. A função `registrar_remocao_sincronizacao` (V22_3) já cobre a remoção física de clientes; fornecedores passam a usar a mesma função na eliminação.

## `V34_6__contrair_dados_pessoais_em_claro.sql` (versão final, em `db/migration`)

A produção nasce vazia: em banco sem dado em claro roda sozinha, sem exigir a fase `VERIFICADO`. Em banco com dado em claro recusa rodar ("Contracao recusada"), salvo fase `VERIFICADO` e nenhuma linha em claro sem o par cifrado (caminho legado). As colunas cifradas mantêm o sufixo `_cif` (não são renomeadas). O gatilho da assinatura da `V34_3` já aceita a mudança. Para cada coluna cifrada: `SET NOT NULL` onde era obrigatória, remoção da coluna em claro, e para `clientes` a remoção de `nome_busca`, `telefone`, `email`, `endereco` e do índice `ix_clientes_nome_busca` e `ix_clientes_telefone`; para `usuarios` a remoção de `email`, `uk_usuarios_email` e `ck_usuarios_email_minusculo`; para `fornecedores` a remoção de `telefone`, `whatsapp` e das CHECK de formato; renomear `*_cif` para o nome original; recriar `ck_fornecedores_contato` sobre as colunas cifradas; `UPDATE lgpd_controle SET fase = 'CONTRAIDO'`.

## Entidades e classes

| Classe | Mudança |
|---|---|
| `CifradorCampo` | `indices(contexto, valor)` (atual e anterior); `cifrarBytes` e `decifrarBytes` para arquivos; `idChave()` |
| `ClienteModel`, `UsuarioModel`, `FornecedorModel`, `AgendamentoModel`, `ContratoModel`, `ReciboModel`, `AssinaturaPropostaModel` e outros do inventário | campos lidos já decifrados nos repositórios; o modelo continua com texto em claro na memória |
| `ArmazenamentoArquivos` | grava e lê com cifra e cabeçalho `AVC1`; aceita o formato antigo |
| `LgpdControleModel`, `SolicitacaoTitularModel` (novos, `BaseModel`) | tabelas acima |
| módulo `business/privacidade` (novo) | situação, regravação, solicitações, relatório e eliminação |
