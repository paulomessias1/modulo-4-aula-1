// Exercício 1 - Cadastro de equipamentos
// Complete os TODOs usando os conceitos da Aula 1.

// TODO 1:
// Crie um array chamado equipments para guardar os equipamentos cadastrados.

// TODO 2:
// Pegue os elementos do HTML usando document.querySelector.
// Você vai precisar destes elementos:
// - formulário
// - campo de nome
// - campo de categoria
// - campo de patrimônio
// - campo de busca
// - parágrafo de mensagem
// - total cadastrado
// - nomes cadastrados
// - lista de equipamentos

// TODO 3:
// Adicione o evento "submit" no formulário.
// A função chamada deve impedir o recarregamento da página com preventDefault().

// TODO 4:
// Adicione o evento "input" no campo de busca.
// Sempre que o usuário digitar, a lista deve ser renderizada novamente.

function addEquipment(event) {
  // TODO 5:
  // Impedir o comportamento padrão do formulário.

  // TODO 6:
  // Ler os valores dos campos e usar trim() para remover espaços extras.

  // TODO 7:
  // Validar os campos obrigatórios:
  // - nome não pode ser vazio
  // - categoria não pode ser vazia
  // - patrimônio não pode ser vazio
  // Se algum campo estiver vazio, mostre uma mensagem e pare a função com return.

  // TODO 8:
  // Usar find() para verificar se já existe equipamento com o mesmo patrimônio.
  // Se existir, mostre uma mensagem e pare a função com return.

  // TODO 9:
  // Criar um objeto equipment com:
  // - name
  // - category
  // - asset

  // TODO 10:
  // Adicionar o objeto no array usando push().

  // TODO 11:
  // Limpar o formulário, mostrar mensagem de sucesso e chamar renderEquipments().
}

function renderEquipments() {
  // TODO 12:
  // Ler o valor do campo de busca.
  // Use toLowerCase() para facilitar a comparação.

  // TODO 13:
  // Usar filter() para criar uma lista filtrada pelo nome do equipamento.

  // TODO 14:
  // Limpar a lista usando innerHTML = "".

  // TODO 15:
  // Se a lista filtrada estiver vazia, mostre um <li> com uma mensagem.

  // TODO 16:
  // Usar forEach() para percorrer a lista filtrada.
  // Para cada equipamento:
  // - criar um li com document.createElement("li")
  // - preencher o texto ou HTML do li
  // - adicionar na lista com appendChild()

  // TODO 17:
  // Chamar updateSummary().
}

function updateSummary() {
  // TODO 18:
  // Mostrar no total-output a quantidade de equipamentos cadastrados.

  // TODO 19:
  // Usar map() para criar uma lista apenas com os nomes dos equipamentos.
  // Depois, mostrar esses nomes no names-output usando join(", ").
}

function showMessage(text) {
  // TODO 20:
  // Alterar o textContent do parágrafo de mensagem.
}
