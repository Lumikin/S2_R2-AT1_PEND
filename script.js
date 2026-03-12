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
  let AddTarefa = document.createElement("li");
  AddTarefa.innerText = NomeTarefa;
  listaTarefas.appendChild(AddTarefa);
  
  inputTarefa.value = "";
});
