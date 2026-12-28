# HU-35: Dar ao cliente o aviso de privacidade nos documentos e no site

**Como** Administrador,
**quero** que a proposta, o contrato e o recibo entregues ao cliente tragam um aviso curto de privacidade e o endereço de um aviso completo no site,
**para** informar o cliente, conforme a LGPD, quem trata os dados dele, para quê, por quanto tempo e como exercer seus direitos.

**Módulo:** Segurança e privacidade
**Fase:** F3

Complementa a [HU-32](HU-32-proteger-dados-pessoais-conforme-a-lgpd.md), que pediu um aviso curto (FR-022). Esta HU troca esse aviso de uma linha por um bloco de 3 a 4 linhas e cria a página pública com o texto completo.

## Critérios de aceite
1. **Dado** o PDF da proposta, **quando** gerado, **então** termina com um bloco de privacidade com o controlador (nome e CNPJ da vidraçaria), a finalidade, o prazo de guarda em termos gerais, o canal do titular e a frase "Aviso de privacidade completo em <endereço do site>/privacidade".
2. **Dado** o PDF da proposta, **então** o único dado pessoal do cliente continua sendo o nome: nada de CPF, telefone, e-mail ou endereço.
3. **Dado** o contrato e o recibo, **então** trazem o mesmo bloco; o plano de corte e o projeto de têmpera não trazem (documentos internos).
4. **Dado** a tela "Dados da vidraçaria", **quando** o Administrador preencher o "Contato de privacidade" (opcional, até 120 caracteres), **então** o contato sai no bloco; se ficar vazio, sai o telefone e o e-mail da vidraçaria; se não houver nenhum, só essa linha some.
5. **Dado** um visitante sem login, **quando** abrir `/privacidade`, **então** vê o aviso completo em português claro, com controlador, dados tratados, finalidades, base legal em termos gerais, guarda, compartilhamento, segurança em termos gerais, direitos do art. 18 da LGPD e como exercê-los.
6. **Dado** a página pública, **então** não traz dado real, nome de pessoa, prazo em anos inventado nem detalhe técnico de segurança.

## Regras e observações
- O endereço do site vem da configuração que já gera o link do 3D e do QR Code (`ARTE_VIDROS_URL_PUBLICA`).
- O contato de privacidade é cifrado por campo, como o telefone e o e-mail da vidraçaria.
- O texto jurídico e o prazo de guarda precisam de revisão do contador ou de advogado antes de divulgar (ver spec).

## Fora do escopo
- Consentimento com registro, banner de cookies, política de cookies, encarregado (DPO) formal e envio do aviso por e-mail.

## Dependências
- HU-13, HU-27, HU-30 e HU-32.
