# Especificação: HU-35 Dar ao cliente o aviso de privacidade nos documentos e no site

**Branch**: `035-hu-35-aviso-de-privacidade`
**Criada em**: 2026-12-28
**Status**: Especificada
**Origem**: [HUs/HU-35-aviso-de-privacidade.md](../../HUs/HU-35-aviso-de-privacidade.md)
**Módulo / Fase**: Segurança e privacidade / F3
**Complementa**: [HU-32](../032-hu-32-proteger-dados-pessoais-conforme-a-lgpd/spec.md) (FR-022)

> **ATENÇÃO, REVISÃO NECESSÁRIA**: os textos do bloco dos PDFs e da página `/privacidade` são um modelo em termos gerais. Antes de divulgar ao público, o contador ou um advogado DEVE revisar o texto, a base legal de cada finalidade e o prazo de guarda. Esta nota fica só neste documento; a página não a exibe.

## Contexto

A HU-32 protegeu os dados e pediu um aviso curto nos documentos (FR-022), que hoje é uma linha no rodapé da proposta e do contrato. A LGPD (art. 9) pede informação clara sobre finalidade, forma e duração do tratamento, identificação do controlador e direitos do titular. Esta HU entrega o bloco completo e curto nos documentos entregues ao cliente e o texto integral numa página pública.

## O que o código faz hoje (conferido na `dev`)

| Tema | Situação |
|---|---|
| PDF da proposta | `PropostaPdfGerador`: cabeçalho com nome e CNPJ da vidraçaria; rodapé com a linha `DocumentoPdf.AVISO_PRIVACIDADE`; só o nome do cliente como dado pessoal (teste `naoTrazTelefoneEmailNemEndereco`) |
| Contrato e recibo | `DocumentoPdf`; o contrato usa `.avisoPrivacidade()` (linha no rodapé); o recibo não tem aviso |
| Plano de corte e projeto de têmpera | `LayoutPdf.rodapes` sem aviso; documentos de produção, sem dado do cliente além do número do orçamento |
| Dados da vidraçaria | tabela `dados_vidracaria` (V30_2); cnpj, endereço, telefone e e-mail cifrados por campo; `EmpresaPdfService` alimenta o cabeçalho |
| Endereço público | `arte-vidros.url-publica` (`ARTE_VIDROS_URL_PUBLICA`), usado nos links do 3D e do QR Code |
| App | `/3d/[token]` é pública; o site institucional fica em `(site)`; `/sistema/*` tem guarda de sessão; não há `proxy.ts` nem `middleware.ts` |

## Cenários de usuário e testes

### Cenário 1: Proposta com o bloco de privacidade (Prioridade: P1)

**Teste independente**: gerar o PDF de uma proposta e extrair o texto.

1. **Dado** a proposta, **então** termina com "PRIVACIDADE (LGPD)", "Controlador: <nome>, CNPJ <cnpj>", a finalidade, a guarda, o canal do titular e "Aviso de privacidade completo em <site>/privacidade" (CA-1).
2. **Dado** a proposta, **então** o texto não contém CPF, telefone, e-mail nem endereço do cliente (CA-2, SC-002).
3. **Dado** a proposta longa, **então** o bloco vai para a página seguinte inteiro, sem cortar texto nem sobrepor o rodapé.

### Cenário 2: Contrato e recibo (Prioridade: P1)

1. **Dado** o contrato ou o recibo, **então** o bloco é o mesmo e substitui a linha curta da HU-32 (CA-3).
2. **Dado** o plano de corte ou o projeto de têmpera, **então** nada muda.

### Cenário 3: Contato de privacidade (Prioridade: P1)

1. **Dado** a tela da vidraçaria, **então** há o campo opcional "Contato de privacidade", com a dica do que é e o limite de 120 caracteres (CA-4).
2. **Dado** o campo preenchido, **então** o bloco mostra esse contato; vazio, mostra telefone e e-mail da vidraçaria; sem nenhum, a linha do canal some e as demais ficam.
3. **Dado** o contato salvo, **então** o banco guarda o valor cifrado e nenhum log nem mensagem de erro o repete.

### Cenário 4: Página pública `/privacidade` (Prioridade: P1)

1. **Dado** um visitante sem login, **então** a página abre com as seções do aviso completo (CA-5).
2. **Dado** o conteúdo, **então** não há dado real, nome de pessoa, prazo em anos nem detalhe técnico (CA-6).
3. **Dado** a navegação por teclado e leitor de tela, **então** há salto para o conteúdo, `main`, títulos em ordem e seções nomeadas.

## Casos de borda

- Sem cadastro da vidraçaria: o controlador usa o nome e o documento da configuração da empresa (como o cabeçalho).
- Sem `ARTE_VIDROS_URL_PUBLICA` configurada: o padrão é `localhost`; na implantação a variável DEVE apontar para o endereço do app (ver `quickstart.md`). Sem endereço no PDF (uso avulso), só a frase do site some.
- Contato de privacidade com quebra de linha ou mais de 120 caracteres: recusado, sem repetir o valor na mensagem.
- Contato e e-mail iguais, ou só um dos dois: o bloco mostra o que existir, sem "null".
- Caractere fora da fonte do PDF: sai "?" como nos demais textos (comportamento atual).

## Requisitos

### Requisitos funcionais

- **FR-001**: A proposta, o contrato e o recibo DEVEM terminar com o bloco de privacidade de `AvisoPrivacidadePdf`: controlador (nome e CNPJ), finalidade, guarda, canal do titular e endereço do aviso completo, em até 4 linhas de corpo pequeno.
- **FR-002**: A finalidade DEVE ser "elaborar o orçamento, executar o serviço contratado e cumprir obrigações legais e fiscais"; a guarda DEVE ser "pelo prazo exigido pela legislação fiscal e contratual", sem número de anos.
- **FR-003**: O canal do titular DEVE ser o contato de privacidade cadastrado; se vazio, o telefone e o e-mail da vidraçaria; se não houver nenhum, a linha é omitida sem afetar as demais.
- **FR-004**: O endereço do aviso completo DEVE ser `<ARTE_VIDROS_URL_PUBLICA>/privacidade`, a mesma configuração do link do 3D; sem endereço, só essa frase é omitida.
- **FR-005**: O bloco NÃO DEVE acrescentar dado pessoal do cliente: só repete dados da empresa. A proposta continua com o nome do cliente como único dado pessoal.
- **FR-006**: O bloco substitui a linha curta de rodapé da HU-32 (FR-022) na proposta e no contrato, sem duplicidade. Plano de corte e projeto de têmpera NÃO levam o bloco.
- **FR-007**: O bloco DEVE caber em A4 sem cortar texto: se não couber na página, vai inteiro para uma página de continuação.
- **FR-008**: `dados_vidracaria` DEVE ganhar `contato_privacidade` (texto opcional) por migração Flyway nova (V35_1), cifrado por campo com a mesma cifra de telefone e e-mail e incluído no inventário de campos protegidos (rotação de chave, HU-32).
- **FR-009**: A API DEVE aceitar e devolver `contatoPrivacidade` em `GET` e `PUT /api/vidracaria`: opcional, aparado, até 120 caracteres, sem quebra de linha; erros por campo sem repetir o valor.
- **FR-010**: A tela "Dados da vidraçaria" DEVE ter o campo "Contato de privacidade (opcional)" com dica associada por `aria-describedby` e `maxLength` 120.
- **FR-011**: O app DEVE ter a página pública e estática `/privacidade`, sem login, sem chamada à API e sem dado real, fora do guarda de `/sistema`.
- **FR-012**: A página DEVE conter: controlador, dados tratados (nome, contato, CPF ou CNPJ e endereço quando informados, dados do orçamento, assinatura), finalidades, base legal em termos gerais (execução de contrato, obrigação legal, legítimo interesse quando couber), guarda genérica, compartilhamento (hospedagem e e-mail como operadores), segurança em termos gerais, direitos do art. 18 e como exercê-los.
- **FR-013**: A página NÃO DEVE conter número de prazo, nome de pessoa, dado real nem detalhe técnico de segurança (algoritmo, chave, versão).
- **FR-014**: Pt-BR, sem emoji, acessibilidade básica (idioma, `main`, títulos, salto para o conteúdo, foco visível, contraste do site) e telas de 320 a 820 px.

**Conformidade com a constituição (princípio V)**: dado novo = contato de privacidade (da empresa, não do cliente). É cifrado por campo, nunca vai a log, URL nem mensagem de erro, é mostrado só no PDF entregue e na tela do Administrador, e cabe no pedido do titular (nada do titular é gravado). O PDF do cliente continua minimizado ao nome.

## Critérios de sucesso

- **SC-001**: Em teste automatizado, o PDF da proposta, do contrato e do recibo traz o bloco e o endereço do aviso.
- **SC-002**: Em teste automatizado, o PDF da proposta não contém CPF, telefone, e-mail nem endereço do cliente.
- **SC-003**: Ausência de contato de privacidade, de telefone e de e-mail não quebra o PDF.
- **SC-004**: `/privacidade` renderiza sem sessão e sem chamada de rede, e a suite completa de cada repositório passa com 0 falhas.

## Premissas

- A razão social cadastrada na tela da vidraçaria é o campo "Nome" (não há campo separado).
- Não há encarregado (DPO) formal; o canal é o contato de privacidade ou o telefone e e-mail da vidraçaria.
- O prazo de guarda genérico atende por ora; o prazo real vem do contador (lacuna).

## Fora do escopo

- Consentimento registrado, cookies, DPO formal, envio do aviso por e-mail, versão em outros idiomas, mudança nos PDFs de produção.
