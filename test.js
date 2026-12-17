/* =====================================
   1. SHOPPING CART
===================================== */

// Get the saved cart from the browser.
// If there is no saved cart, create an empty array.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save the cart in the browser.
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* =====================================
   2. ADD PRODUCTS TO CART
===================================== */

function addToCart(name, price) {
  // Check if the product is already in the cart.
  const product = cart.find((item) => item.name === name);

  if (product) {
    // Increase the quantity if the product already exists.
    product.quantity++;
  } else {
    // Add a new product to the cart.
    cart.push({
      name: name,
      price: price,
      quantity: 1,
    });
  }

  // Save the updated cart.
  saveCart();

  // Show a confirmation message.
  alert(name + " added to your cart!");

  // Update the cart display if it exists on the page.
  displayCart();
}

/* =====================================
   3. CHANGE PRODUCT QUANTITY
===================================== */

function changeQuantity(name, amount) {
  // Find the selected product.
  const product = cart.find((item) => item.name === name);

  if (product) {
    // Increase or decrease the quantity.
    product.quantity += amount;

    // Remove the product if quantity reaches zero.
    if (product.quantity <= 0) {
      removeFromCart(name);
      return;
    }

    saveCart();
    displayCart();
  }
}

/* =====================================
   4. REMOVE PRODUCTS FROM CART
===================================== */

function removeFromCart(name) {
  // Keep every product except the selected one.
  cart = cart.filter((item) => item.name !== name);

  saveCart();
  displayCart();
}

/* =====================================
   5. PRODUCT IMAGES
===================================== */

// Connect each product name to its image.
const productImages = {
  Cappuccino: "images/cappuccino.jpg",
  "Hot Chocolate": "images/hot-chocolate.jpg",
  "Gingerbread Latte": "images/gingerbread-latte.jpg",
  "Cinnamon Roll": "images/cinnamon-roll.jpg",
  "Christmas Cookies": "images/christmas-cookies.jpg",

  "Café Mug": "images/cafe-mug.png",
  "Travel Cup": "images/travel-cup.png",
  "Tote Bag": "images/tote-bag.png",
  "Café Apron": "images/cafe-apron.png",
  "Scented Candle": "images/scented-candle.png",
  Notebook: "images/notebook.png",
  "Gift Box": "images/gift-box.png",
  "House Blend Coffee": "images/house-blend.png",
  "Winter Tea": "images/winter-tea.png",
  "Christmas Ornament": "images/christmas-ornament.png",
};

/* =====================================
   6. DISPLAY CART
===================================== */

function displayCart() {
  // Find the cart elements on the current page.
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");

  // Stop if the current page does not have a cart.
  if (!cartItems || !totalPrice) {
    return;
  }

  // Clear the previous cart display.
  cartItems.innerHTML = "";

  // Start the total at zero.
  let total = 0;

  // Show a message if the cart is empty.
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  }

  // Go through every product in the cart.
  cart.forEach((item) => {
    // Calculate the total for this product.
    const itemTotal = item.price * item.quantity;

    // Add the product total to the final total.
    total += itemTotal;

    // Create a new product element.
    const product = document.createElement("div");

    product.classList.add("cart-product");

    // Get the product image.
    const image = productImages[item.name] || "images/logo-cafe.png";

    // Add the product information and buttons.
    product.innerHTML = `
            <div class="cart-product-info">
                <img src="${image}" alt="${item.name}">
                <p>${item.name}</p>
            </div>

            <span class="cart-price">${item.price} kr</span>

            <div class="quantity-control">
                <button onclick="changeQuantity('${item.name}', -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity('${item.name}', 1)">+</button>
            </div>

            <span class="cart-item-total">${itemTotal} kr</span>

            <button class="remove-button"
                onclick="removeFromCart('${item.name}')">
                ×
            </button>
        `;

    // Add the product to the cart page.
    cartItems.appendChild(product);
  });

  // Display the final price.
  totalPrice.textContent = total + " kr";
}

/* =====================================
   7. CONTACT FORM
===================================== */

// Find the contact form.
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    // Prevent the page from refreshing.
    event.preventDefault();

    // Show a confirmation message.
    alert(
      "Thank you for contacting Christmas Café! We will get back to you soon.",
    );

    // Clear the form fields.
    contactForm.reset();
  });
}

/* =====================================
   8. ORDER FORM
===================================== */

// Find the order form.
const orderForm = document.getElementById("order-form");

if (orderForm) {
  orderForm.addEventListener("submit", function (event) {
    // Prevent the page from refreshing.
    event.preventDefault();

    // Check if the cart has products.
    if (cart.length === 0) {
      alert("Your cart is empty. Please add some products first!");

      return;
    }

    // Get the customer's name.
    const customerName = document.getElementById("customer-name").value;

    // Show the order confirmation.
    alert(
      "Thank you, " +
        customerName +
        "! Your order has been received by Christmas Café.",
    );

    // Empty the cart after the order.
    cart = [];

    saveCart();
    displayCart();

    // Clear the form.
    orderForm.reset();
  });
}

/* =====================================
   9. LOAD CART WHEN PAGE OPENS
===================================== */

// Display the saved cart when a page loads.
displayCart();
