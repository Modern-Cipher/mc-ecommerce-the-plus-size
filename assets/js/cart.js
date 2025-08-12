let shoppingCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartIcon = document.getElementById('cart-icon');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCountEl = document.getElementById('cart-count');
const cartSubtotalEl = document.getElementById('cart-subtotal-price');
const sharedDropdownPanel = document.getElementById('shared-dropdown-options');

function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
}

function openCart() {
    cartSidebar.classList.add('is-open');
    cartOverlay.classList.add('is-visible');
    document.body.classList.add('menu-open');
}

function closeCart() {
    cartSidebar.classList.remove('is-open');
    cartOverlay.classList.remove('is-visible');
    if (!document.querySelector('.product-modal-overlay.is-visible')) {
        document.body.classList.remove('menu-open');
    }
}

function addToCart(item) {
    const existingItemIndex = shoppingCart.findIndex(
        cartItem => cartItem.id === item.id && cartItem.color === item.color && cartItem.size === item.size
    );
    if (existingItemIndex > -1) {
        shoppingCart[existingItemIndex].quantity += item.quantity;
    } else {
        shoppingCart.push(item);
    }
    saveCart();
    renderCart();
}

function updateCartItem(index, property, value) {
    const item = shoppingCart[index];
    if (!item) return;
    if (property === 'quantity') {
        const newQuantity = parseInt(value, 10);
        if (newQuantity <= 0) {
            removeFromCart(index);
            return;
        }
        item.quantity = newQuantity;
    } else {
        item[property] = value;
    }
    saveCart();
    renderCart();
}

function removeFromCart(index) {
    shoppingCart.splice(index, 1);
    saveCart();
    renderCart();
}

function renderCart() {
    cartItemsContainer.innerHTML = ''; 
    let subtotal = 0;
    let totalItems = 0;
    if (shoppingCart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty-msg">Your cart is currently empty.</p>';
    } else {
        shoppingCart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            totalItems += item.quantity;
            let selectedColorHex = item.allColors ? (item.allColors[item.color] || '#ccc') : '#ccc';
            
            const cartItemHTML = `
                <div class="cart-item">
                    <img src="${item.imgSrc || 'assets/images/bra-model.png'}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-info">
                            <span class="cart-item-name">${item.name}</span>
                            <span class="cart-item-price">₱${item.price.toFixed(2)}</span>
                        </div>
                        <div class="cart-item-controls">
                            <div class="cart-item-selectors">
                                <div class="custom-select-wrapper" data-type="color" data-index="${index}">
                                    <div class="custom-select-trigger">
                                        <div class="trigger-content">
                                            <div class="cart-color-swatch" style="background-color: ${selectedColorHex};"></div>
                                            <span>${item.color}</span>
                                        </div>
                                        <div class="arrow"></div>
                                    </div>
                                </div>
                                <div class="custom-select-wrapper" data-type="size" data-index="${index}">
                                    <div class="custom-select-trigger">
                                        <div class="trigger-content">
                                            <span>${item.size}</span>
                                        </div>
                                        <div class="arrow"></div>
                                    </div>
                                </div>
                            </div>
                            <div class="cart-item-quantity">
                                <button data-index="${index}" data-action="decrement">-</button>
                                <input type="number" value="${item.quantity}" data-index="${index}">
                                <button data-index="${index}" data-action="increment">+</button>
                            </div>
                        </div>
                    </div>
                </div>`;
            cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });
    }
    cartSubtotalEl.textContent = `₱${subtotal.toFixed(2)}`;
    cartCountEl.textContent = totalItems;
}

function closeAllDropdowns() {
    sharedDropdownPanel.classList.remove('is-active');
    document.querySelectorAll('.custom-select-wrapper.is-active').forEach(w => w.classList.remove('is-active'));
}

cartItemsContainer.addEventListener('click', (e) => {
    e.stopPropagation();
    const triggerWrapper = e.target.closest('.custom-select-wrapper');
    const quantityBtn = e.target.closest('.cart-item-quantity button');

    if (triggerWrapper) {
        const { type, index } = triggerWrapper.dataset;
        const item = shoppingCart[parseInt(index)];
        const isActive = triggerWrapper.classList.contains('is-active');
        
        closeAllDropdowns();

        if (!isActive && item) {
            triggerWrapper.classList.add('is-active');
            let optionsHTML = '';
            if (type === 'color' && item.allColors) {
                optionsHTML = Object.entries(item.allColors)
                    .map(([colorName, colorHex]) => `<li class="custom-select-option ${colorName === item.color ? 'is-selected' : ''}" data-value="${colorName}" data-property="color" data-index="${index}"><div class="cart-color-swatch" style="background-color: ${colorHex};"></div><span>${colorName}</span></li>`)
                    .join('');
            } else if (type === 'size' && item.allSizes) {
                optionsHTML = item.allSizes
                    .map(size => `<li class="custom-select-option ${size === item.size ? 'is-selected' : ''}" data-value="${size}" data-property="size" data-index="${index}">${size}</li>`)
                    .join('');
            }
            
            sharedDropdownPanel.innerHTML = optionsHTML;
            const rect = triggerWrapper.getBoundingClientRect();
            sharedDropdownPanel.style.top = `${rect.bottom + 4}px`;
            sharedDropdownPanel.style.left = `${rect.left}px`;
            sharedDropdownPanel.style.width = `${rect.width}px`;
            
            // UPDATED: Use requestAnimationFrame for smooth transition
            requestAnimationFrame(() => {
                sharedDropdownPanel.classList.add('is-active');
            });
        }
    } else if (quantityBtn) {
        const { index, action } = quantityBtn.dataset;
        const item = shoppingCart[parseInt(index)];
        if (item) {
            const newQuantity = action === 'increment' ? item.quantity + 1 : item.quantity - 1;
            updateCartItem(parseInt(index), 'quantity', newQuantity);
        }
    }
});

sharedDropdownPanel.addEventListener('click', (e) => {
    const option = e.target.closest('.custom-select-option');
    if (option) {
        e.stopPropagation();
        const { index, property, value } = option.dataset;
        updateCartItem(parseInt(index), property, value);
        closeAllDropdowns();
    }
});

cartItemsContainer.addEventListener('change', (e) => {
    if (e.target.matches('.cart-item-quantity input')) {
        const index = e.target.dataset.index;
        const newQuantity = parseInt(e.target.value);
        if (!isNaN(newQuantity)) {
            updateCartItem(parseInt(index), 'quantity', newQuantity);
        }
    }
});

document.addEventListener('click', () => {
    closeAllDropdowns();
});

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    cartIcon.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
    cartCloseBtn.addEventListener('click', closeCart);
});