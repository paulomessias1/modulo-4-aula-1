// Exercício 1 - Cadastro de equipamentos
// A ideia deste arquivo é controlar a página usando JavaScript.

// Este array é a "memória" da aplicação enquanto a página está aberta.
// Cada equipamento cadastrado será guardado aqui dentro como um objeto.
const equipments = [];

// Aqui buscamos no HTML todos os elementos que o JavaScript vai usar.
// O querySelector encontra um elemento pelo seletor, igual fazemos no CSS.
const form = document.querySelector("#equipment-form");
const nameInput = document.querySelector("#name-input");
const categoryInput = document.querySelector("#category-input");
const assetInput = document.querySelector("#asset-input");
const searchInput = document.querySelector("#search-input");
const messageParagraph = document.querySelector("#message");
const totalOutput = document.querySelector("#total-output");
const namesOutput = document.querySelector("#names-output");
const equipmentList = document.querySelector("#equipment-list");

// Eventos conectam ações do usuário com funções do JavaScript.
// Quando o formulário for enviado, chamamos addEquipment.
form.addEventListener("submit", addEquipment);

// Quando o usuário digitar na busca, renderizamos a lista novamente.
searchInput.addEventListener("input", renderEquipments);

function addEquipment(event) {
  // Formulários recarregam a página por padrão.
  // O preventDefault impede esse recarregamento.
  event.preventDefault();

  // value pega o valor digitado.
  // trim remove espaços extras no começo e no fim.
  const name = nameInput.value.trim();
  const category = categoryInput.value.trim();
  const asset = assetInput.value.trim();

  // Se algum campo obrigatório estiver vazio, mostramos uma mensagem
  // e usamos return para parar a função naquele ponto.
  if (name === "") {
    showMessage("O nome do equipamento é obrigatório.");
    return;
  }

  if (category === "") {
    showMessage("A categoria do equipamento é obrigatória.");
    return;
  }

  if (asset === "") {
    showMessage("O patrimônio do equipamento é obrigatório.");
    return;
  }

  // find procura no array o primeiro item que combina com a condição.
  // Aqui queremos saber se já existe um equipamento com o mesmo patrimônio.
  const repeatedEquipment = equipments.find((equipment) => {
    return equipment.asset === asset;
  });

  if (repeatedEquipment) {
    showMessage("Já existe um equipamento com esse patrimônio.");
    return;
  }

  // Criamos um objeto para representar um equipamento.
  const equipment = {
    name: name,
    category: category,
    asset: asset,
  };

  // push adiciona o novo objeto no final do array.
  equipments.push(equipment);

  // Depois do cadastro, limpamos o formulário,
  // mostramos uma mensagem e atualizamos a lista na tela.
  form.reset();
  showMessage("Equipamento cadastrado com sucesso!");
  renderEquipments();
}

function renderEquipments() {
  // Pegamos o texto da busca em letras minúsculas.
  // Isso deixa a comparação mais fácil.
  const searchTerm = searchInput.value.toLowerCase();

  // filter cria um novo array apenas com os equipamentos que passam no teste.
  // Neste caso, o nome precisa conter o texto digitado na busca.
  const filteredEquipments = equipments.filter((equipment) => {
    return equipment.name.toLowerCase().includes(searchTerm);
  });

  // Limpamos a lista antes de desenhar de novo.
  // Assim evitamos itens duplicados na tela.
  equipmentList.innerHTML = "";

  if (filteredEquipments.length === 0) {
    const li = document.createElement("li");

    li.textContent = "Nenhum equipamento encontrado.";
    equipmentList.appendChild(li);

    updateSummary();
    return;
  }

  // forEach percorre o array filtrado.
  // Para cada equipamento, criamos um li e colocamos dentro da ul.
  filteredEquipments.forEach((equipment) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${equipment.name}</strong>
      - ${equipment.category}
      (Patrimônio: ${equipment.asset})
    `;

    equipmentList.appendChild(li);
  });

  updateSummary();
}

function updateSummary() {
  // Mostra a quantidade total de equipamentos cadastrados.
  totalOutput.textContent = equipments.length;

  // map cria um novo array apenas com os nomes dos equipamentos.
  const names = equipments.map((equipment) => {
    return equipment.name;
  });

  // join transforma o array de nomes em um único texto.
  if (names.length === 0) {
    namesOutput.textContent = "-";
  } else {
    namesOutput.textContent = names.join(", ");
  }
}

function showMessage(text) {
  // textContent altera o texto que aparece dentro do parágrafo de mensagem.
  messageParagraph.textContent = text;
}