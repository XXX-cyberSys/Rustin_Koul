// js/main.js — общий для всех страниц (активная навигация)
document.addEventListener('DOMContentLoaded', () => {
    // Подсветка текущей страницы (если href совпадает)
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if(href === currentPath) {
            link.classList.add('active');
        } else if(currentPath === 'index.html' && href === 'index.html') {
            link.classList.add('active');
        }
    });
});