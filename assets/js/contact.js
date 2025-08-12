document.addEventListener('DOMContentLoaded', () => {
    // Select the elements we want to animate in the Contact section
    const animatedElements = document.querySelectorAll('.contact-animate-left, .contact-animate-right');

    if (animatedElements.length === 0) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
});