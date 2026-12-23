# HU-09: Cadastrar tipologia própria

**Como** Administrador,
**quero** cadastrar tipologias que a Arte Vidros faz e que não estão na biblioteca,
**para** reaproveitar esses projetos em vários orçamentos.

**Módulo:** Esquadrias
**Fase:** MVP

## Critérios de aceite
1. **Dado** a biblioteca, **quando** o administrador tocar em "+ Nova tipologia", **então** abre o formulário com nome, categoria, número de folhas, modelo do desenho e, em alumínio, a linha do perfil.
2. **Dado** o formulário, **quando** o administrador mudar a categoria, o número de folhas ou o modelo, **então** o desenho de prévia se atualiza na hora.
3. **Dado** uma tipologia de alumínio, **quando** o administrador escolher a linha, **então** os campos de trespasse e de desconto na altura da folha vêm preenchidos com os valores da linha e podem ser alterados.
4. **Dado** uma tipologia de alumínio, **quando** o administrador marcar ou desmarcar "Marco com meia esquadria (corte 45°)", **então** o ângulo do marco na prévia muda entre 45° e 90°.
5. **Dado** uma tipologia de alumínio, **quando** o administrador alterar qualquer campo, **então** vê a prévia da lista de corte para um vão de exemplo de 200 por 120 cm.
6. **Dado** o formulário sem nome, **quando** o administrador tentar salvar, **então** o sistema avisa "Informe o nome da tipologia".
7. **Dado** uma tipologia salva, **quando** ela aparecer na biblioteca, **então** tem a etiqueta "Minha" e a opção "Excluir".

## Regras e observações
- O número de folhas vai de 1 a 8.
- A tipologia de alumínio define os descontos que alimentam o plano de corte (HU-17).

## Fora do escopo
- Duplicar e editar uma tipologia pronta.

## Dependências
- HU-07 e HU-08.
