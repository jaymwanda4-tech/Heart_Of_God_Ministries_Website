document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.circle-card');

    const observer = new IntersectionObserver(entries => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "scale(1)";
                entry.target.style.transitionDelay = `${index * 0.2}s`;

                observer.unobserve(entry.target); // show only once
            }
        });
    }, {
        threshold: 0.3

    });

    cards.forEach(card => observer.observe(card));
});
