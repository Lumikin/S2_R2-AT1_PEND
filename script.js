// --- Declaração das variaveis --- //

let Texto = document.querySelector("#Texto");
let btn = document.querySelector("#btn");
let mensagem = document.querySelector("#mensagem");

// ---  --- //
btn.addEventListener("click", () => {
  Texto.innerText = "Texto alterado com JavaScript!";
  Texto.className = ` text-center text-success`;
});
