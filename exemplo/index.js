// Array que guarda todos os equipamentos digitados pelo usuário.
const listaEquipamentos = [];

// Pegamos os elementos do HTML para usar no JavaScript.
const button = document.querySelector("button");
const listaElement = document.querySelector("#equipment-list");

// Quando o botão for clicado, a função adicionarEquipamento será chamada.
button.addEventListener("click", adicionarEquipamento);

function adicionarEquipamento() {
  const nome = prompt("Digite o nome do equipamento");

  // Se a pessoa clicar em "Cancelar", a função para aqui.
  if (nome === null) {
    return;
  }

  const nomeLimpo = nome.trim();

  // Se o nome estiver vazio, a função também para aqui.
  if (nomeLimpo === "") {
    return;
  }

  listaEquipamentos.push(nomeLimpo);

  renderizarEquipamentos();

  button.textContent = "CLIQUE PRA ADICIONAR MAIS EQUIPAMENTOS";
}

function renderizarEquipamentos() {
  // Limpamos a lista antes de desenhar todos os equipamentos de novo.
  listaElement.innerHTML = "";

  listaEquipamentos.forEach((equipamento, index) => {
    const item = document.createElement("li");

    item.textContent = `Equipamento ${index + 1}: ${equipamento}`;

    listaElement.appendChild(item);
  });
}