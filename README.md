# Christmas Café 🎄

## About the Project

Christmas Café is a fictional Christmas-themed café website created as a school project.

The website presents a cozy café experience with a festive design, a menu of drinks and sweets, a product collection, contact information and a shopping cart.

The goal of this project is to practise web development using HTML, CSS and JavaScript.

## Features

- **Home:** Introduction to Christmas Café.
- **Menu:** Displays drinks, sweets and their prices.
- **About Us:** Information about the café.
- **Contact:** Contact information and a contact form.
- **Order:** A page that introduces the ordering process.
- **Collection:** Displays café merchandise and Christmas products.
- **Shopping Cart:** Allows users to add products, change quantities, remove products and view the total price.
- **Checkout:** A demonstration of the order confirmation process.

## Technologies Used

- **HTML5** – Creates the structure of the website.
- **CSS3** – Controls the design, layout, colours and styling.
- **JavaScript** – Adds interactive functionality, such as the shopping cart and checkout.
- **LocalStorage** – Saves shopping cart data in the browser.
- **Visual Studio Code** – Used to develop the website.
- **Live Server** – Used to run and test the website locally.

## Project Structure

```text
christmas-cafe-website/
│
├── index.html
├── menu.html
├── about.html
├── contact.html
├── order.html
├── collection.html
├── cart.html
├── script.js
│
├── css/
│   ├── style.css
│   ├── home.css
│   ├── menu.css
│   ├── about.css
│   ├── contact.css
│   ├── order.css
│   ├── collection.css
│   └── cart.css
│
├── images/
│   └── Website images and product photos
│
└── collection/
    └── Collection product images
```

## Shopping Cart Functionality

The shopping cart uses a JavaScript array called `handlekurv` to store product information.

When a user clicks the **Add to Cart** button, the `leggTilIKurv()` function adds the product to the array using `push()`.

The cart uses `localStorage` to save the products in the browser, so the cart information remains available when the page is refreshed.

The `visHandlekurv()` function displays the products using a `for` loop and calculates the total price.

Users can also:

- Change product quantities using the `endreAntall()` function.
- Remove products using the `fjernFraKurv()` function.
- See the updated total price.
- Continue to the checkout section.

The `productImages` object connects product names to their image paths.

## Checkout Functionality

The checkout section allows the customer to enter their name.

The `placeOrder()` function checks whether the name field is empty and displays a confirmation message when a name is entered.

This is a demonstration feature. The website does not process real payments or send orders to a server.

## Design

The website uses a Christmas-inspired colour palette:

- Burgundy: `#4A1017`
- Cream: `#F8F0E5`
- Gold: `#B89555`
- Forest Green: `#3B4934`
- Brown: `#654332`

The design aims to create a warm, elegant and festive café atmosphere.

## How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Open `index.html`.
3. Run the website using Live Server.
4. Navigate through the different pages using the navigation menu.
5. Test the shopping cart by adding products from the Menu and Collection pages.
6. Open the Shopping Cart to change quantities, remove products and test the checkout.

## Project Purpose

This project is part of my IT studies and focuses on the following areas:

- **Development (Utvikling):** Creating and programming a website using HTML, CSS and JavaScript.
- **Operations (Drift):** Organising project files and testing the website.
- **User Support (Brukerstøtte):** Making the website easy to navigate and use.

---

**Project:** Christmas Café  
**Type:** School Project  
**Year:** 2026
