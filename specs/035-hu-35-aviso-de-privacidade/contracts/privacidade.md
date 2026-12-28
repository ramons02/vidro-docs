# Contratos: HU-35

## API: `GET` e `PUT /api/vidracaria` (Administrador)

Ganha o campo opcional `contatoPrivacidade` (string ou `null`).

`PUT` (corpo, só o campo novo):

```json
{ "contatoPrivacidade": "privacidade@exemplo.com.br" }
```

| Caso | Resposta |
|---|---|
| Ausente, `null` ou em branco | 200; guarda nulo |
| Até 120 caracteres | 200; devolve aparado |
| Mais de 120 caracteres ou com quebra de linha | 400, `erros: [{campo: "contatoPrivacidade", mensagem: "O contato de privacidade deve ter no máximo 120 caracteres, em uma linha."}]`; a mensagem nunca repete o valor |

`GET` devolve `contatoPrivacidade` em claro ao Administrador (decifrado na leitura). Sem endpoint público novo.

## PDF

Bloco ao fim da proposta, do contrato e do recibo (até 4 linhas, 7,5 pt):

```
PRIVACIDADE (LGPD)
Controlador: <nome>, CNPJ <cnpj>.
Finalidade: elaborar o orçamento, executar o serviço contratado e cumprir obrigações legais e fiscais. Guarda: pelo prazo exigido pela legislação fiscal e contratual.
Direitos do titular (LGPD, art. 18): fale com <contato>. Aviso de privacidade completo em <site>/privacidade
```

Regras: `<contato>` é o contato de privacidade, senão "telefone ou e-mail" da vidraçaria, senão a frase "Direitos do titular" some; `<site>` vem de `ARTE_VIDROS_URL_PUBLICA`, e sem ele a frase do aviso some; o CNPJ some se vazio.

## App

- Página pública `GET /privacidade`: estática, sem API, `title` "Aviso de privacidade | Arte Vidros".
- Campo `contatoPrivacidade` em `salvarVidracaria` (corpo `contatoPrivacidade: string | null`) e em `validarVidracaria` (mensagem "Texto acima do tamanho permitido." acima de 120).
