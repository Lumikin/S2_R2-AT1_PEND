// --- Declaração das variaveis --- //
let listaTarefas = document.querySelector("#listaTarefas");
let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let mensagem = document.querySelector("#mensagem");

// ---  --- //
btnAdicionar.addEventListener("click", () => {
  let NomeTarefa = inputTarefa.value;
  if (NomeTarefa.trim() === "") {
    mensagem.innerText = `Tarefa vazia!`;
    mensagem.className = "text-center fw-bold text-danger ";
    return;
  }
  mensagem.innerText = `A tarefa ${NomeTarefa} foi adicionada`;
  mensagem.className = `text-center fw-bold text-success`;

  let btnRemover = document.createElement("button");

  btnRemover.innerText = "Remover";
  btnRemover.className = "btn btn-danger btn-sm ms-2 ";

  btnRemover.addEventListener("click", () => {
    let removerItem = btnRemover.parentElement;
    removerItem.remove();
    mensagem.innerText = `A tarefa ${NomeTarefa} foi removida`;
    mensagem.className = "text-danger text-center fw-bold";
  });

  let AddTarefa = document.createElement("li");

  AddTarefa.innerText = NomeTarefa;
  AddTarefa.className = "list-group-item d-flex justify-content-between align-items-center ";

  let AddCheckbox = document.createElement("input");
  AddCheckbox.type = "checkbox";
  AddCheckbox.className = "form-check-input ms-2";

  AddCheckbox.addEventListener("change", () => {
    if(AddCheckbox.checked){
        AddTarefa.className ="list-group-item d-flex justify-content-between align-items-center text-decoration-line-through ";
    }
    else {
        AddTarefa.className ="list-group-item d-flex justify-content-between align-items-center";
    }
  });

  AddTarefa.appendChild(btnRemover);
  AddTarefa.appendChild(AddCheckbox);
  listaTarefas.appendChild(AddTarefa);

  inputTarefa.value = "";
});