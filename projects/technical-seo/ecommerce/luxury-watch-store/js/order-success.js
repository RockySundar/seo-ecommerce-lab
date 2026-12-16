
// Retrieve saved order information safely
function getSavedData(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        return null;
    }
}

const completedOrder = getSavedData("aurexCompletedOrder");
const customerData = getSavedData("aurexCustomer");
const orderId = localStorage.getItem("aurexOrderId");

const confirmationDetails = document.getElementById("confirmationDetails");

// Helper function to create safe HTML elements
function addTextElement(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = String(text);
    parent.appendChild(element);
}

if (
    completedOrder &&
    Array.isArray(completedOrder.items) &&
    completedOrder.items.length > 0 &&
    customerData &&
    orderId &&
    completedOrder.items.every(item =>
        item &&
        typeof item.name === "string" &&
        Number.isFinite(Number(item.price)) &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
    )
) {
    confirmationDetails.replaceChildren();

    addTextElement(confirmationDetails, "h3", `Order ID: ${orderId}`);
    addTextElement(confirmationDetails, "h3", "Order Information");

    completedOrder.items.forEach(function(item) {
        const price = Number(item.price);
        const quantity = Number(item.quantity);
        const subtotal = price * quantity;

        addTextElement(confirmationDetails, "h4", item.name);
        addTextElement(
            confirmationDetails,
            "p",
            `Price: ₹${price.toLocaleString("en-IN")}`
        );
        addTextElement(confirmationDetails, "p", `Quantity: ${quantity}`);
        addTextElement(
            confirmationDetails,
            "p",
            `Subtotal: ₹${subtotal.toLocaleString("en-IN")}`
        );
    });

    addTextElement(
        confirmationDetails,
        "h3",
        `Grand Total: ₹${Number(completedOrder.total).toLocaleString("en-IN")}`
    );

    addTextElement(confirmationDetails, "h3", "Customer Information");
    addTextElement(confirmationDetails, "p", `Name: ${customerData.name}`);
    addTextElement(confirmationDetails, "p", `Email: ${customerData.email}`);
    addTextElement(confirmationDetails, "p", `Phone: ${customerData.phone}`);
    addTextElement(confirmationDetails, "p", `Address: ${customerData.address}`);
    addTextElement(confirmationDetails, "p", `City: ${customerData.city}`);
    addTextElement(confirmationDetails, "p", `PIN Code: ${customerData.pincode}`);

} else {
    confirmationDetails.textContent =
        "Order information not found or invalid. Please place an order first.";
}
