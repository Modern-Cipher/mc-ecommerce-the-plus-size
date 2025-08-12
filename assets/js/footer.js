document.addEventListener('DOMContentLoaded', () => {
    
    // --- JSON-STYLE OBJECT PARA SA MGA FOOTER LINKS ---
    const footerLinks = {
        facebook: 'https://www.facebook.com', // Palitan mo ng actual link
        messenger: 'https://m.me/your-username',        // Palitan mo ng actual link
        gmail: 'mailto:hello@theplussize.com',
        website: 'https://modern-cipher.github.io/services/'          // Palitan mo ng actual link
    };

    // Kinukuha lahat ng links sa footer na may data-link-id
    const socialLinks = document.querySelectorAll('.social-icons a[data-link-id]');

    socialLinks.forEach(link => {
        const linkId = link.dataset.linkId;
        const url = footerLinks[linkId];

        if (url) {
            link.setAttribute('href', url); // Set ang tamang URL

            // Mag-o-open lang sa new tab kung HINDI ito email link
            if (!url.startsWith('mailto:')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
        }
    });


    // --- BACK TO TOP BUTTON LOGIC ---
    const backToTopButton = document.getElementById('back-to-top-btn');
    if (!backToTopButton) {
        return;
    }

    // Show or hide the button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) { // Show button after scrolling 400px
            backToTopButton.classList.add('is-visible');
        } else {
            backToTopButton.classList.remove('is-visible');
        }
    });

    // Scroll to the top when the button is clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Smooth scrolling animation
        });
    });
});