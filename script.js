const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { 
    threshold: 0.15 // Inicia animação quando 15% do elemento que vai vir depois tiver na tela
});

document.addEventListener("DOMContentLoaded", () => {
    const animatableSections = document.querySelectorAll('.fade-in');
    
    animatableSections.forEach(section => {
        observer.observe(section);
    });
});
