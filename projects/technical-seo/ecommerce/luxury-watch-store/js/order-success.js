
// Retrieve saved order information safely
function getSavedData(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    return null;
  }
}

const orderData = getSavedData("aurexOrder");
const customerData = getSavedData("aurexCustomer");
const orderId = localStorage.getItem("aurexOrderId");

const confirmationDetails = document.getElementById(
  "confirmationDetails"
);

// Helper function to create safe HTML elements
function addTextElement(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = String(text);
  parent.appendChild(element);
}

if (
  orderData &&
  customerData &&
  orderId &&
  Number.isFinite(Number(orderData.price)) &&
  Number.isFinite(Number(orderData.quantity))
) {
  const price = Number(orderData.price);
  const quantity = Number(orderData.quantity);
  const subtotal = price * quantity;

  // Order information
  addTextElement(
    confirmationDetails,
    "h3",
    `Order ID: ${orderId}`
  );

  addTextElement(confirmationDetails, "h3", "Product Information");

  addTextElement(
    confirmationDetails,
    "p",
    `Product: ${orderData.name}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Price: ₹${price.toLocaleString("en-IN")}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Quantity: ${quantity}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Total: ₹${subtotal.toLocaleString("en-IN")}`
  );

  // Customer information
  addTextElement(
    confirmationDetails,
    "h3",
    "Customer Information"
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Name: ${customerData.name}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Email: ${customerData.email}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Phone: ${customerData.phone}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `Address: ${customerData.address}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `City: ${customerData.city}`
  );

  addTextElement(
    confirmationDetails,
    "p",
    `PIN Code: ${customerData.pincode}`
  );

} else {
  confirmationDetails.textContent =
    "Order information not found or invalid. Please place an order first.";
}
