# Exemplo: HTML, CSS e JavaScript

Esta pasta contém um exemplo simples e didático de uma página web feita com **HTML**, **CSS** e **JavaScript**.

A ideia da página é permitir que o usuário clique em um botão, digite o nome de um equipamento e veja esse equipamento aparecer em uma lista na tela.

## 📁 Arquivos do exemplo

```text
aula-1/exemplo-1/
├── index.html
├── index.css
├── index.js
└── README.md
```

## 🧩 O papel de cada arquivo

### 🏗️ `index.html`

O arquivo `index.html` define a **estrutura da página**.

Nele ficam os elementos que aparecem no navegador, como:

- o título da página;
- o botão;
- a lista onde os equipamentos serão exibidos;
- os links que conectam o HTML ao CSS e ao JavaScript.

O HTML é como o esqueleto da página.

### 🎨 `index.css`

O arquivo `index.css` define a **aparência da página**.

Nele ficam estilos como:

- cor de fundo;
- fonte;
- espaçamento;
- cor do botão;
- efeito ao passar o mouse;
- aparência dos itens da lista.

O CSS é como a roupa e o visual da página.

### ⚙️ `index.js`

O arquivo `index.js` dá **comportamento** à página.

Neste exemplo, ele faz três coisas principais:

- escuta o clique no botão;
- pede o nome de um equipamento usando `prompt`;
- adiciona esse equipamento na lista da página.

O JavaScript é a parte que permite interação.

## 🏗️ Como o HTML está organizado

No `index.html`, a parte principal da página está dentro da tag:

```html
<main class="container">
```

A tag `main` representa o conteúdo principal da página.

Dentro dela temos:

```html
<h1>Lista de equipamentos</h1>
```

Esse é o título visível da página.

Depois vem o botão:

```html
<button type="button">CLIQUE PRA ADICIONAR EQUIPAMENTOS</button>
```

Esse botão será usado para chamar o JavaScript.

E por fim temos a lista:

```html
<ul id="equipment-list"></ul>
```

A tag `ul` cria uma lista. Ela começa vazia, porque os equipamentos serão adicionados depois pelo JavaScript.

O `id="equipment-list"` serve para o JavaScript encontrar essa lista.

No `<head>`, o HTML também carrega o arquivo JavaScript:

```html
<script src="index.js" defer></script>
```

Essa linha conecta o arquivo `index.js` à página.

O atributo `defer` é importante porque faz o navegador esperar o HTML ser lido antes de executar o JavaScript.

## 🎨 Como o CSS funciona neste exemplo

O HTML carrega o CSS com esta linha:

```html
<link rel="stylesheet" href="index.css" />
```

Isso diz ao navegador:

> Use o arquivo `index.css` para estilizar esta página.

No CSS, temos seletores como:

```css
body {
  min-height: 100vh;
  margin: 0;
  font-family: Arial, sans-serif;
  color: white;
  background: linear-gradient(90deg, #073f92 0%, #006c93 48%, #00998f 100%);
}
```

Esse bloco estiliza o corpo inteiro da página.

Algumas propriedades importantes:

- `min-height: 100vh` faz o fundo ocupar pelo menos a altura inteira da tela;
- `margin: 0` remove a margem padrão do navegador;
- `font-family` define a fonte;
- `color: white` deixa o texto branco;
- `background: linear-gradient(...)` cria o fundo em degradê.

O botão é estilizado com:

```css
button {
  border: 2px solid white;
  background: white;
  color: #073f92;
  border-radius: 10px;
  padding: 10px 16px;
  cursor: pointer;
}
```

E o efeito de passar o mouse por cima usa:

```css
button:hover {
  background: #00c2b8;
  color: white;
}
```

O `:hover` é uma pseudo-classe do CSS. Ela aplica estilos quando o mouse está sobre o elemento.

## 🌳 O que é DOM?

DOM significa **Document Object Model**.

Quando o navegador lê o HTML, ele transforma as tags em uma estrutura de objetos que o JavaScript consegue acessar e modificar.

Por exemplo, este HTML:

```html
<button type="button">CLIQUE PRA ADICIONAR EQUIPAMENTOS</button>
```

vira um elemento no DOM.

O JavaScript consegue pegar esse botão com:

```js
const button = document.querySelector("button");
```

Ou seja: o JavaScript não mexe diretamente no arquivo HTML salvo no computador. Ele mexe na página já carregada dentro do navegador.

## ⚙️ Explicando o JavaScript

No arquivo `index.js`, o script começa criando um array:

```js
const listaEquipamentos = [];
```

Um array é uma lista de valores.

Nesse exemplo, ele guarda os nomes dos equipamentos digitados pelo usuário.

Depois, o código pega elementos do HTML:

```js
const button = document.querySelector("button");
const listaElement = document.querySelector("#equipment-list");
```

Aqui usamos `document.querySelector`.

Ele procura elementos na página:

- `"button"` procura a primeira tag `<button>`;
- `"#equipment-list"` procura o elemento com o id `equipment-list`.

Depois disso, o código adiciona um evento ao botão:

```js
button.addEventListener("click", adicionarEquipamento);
```

Isso significa:

> Quando o botão receber um clique, execute a função `adicionarEquipamento`.

Importante: a função não roda imediatamente. Ela fica cadastrada e só será executada quando o usuário clicar.

## ➕ A função `adicionarEquipamento`

Esta função é responsável por adicionar um novo equipamento.

```js
function adicionarEquipamento() {
  const nome = prompt("Digite o nome do equipamento");
```

O `prompt` abre uma caixa para o usuário digitar um texto.

Depois, o código verifica se a pessoa clicou em cancelar:

```js
if (nome === null) {
  return;
}
```

Quando o usuário clica em cancelar, o `prompt` retorna `null`.

O `return` encerra a função naquele ponto.

Depois, o código remove espaços extras do começo e do fim:

```js
const nomeLimpo = nome.trim();
```

Exemplo:

```text
"   Notebook   "
```

vira:

```text
"Notebook"
```

Depois, o código verifica se o nome ficou vazio:

```js
if (nomeLimpo === "") {
  return;
}
```

Isso evita adicionar equipamentos sem nome.

Se estiver tudo certo, o equipamento é salvo no array:

```js
listaEquipamentos.push(nomeLimpo);
```

O método `push` adiciona um novo item ao final do array.

Depois, chamamos:

```js
renderizarEquipamentos();
```

Essa função atualiza a lista que aparece na tela.

Por fim, o texto do botão é alterado:

```js
button.textContent = "CLIQUE PRA ADICIONAR MAIS EQUIPAMENTOS";
```

## 🔄 A função `renderizarEquipamentos`

Esta função desenha a lista de equipamentos na tela.

Ela começa limpando a lista:

```js
listaElement.innerHTML = "";
```

Isso remove os itens antigos da tela.

Depois, ela percorre todos os equipamentos do array:

```js
listaEquipamentos.forEach((equipamento, index) => {
```

O `forEach` executa uma função para cada item do array.

Neste caso:

- `equipamento` é o nome do equipamento atual;
- `index` é a posição dele no array.

Como arrays começam em zero, usamos `index + 1` para mostrar uma contagem mais natural para o usuário:

```js
item.textContent = `Equipamento ${index + 1}: ${equipamento}`;
```

Se o primeiro equipamento está na posição `0`, ele aparece como `Equipamento 1`.

Dentro do `forEach`, o código cria um novo item de lista:

```js
const item = document.createElement("li");
```

Depois coloca texto nesse item:

```js
item.textContent = `Equipamento ${index + 1}: ${equipamento}`;
```

E finalmente coloca esse item dentro da lista:

```js
listaElement.appendChild(item);
```

## 🧾 Tabela rápida de métodos e propriedades

Esta tabela resume alguns métodos e propriedades importantes para estudar.

| Nome | Onde aparece | Para que serve | Retorna algo? | Exemplo curto |
| --- | --- | --- | --- | --- |
| `querySelector` | DOM | Procura um elemento na página usando seletor CSS | Retorna o elemento encontrado ou `null` | `document.querySelector("button")` |
| `addEventListener` | DOM | Registra uma função para responder a um evento | Não usamos o retorno | `button.addEventListener("click", adicionarEquipamento)` |
| `prompt` | Navegador | Abre uma caixa para o usuário digitar algo | Retorna texto ou `null` | `prompt("Digite o nome")` |
| `trim` | String | Remove espaços do começo e do fim de um texto | Retorna uma nova string | `nome.trim()` |
| `push` | Array | Adiciona um item no final do array | Retorna o novo tamanho do array | `listaEquipamentos.push(nomeLimpo)` |
| `forEach` | Array | Percorre cada item do array para executar uma ação | Retorna `undefined` | `listaEquipamentos.forEach((equipamento) => {})` |
| `map` | Array | Percorre o array e cria um novo array transformado | Retorna um novo array | `listaEquipamentos.map((equipamento) => equipamento.toUpperCase())` |
| `createElement` | DOM | Cria um novo elemento HTML pelo JavaScript | Retorna o elemento criado | `document.createElement("li")` |
| `appendChild` | DOM | Coloca um elemento dentro de outro elemento | Retorna o elemento adicionado | `listaElement.appendChild(item)` |
| `innerHTML` | DOM | Lê ou substitui o HTML interno de um elemento | Retorna ou altera HTML em texto | `listaElement.innerHTML = ""` |
| `textContent` | DOM | Lê ou altera apenas o texto de um elemento | Retorna ou altera texto | `button.textContent = "Adicionar"` |

### `forEach` ou `map`?

Use `forEach` quando você quer **fazer uma ação** para cada item.

No nosso exemplo:

```js
listaEquipamentos.forEach((equipamento, index) => {
  const item = document.createElement("li");
  item.textContent = `Equipamento ${index + 1}: ${equipamento}`;
  listaElement.appendChild(item);
});
```

Aqui queremos criar elementos na tela. Por isso `forEach` combina bem.

Use `map` quando você quer **transformar um array em outro array**.

Exemplo:

```js
const listaEquipamentosEmMaiusculas = listaEquipamentos.map((equipamento) => equipamento.toUpperCase());
```

Se `listaEquipamentos` for:

```js
["Notebook", "Projetor", "Microfone"]
```

O resultado de `map` será:

```js
["NOTEBOOK", "PROJETOR", "MICROFONE"]
```

Resumo bem direto:

| Método | Melhor uso |
| --- | --- |
| `forEach` | Fazer algo com cada item |
| `map` | Criar um novo array a partir de outro |

## ⏱️ Ordem de execução do JavaScript na página

Essa é uma parte muito importante.

O navegador executa a página mais ou menos nesta ordem:

1. Lê o começo do `index.html`.
2. Encontra o `<head>`.
3. Carrega as configurações da página, como `charset`, `viewport` e `title`.
4. Encontra o `<link rel="stylesheet" href="index.css" />`.
5. Busca e aplica o CSS do arquivo `index.css`.
6. Encontra o `<script src="index.js" defer></script>`.
7. Começa a baixar o arquivo `index.js`, mas ainda não executa por causa do `defer`.
8. Entra no `<body>`.
9. Cria no DOM o `<main>`, o `<h1>`, o `<button>` e o `<ul>`.
10. Termina de ler o HTML.
11. Executa o JavaScript do arquivo `index.js`.

Como o script usa `defer`, o botão e a lista já existem quando o JavaScript roda.

Por isso estas linhas funcionam:

```js
const button = document.querySelector("button");
const listaElement = document.querySelector("#equipment-list");
```

Se o script estivesse no `<head>` sem `defer`, o JavaScript poderia rodar antes de o botão existir.

```html
<script src="index.js"></script>
```

Nesse caso, `querySelector("button")` poderia retornar `null`.

Por isso usamos:

```html
<script src="index.js" defer></script>
```

O `defer` diz ao navegador:

> Baixe o JavaScript agora, mas execute somente depois que o HTML for lido.

## 🧠 Ordem do código JavaScript

Quando o navegador executa o arquivo `index.js`, ele faz estas partes:

1. Cria o array vazio `listaEquipamentos`.
2. Procura o botão no DOM e guarda em `button`.
3. Procura a lista no DOM e guarda em `listaElement`.
4. Registra o evento de clique no botão.
5. Lê as funções `adicionarEquipamento` e `renderizarEquipamentos`.
6. Para e espera uma ação do usuário.

Depois disso, nada acontece até o usuário clicar no botão.

Quando o usuário clica:

1. O evento `click` acontece.
2. O navegador chama `adicionarEquipamento`.
3. O `prompt` pede o nome.
4. O código valida se o nome existe.
5. O nome é adicionado ao array `listaEquipamentos`.
6. A função `renderizarEquipamentos` redesenha a lista.
7. O texto do botão muda.

## 📚 Fundamentos importantes deste exemplo

Este exercício ensina vários fundamentos da web:

- **HTML semântico:** usamos `main`, `h1`, `button` e `ul` de acordo com o significado de cada elemento.
- **CSS externo:** os estilos ficam separados em `index.css`, deixando o HTML mais limpo.
- **JavaScript externo:** o comportamento fica separado em `index.js` e é carregado pelo HTML.
- **Seletores CSS:** usamos seletores como `body`, `.container`, `button`, `button:hover`, `ul` e `li`.
- **DOM:** o JavaScript acessa e modifica elementos da página.
- **Eventos:** o clique do usuário dispara uma função.
- **Array:** os nomes são guardados em uma lista chamada `listaEquipamentos`.
- **Funções:** o código é dividido em partes menores, como `adicionarEquipamento` e `renderizarEquipamentos`.
- **Renderização:** a tela é atualizada com base nos dados guardados no array.
- **Validação simples:** o código evita adicionar nomes vazios.

## 🔁 Fluxo geral da aplicação

```text
Usuário clica no botão
        ↓
JavaScript abre o prompt
        ↓
Usuário digita um nome
        ↓
Nome é validado
        ↓
Nome é salvo no array listaEquipamentos
        ↓
A lista na tela é redesenhada
        ↓
O novo equipamento aparece na página
```

## ▶️ Como abrir o exemplo

Abra o arquivo `index.html` no navegador.

Não é necessário instalar biblioteca, framework ou servidor para este exemplo funcionar.
