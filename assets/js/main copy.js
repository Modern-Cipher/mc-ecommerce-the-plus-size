
/*
  File: assets/js/main.js
  Description: Contains all the JavaScript for SPA functionality,
  including page navigation, product rendering, and mobile menu toggles.
*/
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Product Data
    const productsData = [
        { name: 'Classic Lace Bra', image: 'image_526939.png', price: 1299.00 },
        { name: 'Seamless Comfort Bra', image: 'https://placehold.co/400x400/f3e8ff/5b21b6?text=Seamless+Bra', price: 999.00 },
        { name: 'Everyday Cotton Bra', image: 'https://placehold.co/400x400/fee2e2/991b1b?text=Cotton+Bra', price: 799.00 },
        { name: 'Push-up Bra', image: 'https://placehold.co/400x400/e0e7ff/3730a3?text=Push-up+Bra', price: 1499.00 },
        { name: 'Wire-free Bralette', image: 'https://placehold.co/400x400/dbeafe/1e40af?text=Bralette', price: 899.00 },
        { name: 'Full Coverage Bra', image: 'https://placehold.co/400x400/d1fae5/065f46?text=Coverage+Bra', price: 1199.00 },
    ];

    // Helper function to get image URLs
    const getUploadedImageUrl = (fileName) => {
        if (fileName === 'image_526939.png') {
            // This is a placeholder for the actual uploaded image URL
            return 'https://googleusercontent.com/file_content/0';
        }
        if (fileName === 'image_526d21.png') {
            // This is a placeholder for the actual uploaded image URL
            return 'https://googleusercontent.com/file_content/1';
        }
        if (fileName === 'image_5c6909.png') {
            // This is a placeholder for the actual uploaded image URL
            return 'https://googleusercontent.com/file_content/2';
        }
        return fileName; // Use the provided URL if not an uploaded file
    };

    // Function to generate a product card HTML string
    const createProductCard = (product) => {
        return `
            <div class="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <div class="relative overflow-hidden">
                    <img
                        src="${getUploadedImageUrl(product.image)}"
                        alt="${product.name}"
                        class="w-full h-72 object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                        onerror="this.onerror=null;this.src='https://placehold.co/400x400/94a3b8/e2e8f0?text=${product.name.replace(/ /g, '+')}'"
                    />
                    <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button class="bg-rose-500 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-transform duration-300">
                            Add to Cart
                        </button>
                    </div>
                </div>
                <div class="p-6 text-center">
                    <h4 class="text-xl font-bold text-slate-800">${product.name}</h4>
                    <p class="text-slate-600 mt-2 font-semibold">₱${product.price.toFixed(2)}</p>
                </div>
            </div>
        `;
    };

    // Function to render product cards
    const renderProducts = () => {
        const featuredProductsContainer = document.getElementById('featured-products');
        const allProductsContainer = document.getElementById('all-products');

        if (featuredProductsContainer) {
            featuredProductsContainer.innerHTML = productsData.slice(0, 3).map(createProductCard).join('');
        }
        if (allProductsContainer) {
            allProductsContainer.innerHTML = productsData.map(createProductCard).join('');
        }

        // Set the background image for the hero section
        const heroSection = document.getElementById('hero-section');
        if (heroSection) {
            // Add a class for the new background image
            heroSection.classList.add('hero-background');
        }
    };

    // SPA Navigation
    window.navigateTo = (pageId) => {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Update active link classes
        const navButtons = document.querySelectorAll('.nav-link-btn, .mobile-nav-link-btn');
        navButtons.forEach(btn => {
            if (btn.dataset.page === pageId) {
                btn.classList.add('text-white', 'bg-rose-500', 'shadow-md');
                btn.classList.remove('text-slate-700', 'hover:text-white', 'hover:bg-rose-400', 'hover:bg-slate-100');
                if (btn.classList.contains('mobile-nav-link-btn')) {
                    btn.classList.add('bg-rose-100', 'text-rose-700');
                    btn.classList.remove('text-slate-700', 'hover:bg-slate-100');
                }
            } else {
                // Reset for desktop
                if (btn.classList.contains('nav-link-btn')) {
                    btn.classList.remove('text-white', 'bg-rose-500', 'shadow-md');
                    btn.classList.add('text-slate-700', 'hover:text-white', 'hover:bg-rose-400');
                }
                // Reset for mobile
                if (btn.classList.contains('mobile-nav-link-btn')) {
                    btn.classList.remove('bg-rose-100', 'text-rose-700');
                    btn.classList.add('text-slate-700', 'hover:bg-slate-100');
                }
            }
        });

        // Update the URL hash
        window.location.hash = `#${pageId}`;
    };

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuDropdown = document.getElementById('mobile-menu-dropdown');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuDropdown.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('span');
        if (mobileMenuDropdown.classList.contains('hidden')) {
            icon.setAttribute('data-lucide', 'menu');
        } else {
            icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons(); // Re-create icons after changing them
    });

    // Handle initial page load and hash changes
    const handleHashChange = () => {
        const hash = window.location.hash.slice(1);
        if (hash && document.getElementById(hash)) {
            navigateTo(hash);
        } else {
            navigateTo('home');
        }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on initial load

    // Set current year in the footer
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // Render all products on load
    renderProducts();
});
