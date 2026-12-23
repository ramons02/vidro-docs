# Modelo de dados: HU-09 Cadastrar tipologia própria

Banco PostgreSQL, acesso por `JdbcTemplate`, schema por Flyway. A tabela `tipologias` foi criada na HU-08 (`V8_1`) com todas as colunas usadas aqui: `nome`, `categoria`, `folhas`, `modelo`, `propria`, `linha_aluminio_id` (FK para `linhas_aluminio`, HU-07), `trespasse_cm`, `desconto_altura_cm`, `meia_esquadria`, além de `id`, `data_hora_criacao` e `ativo` do `BaseModel`. Esta HU não altera colunas e não cria FK.

## Migração `V9_1__indice_nome_tipologia.sql`

```sql
CREATE UNIQUE INDEX uk_tipologias_nome_ativo ON tipologias (lower(btrim(nome))) WHERE ativo;
```

Garante nome único entre tipologias ativas (próprias e biblioteca), sem diferenciar maiúsculas e minúsculas nem espaços nas pontas. A carga de amostra da HU-08 tem nomes distintos, portanto o índice pode ser criado sobre ela.

## Restrições já existentes que valem para as próprias

- `ck_tipologias_folhas`: folhas de 1 a 8.
- `ck_tipologias_categoria` e `ck_tipologias_modelo`: valores permitidos.
- `ck_tipologias_aluminio_campos`: em alumínio `meia_esquadria` é obrigatória; nas demais categorias, linha, trespasse, desconto e meia esquadria são nulos.
- `ck_tipologias_propria_aluminio`: própria de alumínio exige `linha_aluminio_id` e `trespasse_cm` (e, pela restrição de par, `desconto_altura_cm`).
- `ck_tipologias_faixa`: trespasse e desconto de 0 a 99,9.

## Entidade (`BaseModel`)

Mesma `TipologiaModel` da HU-08. Para o cadastro entram `TipologiaRequest` (nome, categoria, folhas, modelo, linhaAluminioId, trespasseCm, descontoAlturaCm, meiaEsquadria) e `TipologiaValidation`.

## Regras de estado

- Cadastro: `propria = true`, `ativo = true`. Em alumínio, `linha_aluminio_id` deve apontar para linha ativa; se trespasse e desconto não vierem, copiam-se os da linha. Em vidro, os quatro campos de alumínio são gravados nulos.
- Exclusão: `ativo = false` (exclusão lógica); só se `propria = true`. Nunca `DELETE` físico.
- O nome de uma tipologia excluída fica livre para novo cadastro (índice parcial).
- Orçamentos não referenciam a tipologia por chave estrangeira obrigatória: o item guarda snapshot (HU-12).

## Prévia da lista de corte (não persistida)

Estrutura local do app, por peça: `peca` (texto), `quantidade` (inteiro), `medidaCm` (decimal com 1 casa), `angulo` ("45° / 45°" ou "90° / 90°"). Entrada: vão (largura, altura), número de folhas, trespasse, desconto e meia esquadria.
