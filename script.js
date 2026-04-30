const API = "https://dummyjson.com/products";
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const modal = document.getElementById("modal");
const cartCount = document.getElementById("cart-count");

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCart();

async function fetchProducts() {
    document.getElementById("loader").style.display = "block";

    try {
        const res = await fetch(API);
        const data = await res.json();
        products = data.products;
        displayProducts(products);
    } catch (err) {
        productsContainer.innerHTML = "<p class=\"error\">Error loading products. Please try again later.</p>";
    }

    document.getElementById("loader").style.display = "none";
}

function displayProducts(items) {
    productsContainer.innerHTML = "";

    if (!items.length) {
        productsContainer.innerHTML = "<p class=\"empty\">No products match your search.</p>";
        return;
    }

    items.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${p.thumbnail}" alt="${p.title}">
            <div class="card-body">
                <h3>${p.title}</h3>
                <p class="price">$${p.price}</p>
            </div>
        `;

        card.onclick = () => openModal(p);
        productsContainer.appendChild(card);
    });
}

function openModal(product) {
    modal.classList.remove("hidden");

    modal.innerHTML = `
        <div class="modal-content">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <p class="price">$${product.price}</p>
            <div class="modal-actions">
                <button type="button" class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
}

function closeModal() {
    modal.classList.add("hidden");
}

function addToCart(id) {
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.length;
}

searchInput.addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    const filtered = products.filter(p =>
        p.title.toLowerCase().includes(value)
    );
    displayProducts(filtered);
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

fetchProducts();
