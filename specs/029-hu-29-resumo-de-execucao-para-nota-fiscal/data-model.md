# Modelo de dados: HU-29

A versão é indicativa: usar um número maior que o da última migração aplicada.

## `V32_1__acrescentar_solicitar_nf_ao_orcamento.sql`

```sql
ALTER TABLE orcamentos ADD COLUMN solicitar_nf BOOLEAN NOT NULL DEFAULT false;
```

Orçamentos existentes ficam desmarcados; o administrador pode marcar.

## Entidades

`OrcamentoModel` ganha `solicitarNf`. `ResumoFiscalDTO` (leitura, sem tabela): `vidracaria`, `numeroOs`, `dataConclusao`, `solicitarNf`, `tomador`, `materiais[]` (`item`, `descricao`, `quantidade`, `valorUnitario`, `subtotal`), `subtotalMateriais`, `servico` (`descricao`, `codigo`, `codigoDescricao`, `subtotal`), `desconto`, `valorTotal`, `formaPagamento`.

## Configuração

`arte-vidros.fiscal.codigo-servico=07.06.02` e `arte-vidros.fiscal.descricao-servico=Serviços de vidraçaria`.
