// Add to Cart
function addToCart(name, price, image) {
    fetch('add_to_cart.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price, image })
    })
    .then(response => response.json())
    .then(data => alert(data.message));
}

// Fetch Cart Items
function fetchCartItems() {
    fetch('get_cart_items.php')
    .then(response => response.json())
    .then(items => {
        const cartContainer = document.getElementById('cart-container');
        cartContainer.innerHTML = '';
        items.forEach(item => {
            cartContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <div class="price">₹${item.price}</div>
                </div>`;
        });
    });
}

// Checkout
function checkout() {
    fetch('checkout.php', { method: 'POST' })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            window.location.href = 'buy.html';
        }
    });
}
