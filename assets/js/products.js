document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('product-modal');
    if (!modal) return;

    let lastClickedCard = null;

    const closeModalButton = document.getElementById('modal-close-btn');
    const modalForm = document.getElementById('modal-form');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalProductImg = document.getElementById('modal-product-img');
    const modalColorOptions = document.getElementById('modal-color-options');
    const modalSizeOptions = document.getElementById('modal-size-options');
    const modalQuantityInput = document.getElementById('modal-quantity');
    const quantityButtons = document.querySelectorAll('.quantity-btn');

    function setupImagePlaceholders() {
        const allImages = document.querySelectorAll('.product-card img');
        allImages.forEach(img => {
            if (!img.getAttribute('src') || (img.complete && img.naturalWidth === 0)) {
                handleImageError(img);
            }
            img.onerror = () => handleImageError(img);
        });
    }

    function handleImageError(img) {
        const container = img.closest('.image-container');
        const card = img.closest('.product-card');
        if (!container || card.classList.contains('no-image')) return;
        
        card.classList.add('no-image');
        const placeholderSVG = `<svg class="placeholder-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34m-7.72-2.06a4 4 0 1 1-5.56-5.56"></path></svg>`;
        container.innerHTML = placeholderSVG;
    }
    
    setupImagePlaceholders();

    const triggerFlyAnimation = (startElement) => {
        const cartIconEl = document.getElementById('cart-icon');
        if (!startElement || !cartIconEl) return;
        const flyingImg = document.createElement('img');
        flyingImg.src = startElement.src;
        flyingImg.className = 'flying-cart-img';
        const startRect = startElement.getBoundingClientRect();
        flyingImg.style.left = `${startRect.left}px`;
        flyingImg.style.top = `${startRect.top}px`;
        flyingImg.style.width = `${startRect.width}px`;
        flyingImg.style.height = `${startRect.height}px`;
        document.body.appendChild(flyingImg);
        const endRect = cartIconEl.getBoundingClientRect();
        requestAnimationFrame(() => {
            flyingImg.style.left = `${endRect.left + (endRect.width / 2)}px`;
            flyingImg.style.top = `${endRect.top + (endRect.height / 2)}px`;
            flyingImg.style.width = '20px';
            flyingImg.style.height = '20px';
            flyingImg.style.opacity = '0';
        });
        setTimeout(() => { flyingImg.remove(); }, 1000);
    };

    const openModal = (productCard) => {
        lastClickedCard = productCard;
        const shopMoreModal = document.getElementById('shop-more-modal');
        if (shopMoreModal && shopMoreModal.classList.contains('is-visible')) {
            modal.style.zIndex = '1200';
            shopMoreModal.querySelector('.shop-more-modal-container').classList.add('is-obscured');
        }
        const name = productCard.dataset.name;
        const price = parseFloat(productCard.dataset.price).toFixed(2);
        const imgSrc = productCard.dataset.imgSrc;
        const colors = JSON.parse(productCard.dataset.colors);
        const sizes = JSON.parse(productCard.dataset.sizes);
        const id = productCard.dataset.id;
        modalProductName.textContent = name;
        modalProductPrice.textContent = `₱${price}`;
        modalProductImg.src = imgSrc;
        modalProductImg.alt = name;
        modalForm.dataset.productId = id;
        modalForm.dataset.productName = name;
        modalForm.dataset.productPrice = price;
        modalForm.dataset.productImgSrc = imgSrc;
        modalForm.dataset.allColors = productCard.dataset.colors; // Store all options
        modalForm.dataset.allSizes = productCard.dataset.sizes;   // Store all options
        modalColorOptions.innerHTML = '';
        Object.entries(colors).forEach(([colorName, colorHex], index) => {
            const isChecked = index === 0 ? 'checked' : '';
            const isSelected = index === 0 ? 'selected' : '';
            const checkmarkColor = (colorName.toLowerCase() === 'black') ? '#FFFFFF' : '#000000';
            const colorSwatchHTML = `<div class="color-swatch ${isSelected}" style="background-color: ${colorHex};" onclick="selectColor(this)"><input type="radio" name="color" value="${colorName}" id="color-${colorName}" ${isChecked}><span class="checkmark" style="color: ${checkmarkColor};">✓</span></div>`;
            modalColorOptions.insertAdjacentHTML('beforeend', colorSwatchHTML);
        });
        modalSizeOptions.innerHTML = '';
        sizes.forEach((size, index) => {
            const isChecked = index === 0 ? 'checked' : '';
            const sizeOptionHTML = `<div class="size-option"><input type="radio" name="size" value="${size}" id="size-${size}" ${isChecked}><label for="size-${size}">${size}</label></div>`;
            modalSizeOptions.insertAdjacentHTML('beforeend', sizeOptionHTML);
        });
        modalQuantityInput.value = 1;
        modal.classList.add('is-visible');
        document.body.classList.add('menu-open');
    };

    const closeModal = () => {
        modal.classList.remove('is-visible');
        const shopMoreModal = document.getElementById('shop-more-modal');
        if (shopMoreModal) {
            shopMoreModal.querySelector('.shop-more-modal-container').classList.remove('is-obscured');
        }
        modal.style.zIndex = '';
        if (!shopMoreModal?.classList.contains('is-visible') && !document.getElementById('cart-sidebar')?.classList.contains('is-open')) {
            document.body.classList.remove('menu-open');
        }
    };
    
    document.body.addEventListener('click', function(event) {
        const button = event.target.closest('.open-modal-btn');
        if (button) {
            event.preventDefault();
            const productCard = button.closest('.product-card');
            openModal(productCard);
        }
    });

    closeModalButton.addEventListener('click', closeModal);

    quantityButtons.forEach(button => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;
            let currentValue = parseInt(modalQuantityInput.value);
            if (action === 'increment') modalQuantityInput.value = currentValue + 1;
            else if (action === 'decrement' && currentValue > 1) modalQuantityInput.value = currentValue - 1;
        });
    });

    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const item = {
            id: modalForm.dataset.productId,
            name: modalForm.dataset.productName,
            price: parseFloat(modalForm.dataset.productPrice),
            imgSrc: modalForm.dataset.productImgSrc,
            color: modalForm.querySelector('input[name="color"]:checked').value,
            size: modalForm.querySelector('input[name="size"]:checked').value,
            quantity: parseInt(modalQuantityInput.value),
            allColors: JSON.parse(modalForm.dataset.allColors), // Pass all options to cart
            allSizes: JSON.parse(modalForm.dataset.allSizes)     // Pass all options to cart
        };
        addToCart(item);
        
        const submitButton = modalForm.querySelector('button[type="submit"]');
        submitButton.textContent = 'Added!';
        submitButton.style.backgroundColor = '#B95385';
        const imageToAnimate = lastClickedCard.querySelector('.image-container img');
        closeModal();
        if (imageToAnimate && imageToAnimate.offsetParent !== null) {
            triggerFlyAnimation(imageToAnimate);
        }
        setTimeout(() => {
            submitButton.textContent = 'Confirm & Add to Cart';
            submitButton.style.backgroundColor = '';
        }, 800);
    });

    const observer = new MutationObserver(() => { setupImagePlaceholders(); });
    const allProductsGrid = document.getElementById('all-products-grid');
    if (allProductsGrid) { observer.observe(allProductsGrid, { childList: true }); }
});

function selectColor(selectedSwatch) {
    document.querySelectorAll('.color-swatch').forEach(swatch => swatch.classList.remove('selected'));
    selectedSwatch.classList.add('selected');
    selectedSwatch.querySelector('input[type="radio"]').checked = true;
}