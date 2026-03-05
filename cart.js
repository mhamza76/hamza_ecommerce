// Cart Functionality for MH Digital Store

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});

function addToCart(productId, productName, price, image) {
    let cart = JSON.parse(localStorage.getItem('mh_cart')) || [];

    // Check if item exists
    const existingIndex = cart.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            image: image,
            quantity: 1
        });
    }

    localStorage.setItem('mh_cart', JSON.stringify(cart));
    updateCartBadge();

    // Show toast notification
    showToast(`${productName} added to cart!`);
}

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem('mh_cart')) || [];
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.innerText = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function showToast(message) {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'cart-toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(16, 185, 129, 0.9);
            color: white;
            padding: 12px 24px;
            border-radius: 30px;
            font-family: 'Outfit', sans-serif;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            backdrop-filter: blur(10px);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        `;
        document.body.appendChild(toast);
    }

    toast.innerText = message;
    toast.style.opacity = '1';
    toast.style.bottom = '40px';

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.bottom = '30px';
    }, 3000);
}
