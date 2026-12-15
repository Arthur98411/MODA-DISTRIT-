
const product = {
    name: "Calça Balão",
    price: 129.90
};

let selectedSize = null;
let cart = [];

const sizeButtons = document.querySelectorAll(".size-btn");
const addToCart = document.getElementById("addToCart");
const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkout = document.getElementById("checkout");

// SELECIONAR TAMANHO

sizeButtons.forEach(button => {

    button.addEventListener("click", () => {

        sizeButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedSize = button.dataset.size;

    });

});

// ADICIONAR PRODUTO

addToCart.addEventListener("click", () => {

    if (!selectedSize) {
        alert("Por favor, escolha um tamanho!");
        return;
    }

    cart.push({
        name: product.name,
        size: selectedSize,
        price: product.price
    });

    updateCart();

    alert("Produto adicionado à sacola!");

    selectedSize = null;

    sizeButtons.forEach(btn => {
        btn.classList.remove("active");
    });

});

// ATUALIZAR SACOLA

function updateCart() {

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.textContent = "Sua sacola está vazia.";

    } else {

        cart.forEach(item => {

            const div = document.createElement("div");
            div.className = "cart-item";

            const description = document.createElement("span");

            description.textContent =
                `${item.name} - Tamanho ${item.size}`;

            const price = document.createElement("strong");

            price.textContent = item.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });

            div.append(description, price);

            cartItems.appendChild(div);

        });

    }

    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    }, 0);

    cartTotal.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

// ABRIR SACOLA

cartButton.addEventListener("click", () => {

    cartModal.classList.add("show");

});

// FECHAR SACOLA

closeCart.addEventListener("click", () => {

    cartModal.classList.remove("show");

});

// FECHAR CLICANDO FORA

cartModal.addEventListener("click", event => {

    if (event.target === cartModal) {
        cartModal.classList.remove("show");
    }

});

// FINALIZAR PELO WHATSAPP

checkout.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Sua sacola está vazia!");
        return;
    }

    // COLOQUE AQUI SEU WHATSAPP
    const whatsappNumber = "5599999999999";

    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    }, 0);

    let message =
        "Olá! Vim pelo site MODA DISTRICT e quero fazer um pedido:\n\n";

    cart.forEach(item => {

        message +=
            `• ${item.name} - Tamanho ${item.size} - R$ ${item.price.toFixed(2).replace(".", ",")}\n`;

    });

    message +=
        `\nTotal: R$ ${total.toFixed(2).replace(".", ",")}`;

    message +=
        "\n\nGostaria de saber como finalizar minha compra.";

    const url =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

});

// INICIALIZAR

updateCart();
