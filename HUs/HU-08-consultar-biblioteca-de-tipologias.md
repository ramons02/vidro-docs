# HU-08: Consultar a biblioteca de tipologias

**Como** Administrador,
**quero** escolher um projeto pronto de vidro ou esquadria numa biblioteca,
**para** montar o orçamento mais rápido.

**Módulo:** Esquadrias
**Fase:** MVP

## Critérios de aceite
1. **Dado** a tela Tipologias, **quando** o administrador abri-la, **então** vê cartões com o desenho, o nome e a categoria de cada tipologia.
2. **Dado** os filtros, **quando** o administrador escolher Todas, Minhas, Vidro temperado, Vidro comum ou Alumínio, **então** a lista mostra só as tipologias daquela categoria.
3. **Dado** o filtro Alumínio, **quando** selecionado, **então** o sistema mostra as linhas de perfil disponíveis.
4. **Dado** um cartão, **quando** o administrador tocar em "Usar", **então** a tipologia é adicionada a um novo orçamento (HU-11 ou HU-12).
5. **Dado** o filtro Minhas, **quando** não houver tipologia própria, **então** vê a orientação para cadastrar a primeira (HU-09).

## Regras e observações
- A biblioteca inicial traz uma amostra (box, portas, sacada, guarda-corpo, espelho, janelas e maxim-ar); a meta do esboço é chegar a 50 ou mais linhas de esquadria.
- A consulta funciona offline (HU-22).

## Fora do escopo
- Importar projetos de fabricantes.

## Dependências
- HU-07, HU-11 e HU-12.
