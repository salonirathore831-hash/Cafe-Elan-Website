// =================================
// MENU CATEGORY FILTER
// =================================

const categoryButtons = document.querySelectorAll(".menu-categories button");
const foodCards = document.querySelectorAll(".food-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.textContent.trim().toLowerCase();

        foodCards.forEach(card => {

            const itemCategory = card.querySelector(".food-info span")
                .textContent.trim().toLowerCase();

            if (
                category === "all" ||
                itemCategory === category ||
                (category === "pizza & pasta" &&
                (itemCategory === "pizza" || itemCategory === "pasta"))
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// =================================
// SHOPPING CART
// =================================

let cart = [];


// ADD TO CART

function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    renderCart();

}


// DISPLAY CART

function renderCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        cartItems.innerHTML = "";

        cart.forEach((item, index) => {

            total += item.price * item.quantity;
            count += item.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">

                    <h4>${item.name}</h4>

                    <p>₹${item.price} × ${item.quantity}</p>

                    <button onclick="changeQuantity(${index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                    <button onclick="removeItem(${index})">Remove</button>

                </div>
                <hr>
            `;

        });

    }

    cartCount.textContent = count;
    cartTotal.textContent = total;

}


// CHANGE QUANTITY

function changeQuantity(index, change) {

    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();

}


// REMOVE ITEM

function removeItem(index) {

    if (!cart[index]) return;

    cart.splice(index, 1);

    renderCart();

}


// OPEN AND CLOSE CART

function toggleCart() {

    const cartBox = document.getElementById("cart-box");

    if (cartBox.style.display === "block") {
        cartBox.style.display = "none";
    } else {
        cartBox.style.display = "block";
    }

}


// INITIAL CART DISPLAY

renderCart();


// =================================
// WHATSAPP CHECKOUT
// =================================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add some items first. 🛒");
        return;

    }

    const cafeWhatsAppNumber = "91XXXXXXXXXX";

    if (cafeWhatsAppNumber.includes("X")) {

        alert("WhatsApp checkout is currently in demo mode.");
        return;

    }

    let orderDetails = "Hello Café Élan! ❤️\n";
    orderDetails += "I want to place an order.\n\n";
    orderDetails += "MY ORDER:\n";

    let total = 0;

    cart.forEach(item => {

        let itemTotal = item.price * item.quantity;

        orderDetails +=
            item.name + " x " + item.quantity +
            " = ₹" + itemTotal + "\n";

        total += itemTotal;

    });

    orderDetails += "\nTotal Bill: ₹" + total;
    orderDetails += "\n\nThank you!";

    const whatsappURL =
        "https://wa.me/" + cafeWhatsAppNumber +
        "?text=" + encodeURIComponent(orderDetails);

    window.open(whatsappURL, "_blank");

}


// =================================
// TABLE RESERVATION
// =================================

function bookTable(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;
    const guests = document.getElementById("guests").value;

    if (!name || !phone || !date || !time || !guests) {

        alert("Please fill in all reservation details.");
        return;

    }

    const cafeWhatsAppNumber = "91XXXXXXXXXX";

    if (cafeWhatsAppNumber.includes("X")) {

        alert("Reservation is currently in demo mode.");
        return;

    }

    let message = "Hello Café Élan! ❤️\n\n";
    message += "I want to reserve a table.\n\n";
    message += "Name: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Date: " + date + "\n";
    message += "Time: " + time + "\n";
    message += "Guests: " + guests + "\n\n";
    message += "Please confirm my reservation. Thank you!";

    const whatsappURL =
        "https://wa.me/" + cafeWhatsAppNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    alert("Your reservation request is ready! ❤️");

    event.target.reset();

}
// =================================
// ADD TO CART BUTTON ON FOOD CARDS
// =================================

document.querySelectorAll(".food-card").forEach(card => {

    const nameElement = card.querySelector("h3");
    const priceElement = card.querySelector("p");

    if (!nameElement || !priceElement) return;

    const name = nameElement.textContent.trim();

    const price = Number(
        priceElement.textContent.replace(/[^\d.]/g, "")
    );

    if (!price || card.querySelector(".add-cart-btn")) return;

    const button = document.createElement("button");

    button.innerHTML = "Add to Cart 🛒";
    button.classList.add("add-cart-btn");

    button.onclick = function () {
        addToCart(name, price);
        alert(name + " added to cart! ❤️");
    };

    card.appendChild(button);

});