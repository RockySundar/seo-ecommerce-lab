
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

function getCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem("aurexCart") || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function getCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem("aurexCart") || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("aurexCart", JSON.stringify(cart));
}

// Available stock for each Aurex product
const stockLimits = {
    "Aurex Chronograph": 5,
    "Aurex Classic": 5,
    "Aurex Heritage": 3,
    "Aurex Elite": 2
};


function displayCart() {

    const cart = getCart();

    cartItemsContainer.replaceChildren();

    let grandTotal = 0;

    if (cart.length === 0) {
        cartItemsContainer.textContent = "Your cart is empty.";
        cartTotal.textContent = "Total: ₹0";
        checkoutButton.disabled = true;
        return;
    }

    checkoutButton.disabled = false;

    cart.forEach(function (item, index) {

        const subtotal = item.price * item.quantity;
        grandTotal += subtotal;

        const productCard = document.createElement("div");

        const productName = document.createElement("h3");
        productName.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            `Price: ₹${item.price.toLocaleString("en-IN")}`;

        // --- Quantity stepper ---
        const quantityRow = document.createElement("div");
        quantityRow.className = "quantity-control";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.textContent = "−";
        decreaseButton.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
        decreaseButton.disabled = item.quantity <= 1;

        const quantityText = document.createElement("span");
        quantityText.textContent = item.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.textContent = "+";
        increaseButton.setAttribute("aria-label", `Increase quantity of ${item.name}`);

        decreaseButton.addEventListener("click", function () {
            changeQuantity(index, -1);
        });

        increaseButton.addEventListener("click", function () {
            changeQuantity(index, 1);
        });

        quantityRow.append(decreaseButton, quantityText, increaseButton);

        // --- Subtotal ---
        const subtotalText = document.createElement("p");
        subtotalText.textContent =
            `Subtotal: ₹${subtotal.toLocaleString("en-IN")}`;

        // --- Remove ---
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {
            removeProduct(index);
        });

        productCard.append(
            productName,
            price,
            quantityRow,
            subtotalText,
            removeButton
        );

        cartItemsContainer.appendChild(productCard);
    });

    cartTotal.textContent =
        `Total: ₹${grandTotal.toLocaleString("en-IN")}`;
}

// Change quantity by +1 / -1, never below 1

function changeQuantity(index, delta) {

    const cart = getCart();

    if (!cart[index]) return;

    const newQuantity = cart[index].quantity + delta;

    // Prevent quantity from going below 1
    if (newQuantity < 1) return;

    // Get available stock for this product
    const availableStock = stockLimits[cart[index].name];

    // Prevent quantity from exceeding available stock
    if (delta > 0 && newQuantity > availableStock) {
        alert(
            "Sorry, only " + availableStock +
            " units of " + cart[index].name +
            " are available."
        );
        return;
    }

    cart[index].quantity = newQuantity;

    saveCart(cart);

    displayCart();
}


function removeProduct(index) {

    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    displayCart();
}

checkoutButton.addEventListener("click", function () {

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    localStorage.setItem("aurexCheckoutMode", "cart");

    window.location.href = "checkout.html";
});

displayCart();