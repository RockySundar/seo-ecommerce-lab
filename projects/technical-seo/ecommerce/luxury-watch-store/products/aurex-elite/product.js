
const addToCartButton = document.querySelector(".add-to-cart-button");
const buyNowButton = document.querySelector(".buy-now-button");

// Add to Cart
addToCartButton.addEventListener("click", function () {
    const productName = addToCartButton.dataset.name;
    const productPrice = Number(addToCartButton.dataset.price);
    const availableStock = Number(addToCartButton.dataset.stock);

    let cart = JSON.parse(localStorage.getItem("aurexCart")) || [];

    const existingProduct = cart.find(
        item => item.name === productName
    );

    const currentQuantity = existingProduct
        ? existingProduct.quantity
        : 0;

    if (currentQuantity + 1 > availableStock) {
        alert("Sorry, only " + availableStock + " units are available.");
        return;
    }

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    localStorage.setItem("aurexCart", JSON.stringify(cart));
 localStorage.setItem("aurexCheckoutMode", "cart");
    alert(productName + " added to cart!");
   
});

// Buy Now
buyNowButton.addEventListener("click", function () {
    const productName = buyNowButton.dataset.name;
    const productPrice = Number(buyNowButton.dataset.price);

    const order = {
        name: productName,
        price: productPrice,
        quantity: 1
    };

    localStorage.setItem("aurexOrder", JSON.stringify(order));
localStorage.setItem("aurexCheckoutMode", "buy-now");
    window.location.href = "../../checkout.html";
});
