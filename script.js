const bgImageEL = document.querySelector('.bg-image');

window.addEventListener('scroll', () => {
    updateBackgroundImage();
});

function updateBackgroundImage() {
    bgImageEL.style.opacity = 1 - window.scrollY / 500;
    bgImageEL.style.backgroundSize = 110 - window.scrollY / 12 + '%';
}