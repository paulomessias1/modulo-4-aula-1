# Exercício 1: cadastro de equipamentos

Este exercício pertence à **Aula 1** e foi criado para praticar os conteúdos apresentados no exemplo guiado.

A ideia é sair de um exemplo acompanhado pelo professor e fazer uma pequena aplicação com mais autonomia.

## Objetivo

Criar uma página que permita cadastrar equipamentos usando HTML, CSS e JavaScript.

O aluno deve completar o arquivo `index.js`.

## Arquivos

```text
aula-1/exercicio-1/
├── index.html
├── index.css
├── index.js
└── README.md
```

## O que deve funcionar

Ao final, a página deve permitir:

- cadastrar um equipamento com nome, categoria e patrimônio;
- validar campos vazios;
- impedir patrimônio duplicado;
- guardar os equipamentos em um array;
- renderizar os equipamentos cadastrados na tela;
- buscar equipamentos pelo nome;
- mostrar o total de equipamentos cadastrados;
- mostrar os nomes cadastrados em uma linha.

## Conteúdos praticados

| Conteúdo | Onde usar no exercício |
| --- | --- |
| HTML | Estrutura do formulário, inputs, lista e seções |
| CSS | Aparência da página, cards, botões e lista |
| DOM | Buscar elementos com `querySelector` |
| Eventos | Usar `addEventListener` para `submit` e `input` |
| `const` e `let` | Guardar referências e valores que mudam |
| String | Usar `trim()` e `toLowerCase()` |
| Objeto | Criar um objeto para cada equipamento |
| Array | Guardar todos os equipamentos cadastrados |
| `push` | Adicionar equipamento no array |
| `find` | Verificar se o patrimônio já existe |
| `filter` | Filtrar equipamentos pela busca |
| `forEach` | Renderizar cada equipamento na tela |
| `map` | Criar uma lista apenas com os nomes |
| Função | Separar o código em partes menores |

## Passo a passo sugerido

1. Abra `index.js`.
2. Leia todos os TODOs antes de programar.
3. Crie o array `equipments`.
4. Pegue os elementos do HTML com `document.querySelector`.
5. Cadastre o evento de `submit` do formulário.
6. Leia os valores dos campos.
7. Valide campos vazios.
8. Use `find` para evitar patrimônio duplicado.
9. Crie um objeto para o equipamento.
10. Use `push` para adicionar no array.
11. Use `forEach` para mostrar os equipamentos na lista.
12. Use `filter` para fazer a busca funcionar.
13. Use `map` para mostrar os nomes cadastrados no resumo.

## Regras obrigatórias

- Não usar `prompt` neste exercício.
- Usar os campos do formulário.
- Cada equipamento deve ser um objeto.
- Todos os equipamentos devem ficar dentro de um array.
- A página deve atualizar sem recarregar.
- O JavaScript deve ficar em `index.js`.
- O CSS deve ficar em `index.css`.

## Critérios de conclusão

O exercício está concluído quando:

- cadastrar `Notebook`, `Computador`, `PAT-001` adiciona um item na lista;
- tentar cadastrar com algum campo vazio mostra uma mensagem de erro;
- tentar cadastrar outro equipamento com `PAT-001` mostra mensagem de patrimônio duplicado;
- digitar no campo de busca filtra a lista;
- o total cadastrado muda corretamente;
- a lista de nomes cadastrados aparece no resumo.

## Dica

Comece pequeno.

Primeiro faça apenas o cadastro aparecer na lista.

Depois adicione validação.

Depois adicione busca.

Por último, faça o resumo com `map`.
