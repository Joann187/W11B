// Create an array of product objects
const products = [
    {
        id: 1,
        name: "Chocolate Cake",
        price: 8.99,
        image_url: "images/chocolate cake.jpg"
    },
    {
        id: 2,
        name: "Strawberry Donut",
        price: 3.49,
        image_url: "images/Strawberry donut.jpg"
    },
    {
        id: 3,
        name: "Butter Croissant",
        price: 4.99,
        image_url: "images/Butter croissant.jpg"
    },
    {
        id: 4,
        name: "Vanilla Cupcake",
        price: 3.99,
        image_url: "images/Vanilla cupcake.jpg"
    },
    {
        id: 5,
        name: "Chocolate Cookie",
        price: 2.99,
        image_url: "images/Chocolate cookie.jpg"
    },
    {
        id: 6,
        name: "Blueberry Muffin",
        price: 4.49,
        image_url: "images/Blueberry muffin.jpg"
    }
];

// Read the existing cart cookie
// If there is no cookie, create an empty array
let cart = JSON.parse(Cookies.get("cart") || "[]");

// Select HTML elements
const productContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
const message = document.getElementById("message");

// Display the existing number of cart items
cartCount.innerText = cart.length;

// Loop through all products
products.forEach(function(product) {

    // Display each product on the homepage
    productContainer.insertAdjacentHTML("beforeend", `
        <article class="product-card">
            <img src="${product.image_url}"
                 alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="price">
                $${product.price.toFixed(2)}
            </p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </article>
    `);
});

// Function to add a product to the cart
function addToCart(id) {

    // Read the existing cookie again
    cart = JSON.parse(Cookies.get("cart") || "[]");

    // Find the selected product
    const selectedProduct = products.find(function(product) {
        return product.id === id;
    });

    // Add the selected object to the array
    cart.push(selectedProduct);

    // Convert the array into JSON and save the cookie
    Cookies.set("cart", JSON.stringify(cart), {
        expires: 7,
        path: "/"
    });

    // Update the cart counter
    cartCount.innerText = cart.length;

    // Display a confirmation message
    message.innerText =
        selectedProduct.name + " added to your cart!";
}
cart = JSON.parse(Cookies.get("cart") || "[]");