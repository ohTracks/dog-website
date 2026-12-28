const botao = document.getElementById("botaoCachorro");
const galeria = document.getElementById("galeria");

async function mostrarCachorro() {
  try {
    const resposta = await fetch("https://dog.ceo/api/breeds/image/random"); // fetch api
    const dados = await resposta.json();

    // new image element
    const novaImagem = document.createElement("img");
    novaImagem.src = dados.message;
    novaImagem.alt = "Random Dog";

    // append to galery
    galeria.appendChild(novaImagem);

    // fade-in
    setTimeout(() => {
      novaImagem.classList.add("visivel");
    }, 50);
    
  } catch (erro) { // catches errors
    console.error("Error while fetching image:", erro);
    alert("Ops! Couldn't generate dog right now.");
  }
}

botao.addEventListener("click", mostrarCachorro);
