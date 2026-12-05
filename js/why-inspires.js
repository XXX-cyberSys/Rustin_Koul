// js/why-inspires.js — легкий счетчик или просто подсветка блоков
document.querySelectorAll('.reason-block').forEach((block, index) => {
    block.addEventListener('click', () => {
        console.log(`Inspiration reason #${index+1} explored`);
        block.style.backgroundColor = '#1e262f';
        setTimeout(() => block.style.backgroundColor = '', 300);
    });
});