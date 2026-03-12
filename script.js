// --- Declaração das variaveis --- //

let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let mensagem = document.querySelector("#mensagem");

// ---  --- //

btn.addEventListener("click", () => {
    
    
    
    
    mensagem.innerText = `Compra realizada com sucesso!`; // Mensagem de compra realizada
    mensagem.className = `text-success fw-bold`; // Classe de estilização
})