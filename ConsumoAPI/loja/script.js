const produtosDiv = document.getElementById("produtos");

fetch("https://fakestoreapi.com/products")
    .then(resposta => resposta.json())
    .then(produtos =>{

        produtosDiv.innerHTML = produtos.map(produtos =>`
            <div class="card">
                <img src= "${produtos.image}" alt="${produtos.title}">
                <h2>${produtos.title}</h2>
                <p>${produtos.price}</p>
                <p>${produtos.category}</p>

            <div class ="btn-card">
                <button class="btn-carrinho" onClick="adicionar()"btn-carrinho">🛒Adicionar</button> <br>
                <button class="btn-comprar" onClick"comprar()"btn-comprar">🛍️Comprar</button>
            </div>
            </div>`
            
        ).join("");
    })
    .catch(erro => {
        console.log("Erro ao acessar dados: ", erro );
    });

    function adicionar () {
        let lista = []
    }
