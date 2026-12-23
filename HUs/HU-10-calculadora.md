# HU-10: Usar a calculadora na visita técnica

**Como** Administrador,
**quero** calcular a área e o valor do vidro na hora, durante a visita,
**para** dar uma noção de preço ao cliente sem montar o orçamento inteiro.

**Módulo:** Orçamentos
**Fase:** MVP

## Critérios de aceite
1. **Dado** a calculadora, **quando** o administrador informar largura e altura em cm, quantidade e o tipo de vidro, **então** o sistema mostra a área total em m², o preço por m² e o valor do vidro.
2. **Dado** qualquer campo alterado, **quando** o administrador digitar, **então** o resultado se atualiza na hora.
3. **Dado** o resultado, **quando** o administrador tocar em "Usar no orçamento", **então** vai para um novo orçamento (HU-11).
4. **Dado** o aparelho sem conexão, **quando** o administrador usar a calculadora, **então** ela funciona normalmente.

## Regras e observações
- Área em m² = largura (cm) por altura (cm) dividido por 10.000, vezes a quantidade.
- Valor = área vezes o preço por m² do vidro escolhido.
- O cálculo é regra crítica e tem testes automatizados (constituição).

## Fora do escopo
- Calcular esquadria na calculadora (fica no orçamento, HU-12).

## Dependências
- HU-06.
