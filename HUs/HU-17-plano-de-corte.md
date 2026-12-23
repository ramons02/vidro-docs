# HU-17: Gerar o plano de corte

**Como** Administrador,
**quero** ver a lista de peças de alumínio com medida e ângulo, encaixadas nas barras,
**para** cortar na serralheria sem desperdício e sem erro.

**Módulo:** Produção
**Fase:** MVP

## Critérios de aceite
1. **Dado** um orçamento Aprovado com esquadria, **quando** o administrador abrir a aba "Plano de corte", **então** vê as folgas da linha usada (trespasse e desconto) e o total de perfil em metros.
2. **Dado** o plano, **quando** exibido, **então** as peças aparecem agrupadas por perfil (marco, travessa e montante da linha).
3. **Dado** cada perfil, **quando** exibido, **então** as peças são encaixadas em barras de 6 m, das maiores para as menores, e cada barra mostra o uso e a sobra em cm.
4. **Dado** cada peça, **quando** exibida, **então** mostra nome, medida e ângulo (45° e 45° no marco com meia esquadria, 90° e 90° nas folhas).
5. **Dado** a aba, **quando** o administrador tocar em "Enviar plano de corte", **então** o plano é enviado para a serralheria em PDF.

## Regras e observações
- A barra padrão tem 6 m (600 cm). A confirmar: perda de serra (espessura do corte) entre peças.
- A confirmar: o plano é gerado só depois de Aprovado, ou também em Rascunho.

## Fora do escopo
- Otimização para aproveitar sobras entre obras diferentes.
- Plano de corte de chapas de vidro.

## Dependências
- HU-12 e HU-15.
