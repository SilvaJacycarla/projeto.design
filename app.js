const lista = [];

class Bolo {
    constructor(id, imagem, nome, descricao, preco) {
        this.id = id;
        this.imagem = imagem;
        this.nome = nome;
        this.descricao = descricao;
        this.preco = preco;
    }

    comoCard() {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${this.imagem}" alt="${this.nome}">
            <div class="product-info">
                <h2>${this.nome}</h2>
                <p>${this.descricao}</p>
                <div class="product-bottom">
                    <strong>${this.preco}</strong>
                    <a href="detalhes.html?id=${this.id}">Ver detalhes</a>
                </div>
            </div>
        `;

        return card;
    }
}

window.addEventListener("load", function() {
    const bolo1 = new Bolo(1, "images/morango.jpg", "Bolo de Morango",
        "Creme suave e morangos frescos.", "R$ 89,90");
    const bolo2 = new Bolo(2, "images/chocolate.jpg", "Bolo de Chocolate",
        "Chocolate com cobertura cremosa.", "R$ 79,90");
    const bolo3 = new Bolo(3, "images/limao.jpg", "Bolo de Limão",
        "Massa leve com sabor cítrico.", "R$ 74,90");
    const bolo4 = new Bolo(4, "images/cenoura.jpg", "Bolo de Cenoura",
        "Bolo caseiro com cobertura de chocolate.", "R$ 69,90");
    const bolo5 = new Bolo(5, "images/coco.jpg", "Bolo de Coco",
        "Massa macia com coco.", "R$ 76,90");
    const bolo6 = new Bolo(6, "images/red-velvet.jpg", "Bolo Red Velvet",
        "Massa aveludada com recheio cremoso.", "R$ 94,90");

    lista.push(bolo1, bolo2, bolo3, bolo4, bolo5, bolo6);
    exibirLista("");

    const nomeProduto = document.getElementById("produto-nome");
    if (nomeProduto !== null) {
        const url = window.location.search;
        const posicao = url.indexOf("=");
        const id = Number(url.substring(posicao + 1));
        const bolo = lista.find(item => item.id == id);

        if (bolo !== undefined) {
            document.getElementById("produto-imagem").src = bolo.imagem;
            document.getElementById("produto-imagem").alt = bolo.nome;
            nomeProduto.textContent = bolo.nome;
            document.getElementById("produto-preco").textContent = bolo.preco;
            document.getElementById("produto-descricao").textContent = bolo.descricao;
        }
    }
});

function exibirLista(nome) {
    const area = document.getElementById("lista-bolos");

    if (area === null) return;

    area.innerHTML = "";

    for (let i = 0; i < lista.length; i++) {
        if (lista[i].nome.toLowerCase().includes(nome)) {
            area.append(lista[i].comoCard());
        }
    }
}

const formulario = document.getElementById("form-busca");

if (formulario !== null) {
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const campo = document.getElementById("busca-bolo");
        const nome = campo.value.toLowerCase().trim();

        exibirLista(nome);
    });
}

const botaoCarrinho = document.getElementById("adicionar-carrinho");

if (botaoCarrinho !== null) {
    botaoCarrinho.addEventListener("click", function() {
        const nomeBolo = document.getElementById("produto-nome").textContent;
        alert(`Você adicionou ${nomeBolo} ao carrinho`);
    });
}


