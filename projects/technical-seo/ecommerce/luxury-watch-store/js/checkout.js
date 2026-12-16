
const orderData = localStorage.getItem("aurexOrder");
const cartData = localStorage.getItem("aurexCart");
const checkoutMode = localStorage.getItem("aurexCheckoutMode");

const orderDetails = document.getElementById("orderDetails");
const orderTotal = document.getElementById("orderTotal");

let checkoutItems = [];

try {
    if (checkoutMode === "cart" && cartData) {
        checkoutItems = JSON.parse(cartData);
    } else if (orderData) {
        checkoutItems = [JSON.parse(orderData)];
    } else if (cartData) {
        checkoutItems = JSON.parse(cartData);
    }
} catch (error) {
    console.error("Unable to load checkout data:", error);
}

let grandTotal = 0;
let hasValidOrder = false;

orderDetails.replaceChildren();

if (
    Array.isArray(checkoutItems) &&
    checkoutItems.length > 0 &&
    checkoutItems.every(item =>
        item &&
        typeof item.name === "string" &&
        item.name.trim() !== "" &&
        Number.isFinite(Number(item.price)) &&
        Number(item.price) > 0 &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
    )
) {
    hasValidOrder = true;
     
    checkoutItems.forEach(function (item) {

        const subtotal = item.price * item.quantity;
        grandTotal += subtotal;

        const productCard = document.createElement("div");

        const productName = document.createElement("h3");
        productName.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            `Price: ₹${item.price.toLocaleString("en-IN")}`;

        const quantity = document.createElement("p");
        quantity.textContent = `Quantity: ${item.quantity}`;

        const itemSubtotal = document.createElement("p");
        itemSubtotal.textContent =
            `Subtotal: ₹${subtotal.toLocaleString("en-IN")}`;

        productCard.append(
            productName,
            price,
            quantity,
            itemSubtotal
        );

        orderDetails.appendChild(productCard);
    });

    orderTotal.textContent =
        `Total: ₹${grandTotal.toLocaleString("en-IN")}`;

} else {

    orderDetails.textContent = "No order found.";
    orderTotal.textContent = "Total: ₹0";
}

const submitButton = document.querySelector(
    '#customerForm button[type="submit"]'
);

if (!hasValidOrder) {
    submitButton.disabled = true;
}

let isSubmitting = false;
const customerForm = document.getElementById("customerForm");

customerForm.addEventListener("submit", function (event) {

  event.preventDefault();
  if (isSubmitting) {
    return;
}
if (!hasValidOrder) {
    alert("Your cart is empty. Please add a product first.");
    return;
}
  const customerName = document.getElementById("customerName").value.trim();
  const customerEmail = document.getElementById("customerEmail").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const customerCity = document.getElementById("customerCity").value.trim();
  const customerPincode = document.getElementById("customerPincode").value.trim();

  if (
    !customerName ||
    !customerEmail ||
    !customerPhone ||
    !customerAddress ||
    !customerCity ||
    !customerPincode
  ) {
    alert("Please complete all customer details.");
    return;
  }

  if (!/^[0-9]{10}$/.test(customerPhone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  if (!/^[0-9]{6}$/.test(customerPincode)) {
    alert("Please enter a valid 6-digit PIN code.");
    return;
  }


const customerDetails = {
  name: customerName,
  email: customerEmail,
  phone: customerPhone,
  address: customerAddress,
  city: customerCity,
  pincode: customerPincode
};
isSubmitting = true;

const submitButton = customerForm.querySelector(
    'button[type="submit"]'
);

submitButton.disabled = true;
submitButton.textContent = "Placing Order...";
// Save customer details
localStorage.setItem(
    "aurexCustomer",
    JSON.stringify(customerDetails)
);

// Save complete order
const completeOrder = {
    items: checkoutItems,
    total: grandTotal
};

localStorage.setItem(
    "aurexCompletedOrder",
    JSON.stringify(completeOrder)
);

// Generate demo order ID
const orderId = "AUR" + Date.now();

localStorage.setItem("aurexOrderId", orderId);


 // Clear only the data related to the completed checkout
if (checkoutMode === "cart") {
    localStorage.removeItem("aurexCart");
}

if (checkoutMode === "buy-now") {
    localStorage.removeItem("aurexOrder");
}

localStorage.removeItem("aurexCheckoutMode");


// Navigate to confirmation page
window.location.href = "order-success.html";
});  

