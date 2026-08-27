// ===== Hero Slider =====
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;
    slides[currentSlide].classList.add('active');
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
}

setInterval(() => {
    showSlide(currentSlide + 1);
}, 4000);

// ===== Best Seller horizontal scroll =====
document.querySelectorAll('.bestseller-row').forEach(row => {
    const track = row.querySelector('.bestseller-track');
    const leftBtn = row.querySelector('.scroll-left');
    const rightBtn = row.querySelector('.scroll-right');

    leftBtn.addEventListener('click', () => {
        track.scrollBy({ left: -320, behavior: 'smooth' });
    });

    rightBtn.addEventListener('click', () => {
        track.scrollBy({ left: 320, behavior: 'smooth' });
    });
});