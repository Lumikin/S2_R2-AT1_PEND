// --- Declaração das variaveis --- //

let input = document.querySelector("#Input");
let btn = document.querySelector("#btn");
let mensagem = document.querySelector("#mensagem");

// ---  --- //
btn.addEventListener("click", () => {
  let nome = input.value;
  if (nome.trim() === "") {
    mensagem.innerText = "Digite um nome!";
    mensagem.className = "text-danger fw-bold";
    return;
  }
  mensagem.innerText = `OI ${nome}`; // Mensagem de compra realizada
  mensagem.className = `text-success fw-bold`; // Classe de estilização
});
