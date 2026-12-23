# HU-12: Montar orçamento com esquadria de alumínio

**Como** Administrador,
**quero** incluir esquadrias de alumínio no orçamento, com as medidas das peças calculadas,
**para** orçar e produzir a esquadria sem erro de corte.

**Módulo:** Esquadrias
**Fase:** MVP

## Critérios de aceite
1. **Dado** um item, **quando** o administrador escolher "Esquadria de alumínio", **então** aparecem os campos de tipologia, linha do perfil, cor e tipo de vidro, além de largura, altura e quantidade.
2. **Dado** a esquadria, **quando** o administrador informar o vão, **então** o sistema mostra a lista de corte com peça, quantidade, medida e ângulo.
3. **Dado** a lista de corte, **quando** calculada, **então** o marco sai em meia esquadria (45° e 45°) e as folhas em corte reto (90° e 90°), conforme a tipologia.
4. **Dado** a esquadria, **quando** calculada, **então** o sistema mostra o total de metros de perfil, a linha e a cor.
5. **Dado** o item de esquadria, **quando** calculado, **então** o valor é o do vidro mais o do perfil (metros de perfil vezes o preço por metro da linha).
6. **Dado** uma tipologia usada, **quando** o administrador mudar a linha, **então** trespasse e desconto passam a ser os da nova linha.

## Regras e observações
- Marco: 2 peças com a largura e 2 com a altura. Folha (n folhas): 2 travessas de largura dividida por n mais o trespasse, e 2 montantes de altura menos o desconto, por folha.
- Todo cálculo é regra crítica, parametrizado por linha e tipologia, e tem testes automatizados (constituição).

## Fora do escopo
- Esquadrias com formatos especiais (arco, veneziana com bandô).

## Dependências
- HU-07, HU-08, HU-09 e HU-11.
