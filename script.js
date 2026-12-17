function sendMessage(event) {
  event.preventDefault();

  let message = document.getElementById("message").value;
  alert("Thank you for your message!🥰");
}

function openCheckout() {
  let checkout = document.getElementById("checkout-section");
  checkout.style.display = "block";
}
function placeOrder() {
  let name = document.getElementById("customer-name").value;
  if (name === "") {
    alert("Please enter your name.");
  } else {
    alert("Thank you, " + name + "! Your order has been placed");
  }
}

let handlekurv = [];

function leggTilIKurv(produktNavn, pris) {
  let product = [];

  product[0] = produktNavn;
  product[1] = pris;

  handlekurv.push(product);

  console.log(handlekurv);
}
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
