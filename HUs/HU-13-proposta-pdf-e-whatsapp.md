# HU-13: Gerar a proposta em PDF e enviar por WhatsApp

**Como** Administrador,
**quero** gerar a proposta com a logo da Arte Vidros e enviar ao cliente pelo WhatsApp,
**para** apresentar um orçamento profissional sem papel.

**Módulo:** Orçamentos
**Fase:** MVP

## Critérios de aceite
1. **Dado** um orçamento, **quando** o administrador abrir a proposta, **então** vê a folha com a logo, o número, a validade, o cliente, os itens, a instalação e o total.
2. **Dado** a proposta, **quando** o administrador tocar em "Gerar PDF", **então** o sistema gera o arquivo PDF da proposta com a logo.
3. **Dado** a proposta, **quando** o administrador tocar em "Enviar por WhatsApp", **então** abre a conversa com o cliente com a proposta anexada ou com o link do PDF.
4. **Dado** o envio, **quando** concluído, **então** o orçamento passa de Rascunho para Enviado.
5. **Dado** o aparelho sem conexão, **quando** o administrador tocar em enviar, **então** o sistema avisa que o envio exige conexão e mantém o orçamento como Rascunho.

## Regras e observações
- A proposta usa a logo oficial e o nome Arte Vidros.
- Envio da proposta exige conexão (constituição).
- A confirmar: integração por link do WhatsApp ou pela API oficial.

## Fora do escopo
- Envio por e-mail.

## Dependências
- HU-11, HU-12 e HU-05.
