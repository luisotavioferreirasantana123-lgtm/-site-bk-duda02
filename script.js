
const slides = document.querySelectorAll(".slide");
const currentSlide = document.getElementById("current-slide");

let activeSlide = 0;
let carouselTimer;

function showSlide(index) {

    slides[activeSlide].classList.remove("active");

    activeSlide = (index + slides.length) % slides.length;

    slides[activeSlide].classList.add("active");

    currentSlide.textContent = String(activeSlide + 1).padStart(2, "0");
}

function startCarousel() {

    clearInterval(carouselTimer);

    if (slides.length > 1) {

        carouselTimer = setInterval(() => {
            showSlide(activeSlide + 1);
        }, 4500);

    }
}

if (slides.length > 0) {

    startCarousel();

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            clearInterval(carouselTimer);
        } else {
            startCarousel();
        }

    });

}
