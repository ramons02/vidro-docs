# HU-15: Acompanhar os orçamentos

**Como** Administrador,
**quero** ver todos os orçamentos e o andamento de cada um,
**para** saber quais estão abertos, aprovados ou perdidos.

**Módulo:** Orçamentos
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Orçamentos, **quando** o administrador abri-la, **então** vê a lista com número, cliente, descrição, valor e status (Rascunho, Enviado, Aprovado ou Recusado).
2. **Dado** a lista, **quando** o administrador escolher um filtro de status, **então** só aparecem os orçamentos daquele status.
3. **Dado** o campo de busca, **quando** o administrador digitar um cliente ou número, **então** a lista mostra só os que combinam.
4. **Dado** um orçamento em Rascunho ou Enviado, **quando** o administrador tocar nele, **então** abre para edição ou envio.
5. **Dado** um orçamento Enviado, **quando** o administrador marcar como Aprovado ou Recusado, **então** o status muda e fica registrado com a data.
6. **Dado** um orçamento Aprovado, **quando** o administrador tocar nele, **então** abre o relatório com Proposta, Projeto para têmpera, Plano de corte e Guia instalador/cliente.

## Regras e observações
- A confirmar: orçamento Aprovado pode ser reaberto para edição? (sugestão: não; criar um novo).

## Fora do escopo
- Alerta de orçamento Enviado sem resposta há alguns dias.

## Dependências
- HU-11 e HU-13.
