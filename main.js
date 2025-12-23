const slider = document.getElementById("slider");
const slides = slider.querySelectorAll("img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

// create state
let index = 0;

// create initial setup
function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}%)`;
}

// nextBtn 
nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateSlider();
});

// prevBtn
prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateSlider();
});