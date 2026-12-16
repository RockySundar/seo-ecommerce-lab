
// 1. Select the main product image
const mainProductImage = document.getElementById("mainProductImage");

// 2. Select all thumbnail buttons
const thumbnails = document.querySelectorAll(".thumbnail");

// 3. Add click events to thumbnails
thumbnails.forEach(thumbnail => {

  thumbnail.addEventListener("click", function() {

    // Get the image URL from data-image
    const imageUrl = this.dataset.image;

    // Update the main product image
    mainProductImage.src = imageUrl;

    // Remove active class from all thumbnails
    thumbnails.forEach(item => {
      item.classList.remove("active");
    });

    // Add active class to clicked thumbnail
    this.classList.add("active");

  });

});
const quantityInput = document.getElementById("quantityInput");
const increaseButton = document.getElementById("increaseQuantity");
const decreaseButton = document.getElementById("decreaseQuantity");

// Increase quantity
increaseButton.addEventListener("click", function () {
  quantityInput.value = Number(quantityInput.value) + 1;
});

// Decrease quantity
decreaseButton.addEventListener("click", function () {
  if (Number(quantityInput.value) > 1) {
    quantityInput.value = Number(quantityInput.value) - 1;
  }
});

const addToCartButton = document.querySelector(".add-to-cart");
const cartButton = document.getElementById("cartButton");

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("aurexCart")) || [];

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartButton.textContent = `Cart (${totalQuantity})`;
}

// Display saved cart count when page loads
updateCartCount();

// Add product to cart
addToCartButton.addEventListener("click", function () {

    const quantity = Number(quantityInput.value);
    const availableStock = Number(addToCartButton.dataset.stock);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        quantityInput.value = 1;
        return;
    }

    const productName = document.querySelector("h1").textContent;

    const productPrice = Number(
        document.querySelector(".product-price").textContent
            .replace(/[₹,]/g, "")
    );

    const cart = JSON.parse(localStorage.getItem("aurexCart")) || [];

    const existingProduct = cart.find(
        item => item.name === productName
    );

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    // Check available stock BEFORE updating the cart
    if (currentQuantity + quantity > availableStock) {
        alert(
            "Sorry, only " + availableStock +
            " units are available. You already have " +
            currentQuantity + " in your cart."
        );
        return;
    }

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: quantity
        });
    }

    localStorage.setItem("aurexCart", JSON.stringify(cart));

    updateCartCount();

    alert("Product added to cart successfully!");
});

const buyNowButton = document.querySelector(".buy-now");

buyNowButton.addEventListener("click", function () {

    const quantity = Number(quantityInput.value);
    const availableStock = Number(addToCartButton.dataset.stock);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        quantityInput.value = 1;
        return;
    }

    const productName = document.querySelector("h1").textContent;

    const productPrice = Number(
        document.querySelector(".product-price").textContent
            .replace(/[₹,]/g, "")
    );

    const order = {
        name: productName,
        price: productPrice,
        quantity: quantity
    };

    if (quantity > availableStock) {
        alert("Sorry, only " + availableStock + " units are available.");
        return;
    }

    localStorage.setItem("aurexOrder", JSON.stringify(order));

    localStorage.setItem("aurexCheckoutMode", "buy-now");

    window.location.href = "checkout.html";
});
