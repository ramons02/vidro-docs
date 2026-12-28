# Modelo de dados: HU-35

## Banco

Migração `V35_1__adicionar_contato_de_privacidade.sql` (a última é V34_6):

```sql
ALTER TABLE dados_vidracaria ADD COLUMN contato_privacidade TEXT;
```

| Coluna | Tipo | Regra |
|---|---|---|
| `contato_privacidade` | `TEXT`, nula | Opcional; guarda o valor cifrado (AES-GCM, como telefone e e-mail); até 120 caracteres antes de cifrar |

Sem carga inicial. Registro único (`unico`) inalterado. A coluna entra em `InventarioProtegido` (`soCifrado("dados_vidracaria", "contato_privacidade")`), logo na troca de chave.

## Classes (API)

| Classe | Mudança |
|---|---|
| `DadosVidracariaModel` | `contatoPrivacidade` |
| `DadosVidracariaDTO` e `DadosVidracariaRequest` | `contatoPrivacidade` (após `email`) |
| `DadosVidracariaValidation` | opcional, aparado, até 120, sem caractere de controle |
| `DadosVidracariaRepositoryImpl` | lê, decifra, cifra e grava a coluna |
| `EmpresaPdf` | `contatoPrivacidade`, `siteUrl` e `contatoParaPrivacidade()`; construtor de 4 argumentos mantido |
| `EmpresaPdfService` | lê `arte-vidros.url-publica` e repassa |
| `AvisoPrivacidadePdf` (novo, `core/pdf`) | monta e desenha o bloco |

## App

`DadosVidracaria` (tipo do formulário) ganha `contatoPrivacidade: string`; na API vai `null` quando vazio.
