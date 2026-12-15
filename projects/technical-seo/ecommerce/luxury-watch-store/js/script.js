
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

let cartCount = 0;

addToCartButton.addEventListener("click", function () {

  const quantity = Number(quantityInput.value);

  if (quantity < 1 || !Number.isInteger(quantity)) {
    alert("Please enter a valid quantity.");
    quantityInput.value = 1;
    return;
  }

  cartCount = cartCount + quantity;

  cartButton.textContent = `Cart (${cartCount})`;

  alert("Product added to cart successfully!");

});


const buyNowButton = document.querySelector(".buy-now");

buyNowButton.addEventListener("click", function () {

  const productName = document.querySelector("h1").textContent;

  const productPrice = Number(
    document.querySelector(".product-price").textContent
      .replace(/[₹,]/g, "")
  );

  const quantity = Number(quantityInput.value);

  if (!Number.isInteger(quantity) || quantity < 1) {
    alert("Please enter a valid quantity.");
    quantityInput.value = 1;
    return;
  }

  const orderDetails = {
    name: productName,
    price: productPrice,
    quantity: quantity
  };

  localStorage.setItem(
    "aurexOrder",
    JSON.stringify(orderDetails)
  );

  window.location.href = "checkout.html";

});
