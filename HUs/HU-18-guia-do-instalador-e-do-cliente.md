# HU-18: Usar o guia do instalador e do cliente

**Como** Administrador,
**quero** acompanhar a montagem e a instalação por listas de conferência e colher a assinatura de entrega,
**para** garantir que nada foi esquecido e que o cliente recebeu a obra conferida.

**Módulo:** Produção
**Fase:** MVP

## Critérios de aceite
1. **Dado** um orçamento Aprovado, **quando** o administrador abrir a aba "Guia instalador/cliente", **então** vê duas listas: a do instalador (separação, corte e montagem) e a do cliente (conferência da entrega).
2. **Dado** uma lista, **quando** o administrador marcar uma etapa, **então** ela fica riscada e o contador mostra quantas etapas já foram concluídas.
3. **Dado** a lista do instalador, **quando** exibida, **então** traz as etapas: separar as barras por perfil, cortar o marco em 45° e 45°, cortar as folhas em 90°, montar o marco, montar as folhas, instalar o vidro e fixar e vedar.
4. **Dado** a lista do cliente, **quando** exibida, **então** traz as conferências: medidas e acabamento, abertura e travas, vidros sem trincas, local limpo e orientações de uso e garantia recebidas.
5. **Dado** o fim da entrega, **quando** o cliente desenhar a assinatura final e tocar em "Assinar", **então** a entrega fica registrada com data e hora.

## Regras e observações
- O progresso das listas é salvo no orçamento.
- A confirmar: a assinatura de entrega encerra a obra para o financeiro (HU-19).

## Fora do escopo
- Fotos da obra anexadas ao guia.

## Dependências
- HU-14, HU-15 e HU-17.
