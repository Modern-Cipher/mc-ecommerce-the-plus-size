document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const body = document.body;

    const navElementsToChange = [
        document.getElementById('brand-logo'),
        ...document.querySelectorAll('.nav-link-item'),
        document.getElementById('cart-icon'),
        hamburgerBtn
    ];
    const logoPlus = document.getElementById('logo-plus');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled', 'bg-white/90', 'backdrop-blur-lg', 'shadow-md');
            navElementsToChange.forEach(el => {
                el.classList.remove('text-white');
                el.classList.add('text-secondary');
            });
            logoPlus.classList.remove('text-white');
            logoPlus.classList.add('text-primary');
        } else {
            if (!hamburgerBtn.classList.contains('is-open')) {
                header.classList.remove('scrolled', 'bg-white/90', 'backdrop-blur-lg', 'shadow-md');
                navElementsToChange.forEach(el => {
                    el.classList.remove('text-secondary');
                    el.classList.add('text-white');
                });
                logoPlus.classList.remove('text-primary');
                logoPlus.classList.add('text-white');
            }
        }
    });

    const toggleMenu = () => {
        const isOpen = hamburgerBtn.classList.toggle('is-open');
        mobileMenu.classList.toggle('is-open');
        body.classList.toggle('menu-open');

        if (isOpen && window.scrollY <= 50) {
            header.classList.add('scrolled', 'bg-white/90', 'backdrop-blur-lg', 'shadow-md');
            navElementsToChange.forEach(el => {
                el.classList.remove('text-white');
                el.classList.add('text-secondary');
            });
            logoPlus.classList.remove('text-white');
            logoPlus.classList.add('text-primary');
        } else if (!isOpen && window.scrollY <= 50) {
            header.classList.remove('scrolled', 'bg-white/90', 'backdrop-blur-lg', 'shadow-md');
            navElementsToChange.forEach(el => {
                el.classList.remove('text-secondary');
                el.classList.add('text-white');
            });
            logoPlus.classList.remove('text-primary');
            logoPlus.classList.add('text-white');
        }
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburgerBtn.classList.contains('is-open')) {
                toggleMenu();
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && hamburgerBtn.classList.contains('is-open')) {
            toggleMenu();
        }
    });
});