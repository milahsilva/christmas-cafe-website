function sendMessage(event) {
  // AI-assisted code starts here
  event.preventDefault();
  // AI-assisted code ends here

  let message = document.getElementById("message").value;
  alert("Thank you for your message!🥰");
}

function openCheckout() {
  let checkout = document.getElementById("checkout-section");
  checkout.style.display = "block";
}
function placeOrder() {
  // AI-assisted code starts here
  let name = document.getElementById("customer-name").value;

  if (name === "") {
    // AI-assisted code ends here
    alert("Please enter your name.");
  } else {
    alert("Thank you, " + name + "! Your order has been placed");
  }
}
// AI-assisted code starts here
let handlekurv = JSON.parse(localStorage.getItem("handlekurv")) || [];
// AI-assisted code ends here
function leggTilIKurv(produktNavn, pris) {
  // AI-assisted code starts here
  let found = false;

  for (let i = 0; i < handlekurv.length; i++) {
    if (handlekurv[i][0] === produktNavn) {
      found = true;
    }
  }

  if (found === false) {
    let product = [produktNavn, pris, 1];
    handlekurv.push(product);
  }

  localStorage.setItem("handlekurv", JSON.stringify(handlekurv));
}
// AI-assisted code ends here

let productImages = {
  // Menu products
  Cappuccino: "images/cappuccino.jpg",
  "Hot Chocolate": "images/hot-chocolate.jpg",
  "Gingerbread Latte": "images/gingerbread-latte.jpg",
  "Cinnamon Roll": "images/cinnamon-roll.jpg",
  "Christmas Cookies": "images/christmas-cookies.jpg",

  // Collection products
  "Café Mug": "collection/cafe-mug.png",
  "Travel Cup": "collection/travel-cup.png",
  "Tote Bag": "collection/tote-bag.png",
  "Café Apron": "collection/cafe-apron.png",
  "Scented Candle": "collection/scented-candle.png",
  Notebook: "collection/notebook.png",
  "Gift Box": "collection/gift-box.png",
  "House Blend Coffee": "collection/house-blend.png",
  "Winter Tea": "collection/winter-tea.png",
  "Christmas Ornament": "collection/christmas-ornament.png",
};
// AI-assisted code starts here
function fjernFraKurv(index) {
  handlekurv.splice(index, 1);

  localStorage.setItem("handlekurv", JSON.stringify(handlekurv));
  // AI-assisted code ends here
  visHandlekurv();
}
// AI-assisted code starts here
function endreAntall(index, quantity) {
  quantity = Number(quantity);

  if (quantity < 1 || quantity % 1 !== 0) {
    return;
  }

  handlekurv[index][2] = quantity;

  localStorage.setItem("handlekurv", JSON.stringify(handlekurv));
  // AI-assisted code ends here
  visHandlekurv();
}

function visHandlekurv() {
  let cartItems = document.getElementById("cart-items");
  let totalPrice = document.getElementById("total-price");
  // AI-assisted code starts here
  if (!cartItems || !totalPrice) {
    return;
  }

  cartItems.innerHTML = "";

  let total = 0;

  for (let i = 0; i < handlekurv.length; i++) {
    let name = handlekurv[i][0];
    let price = handlekurv[i][1];
    let quantity = handlekurv[i][2];

    let itemTotal = price * quantity;

    total = total + itemTotal;

    cartItems.innerHTML += `
            <div class="cart-product">

                <div class="cart-product-info">
                    <img src="${productImages[name]}" alt="${name}">
                    <p>${name}</p>
                </div>

                <span>${price} kr</span>

                <input type="number" min="1" step="1"
                value="${quantity}"
                onchange="endreAntall(${i}, this.value)">

                <span>${itemTotal} kr</span>

                <button class="remove-button"
                onclick="fjernFraKurv(${i})">🗑️</button>

            </div>
        `;
  }

  if (handlekurv.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  }

  totalPrice.textContent = total + " kr";
}

if (document.getElementById("cart-items")) {
  visHandlekurv();
}
// AI-assisted code ends here
