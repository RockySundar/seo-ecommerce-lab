
const orderData = localStorage.getItem("aurexOrder");

const orderDetails = document.getElementById("orderDetails");
const orderTotal = document.getElementById("orderTotal");

if (orderData) {

  const order = JSON.parse(orderData);

  const subtotal = order.price * order.quantity;

  orderDetails.innerHTML = `
    <h3>${order.name}</h3>
    <p>Price: ₹${order.price.toLocaleString("en-IN")}</p>
    <p>Quantity: ${order.quantity}</p>
    <p>Subtotal: ₹${subtotal.toLocaleString("en-IN")}</p>
  `;

  orderTotal.textContent =
    `Total: ₹${subtotal.toLocaleString("en-IN")}`;

} else {

  orderDetails.textContent = "No order found.";

}

const customerForm = document.getElementById("customerForm");

customerForm.addEventListener("submit", function (event) {

  event.preventDefault();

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

// Save customer details
localStorage.setItem(
  "aurexCustomer",
  JSON.stringify(customerDetails)
);

// Generate demo order ID
const orderId = "AUR" + Date.now();

localStorage.setItem("aurexOrderId", orderId);

// Navigate to confirmation page
window.location.href = "order-success.html";


});
