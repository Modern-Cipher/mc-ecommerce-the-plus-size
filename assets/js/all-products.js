document.addEventListener('DOMContentLoaded', () => {
    const shopMoreModal = document.getElementById('shop-more-modal');
    const openShopMoreBtn = document.getElementById('open-shop-more-btn');
    const closeShopMoreBtn = document.getElementById('shop-more-close-btn');
    const searchBar = document.getElementById('search-bar');
    const allProductsGrid = document.getElementById('all-products-grid');

    if (!shopMoreModal) return;

    const allProductsData = [
        { id: "P001", name: "Rose Lace Bra", price: "1250.00", imgSrc: "assets/images/bra-model.png", colors: '{"Rose":"#D988B9", "White":"#FFFFFF", "Black":"#000000"}', sizes: '["S", "M", "L", "XL"]' },
        { id: "P002", name: "Comfort Fit Panty", price: "800.00", imgSrc: "assets/images/bra-model.png", colors: '{"Nude":"#E3BC9A", "Pink":"#FACBEA", "Gray":"#808080"}', sizes: '["M", "L", "XL", "2XL"]' },
        { id: "P003", name: "Silk Chemise", price: "2100.00", imgSrc: "", colors: '{"Ruby Red":"#9B111E", "Champagne":"#F7E7CE"}', sizes: '["S", "M", "L"]' },
        { id: "P004", name: "Seamless Body Suit", price: "2500.00", imgSrc: "assets/images/bra-model.png", colors: '{"Beige":"#F5F5DC", "Black":"#000000"}', sizes: '["M", "L", "XL"]' },
        { id: "P005", name: "High-Waist Brief", price: "950.00", imgSrc: "", colors: '{"Black":"#000000", "White":"#FFFFFF"}', sizes: '["M", "L", "XL", "2XL", "3XL"]' },
        { id: "P006", name: "Satin Robe", price: "2800.00", imgSrc: "assets/images/bra-model.png", colors: '{"Dusty Rose":"#D988B9", "Ivory":"#FFFFF0"}', sizes: '["One Size"]' },
        { id: "P007", name: "Push-up Bra", price: "1400.00", imgSrc: "", colors: '{"Red":"#FF0000", "Black":"#000000"}', sizes: '["S", "M", "L"]' },
        { id: "P008", name: "Lace Thong", price: "650.00", imgSrc: "assets/images/bra-model.png", colors: '{"Black":"#000000", "White":"#FFFFFF", "Red":"#FF0000"}', sizes: '["S", "M", "L", "XL"]' }
    ];

    const openShopMoreModal = () => {
        populateAllProducts();
        shopMoreModal.classList.add('is-visible');
        document.body.classList.add('menu-open');
    };

    const closeShopMoreModal = () => {
        shopMoreModal.classList.remove('is-visible');
        if (!document.getElementById('cart-sidebar')?.classList.contains('is-open')) {
            document.body.classList.remove('menu-open');
        }
    };

    const populateAllProducts = () => {
        allProductsGrid.innerHTML = '';
        allProductsData.forEach(product => {
            const productHTML = `<div class="product-card bg-white rounded-lg shadow-lg overflow-hidden group" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-img-src="${product.imgSrc}" data-colors='${product.colors}' data-sizes='${product.sizes}'><div class="image-container overflow-hidden"><img src="${product.imgSrc}" alt="${product.name}"></div><div class="p-6 text-center"><h3 class="text-xl font-semibold mb-2">${product.name}</h3><p class="text-primary font-bold mb-4">₱${parseFloat(product.price).toFixed(2)}</p><button class="open-modal-btn w-full bg-primary text-white py-2 rounded-full font-bold hover:bg-secondary transition-colors">Add to Cart</button></div></div>`;
            allProductsGrid.insertAdjacentHTML('beforeend', productHTML);
        });
    };
    
    openShopMoreBtn.addEventListener('click', openShopMoreModal);
    closeShopMoreBtn.addEventListener('click', closeShopMoreModal);

    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const productCards = allProductsGrid.querySelectorAll('.product-card');
        productCards.forEach(card => {
            const productName = card.dataset.name.toLowerCase();
            if (productName.includes(searchTerm)) {
                card.classList.remove('is-hidden');
            } else {
                card.classList.add('is-hidden');
            }
        });
    });
});