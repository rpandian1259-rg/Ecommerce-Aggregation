// Show prices using Indian Rupees.
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

let products = [];

// Show a success message or an error on the page.
function showMessage(message, isError = false) {
  const notice = document.querySelector("#notice");
  notice.textContent = message;
  notice.classList.toggle("error", isError);
}

// Send data to the server and return the server's response.
async function api(url, data) {
  const options = data
    ? {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    : {};

  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok) throw new Error(result.message || "Request failed.");
  return result.data;
}

// Add a product or customer as an option in an order dropdown.
function addOption(select, value, label, price) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;

  if (price !== undefined) option.dataset.price = price;
  select.appendChild(option);
}

// Get saved products and customers so they can be chosen for an order.
async function loadChoices() {
  try {
    products = await api("/api/products");
    const customers = await api("/api/customer");
    const productSelect = document.querySelector("#order-product");
    const customerSelect = document.querySelector("#order-customer");

    productSelect.innerHTML = '<option value="">Choose a product</option>';
    customerSelect.innerHTML = '<option value="">Choose a customer</option>';

    products.forEach((product) => {
      addOption(
        productSelect,
        product._id,
        `${product.name} — ${currency.format(product.price)}`,
        product.price,
      );
    });

    customers.forEach((customer) => {
      addOption(customerSelect, customer._id, `${customer.name} (${customer.email})`);
    });

    document.querySelector("#connection-label").textContent = "Database connected";
  } catch (error) {
    document.querySelector("#connection-label").textContent = "Database connection issue";
    showMessage(error.message, true);
  }
}

// Save the form data in MongoDB, then clear the form.
async function saveForm(form, url, data, message) {
  try {
    await api(url, data);
    form.reset();
    await loadChoices();
    showMessage(message);
  } catch (error) {
    showMessage(error.message, true);
  }
}

// Collect product details and send them to the product API.
document.querySelector("#product-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);

  saveForm(form, "/api/products", {
    name: fields.get("name").trim(),
    category: fields.get("category").trim(),
    price: Number(fields.get("price")),
    stock: Number(fields.get("stock")),
  }, "Product saved to MongoDB.");
});

// Collect customer details and send them to the customer API.
document.querySelector("#customer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);

  saveForm(form, "/api/customer", {
    name: fields.get("name").trim(),
    email: fields.get("email").trim().toLowerCase(),
    city: fields.get("city").trim(),
  }, "Customer saved to MongoDB.");
});

// Collect order details and calculate the order total.
document.querySelector("#order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const productSelect = document.querySelector("#order-product");
  const quantity = Number(fields.get("quantity"));
  const price = Number(productSelect.selectedOptions[0].dataset.price);

  saveForm(form, "/api/order", {
    customerId: fields.get("customerId"),
    product: [{ productId: productSelect.value, quantity, price }],
    totalAmount: quantity * price,
    status: fields.get("status"),
  }, "Order saved to MongoDB.");
});

// Calculate the order price from its product and quantity.
function updateOrderTotal() {
  const productSelect = document.querySelector("#order-product");
  const quantity = Number(document.querySelector('#order-form [name="quantity"]').value);
  const price = Number(productSelect.selectedOptions[0]?.dataset.price);
  document.querySelector("#order-total").textContent = currency.format(price * quantity);
}

document.querySelector("#order-product").addEventListener("change", updateOrderTotal);
document.querySelector('#order-form [name="quantity"]').addEventListener("input", updateOrderTotal);

// Load saved products and customers when the page opens.
loadChoices();
