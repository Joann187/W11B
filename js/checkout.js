// Read the cart cookie
let cart = JSON.parse(Cookies.get("cart") || "[]");

// Select HTML elements
const cartItems = document.getElementById("cart-items");
const totalItems = document.getElementById("total-items");
const totalPrice = document.getElementById("total-price");
const clearButton = document.getElementById("clear-cart");

// Function to display the shopping cart
function displayCart() {

    // Clear previous HTML
    cartItems.innerHTML = "";

    // Initialize total price
    let total = 0;

    // Check if the cart is empty
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-message">
                Your cart is empty.
                Please go to the homepage to select products.
            </p>
        `;
    }

    // Create an object to group identical products
    const groupedItems = {};

    // Loop through all cart items
    cart.forEach(function(item) {

        // Increase quantity if the product already exists
        if (groupedItems[item.id]) {
            groupedItems[item.id].quantity++;
        } else {

            // Add a new product with quantity of one
            groupedItems[item.id] = {
                ...item,
                quantity: 1
            };
        }

        // Add the product price to the total
        total += item.price;
    });

    // Display each unique product
    Object.values(groupedItems).forEach(function(item) {

        cartItems.insertAdjacentHTML("beforeend", `
            <article class="cart-card">

                <img src="${item.image_url}"
                     alt="${item.name}">

                <div class="item-details">
                    <h3>${item.name}</h3>

                    <p>Price: $${item.price.toFixed(2)}</p>

                    <p>Quantity: ${item.quantity}</p>

                    <p>
                        Subtotal:
                        $${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button class="delete-btn"
                            onclick="deleteItem(${item.id})">
                        Delete One
                    </button>
                </div>

            </article>
        `);
    });

    // Update order summary
    totalItems.innerText = cart.length;
    totalPrice.innerText = total.toFixed(2);
}

// BONUS: Delete only one selected item
function deleteItem(id) {

    // Find the index of the first matching product
    const index = cart.findIndex(function(item) {
        return item.id === id;
    });

    // Remove only one object from the array
    if (index !== -1) {
        cart.splice(index, 1);
    }

    // Update the cookie
    Cookies.set("cart", JSON.stringify(cart), {
        expires: 7,
        path: "/"
    });

    // Refresh the displayed cart
    displayCart();
}

// BONUS: Clear the entire shopping cart
clearButton.addEventListener("click", function() {

    // Reset the array
    cart = [];

    // Remove the cart cookie
    Cookies.remove("cart", {
        path: "/"
    });

    // Refresh the displayed cart
    displayCart();
});

// Display the cart when the page loads
displayCart();