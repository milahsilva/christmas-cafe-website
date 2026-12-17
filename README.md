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
- **Order:** A page for placing a demo order.
- **Collection:** Displays café merchandise and products.
- **Shopping Cart:** A JavaScript list where users can add product names and view the cart.

## Technologies Used

- **HTML5** – Creates the structure of the website.
- **CSS3** – Controls the design, layout, colours and responsive styling.
- **JavaScript** – Adds interactive functionality, such as the shopping cart.
- **Local Browser** – Used to test the website.

## Project Structure

```text
christmas-cafe/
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
└── images/
    └── Website images and product photos
```

## Shopping Cart Functionality

The shopping cart uses a JavaScript array called `handlekurv`.

When a user clicks the **Add to Cart** button, the product name is added to the array using `push()`.

The `console.log()` method is used to test and display the contents of the list in the browser console.

The `visHandlekurv()` function retrieves the products from the list and displays them on the cart page using `forEach()`.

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
5. Test the shopping cart by adding products from the Menu page.

## Project Purpose

This project is part of my IT studies and focuses on the following areas:

- **Development (Utvikling):** Creating and programming a website.
- **Operations (Drift):** Organising project files and testing the website.
- **User Support (Brukerstøtte):** Making the website easy to navigate and use.

---

**Project:** Christmas Café  
**Type:** School Project  
**Year:** 2026
