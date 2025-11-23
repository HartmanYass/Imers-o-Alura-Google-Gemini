let cardsContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    // Pega o valor do input, remove espaços e converte para minúsculas
    let termoBusca = document.querySelector("input").value.trim().toLowerCase();

    // Filtra os dados com base no termo de busca
    let dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardsContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos
    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.ano}</p>
            <p>${dado.descrição}</p>
            <a href="${dado.link}" target="_blank">Veja Mais</a>
        `
        cardsContainer.appendChild(article);
    }

    if (dados.length === 0) {
        cardsContainer.innerHTML = `<p class="mensagem-erro">Nenhum resultado encontrado.</p>`;
    }
}