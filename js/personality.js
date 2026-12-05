// js/personality.js — переключение цитат или просто консоль-приветствие
document.addEventListener('DOMContentLoaded', () => {
    console.log("Rust Cohle: 'I don't sleep, I just dream.'");
    // Добавим эффект пульсации для цитат при наведении
    const quotes = document.querySelectorAll('.quote-card');
    quotes.forEach(q => {
        q.addEventListener('mouseenter', () => {
            q.style.transform = 'scale(1.02)';
            q.style.transition = '0.2s';
        });
        q.addEventListener('mouseleave', () => {
            q.style.transform = 'scale(1)';
        });
    });
});