const products = [
    { id: 1, name: "Smart Watch", price: 1500, emoji: "⌚" },
    { id: 2, name: "Headphones", price: 1000, emoji: "🎧" },
    { id: 3, name: "Shoes", price: 2000, emoji: "👟" },
    { id: 4, name: "Backpack", price: 800, emoji: "🎒" }
];

let cart = [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product">
            <h1>${product.emoji}</h1>
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    document.getElementById("count").textContent = cart.length;

    document.getElementById("cart-items").innerHTML =
        cart.map((item, index) => `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `).join("");

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("total").textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("summary").textContent =
        `Total Items: ${cart.length} | Total Amount: ₹${total}`;

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

displayProducts();