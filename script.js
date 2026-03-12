// --- Declaração das variaveis --- //
let Lista = document.querySelector("#Itens");
let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let mensagem = document.querySelector("#mensagem");

// ---  --- //
btn.addEventListener("click", () => {
  let ItenName = input.value.trim();
  if (ItenName === "") {
    mensagem.innerText = "Adicione itens";
    mensagem.className = " text-center text-danger fw-bold";
    return
  }
   mensagem.innerText = "";
  let AddItem = document.createElement("li");
  AddItem.innerText = `${ItenName}`;
  Lista.appendChild(AddItem);
});
