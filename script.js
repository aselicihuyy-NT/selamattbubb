let currentPage = 0;
const container = document.getElementById("container");
const totalPages = 3;

let startX = 0;
let endX = 0;

container.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

container.addEventListener("touchend", e => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
});

container.addEventListener("mousedown", e => {
    startX = e.clientX;
});

container.addEventListener("mouseup", e => {
    endX = e.clientX;
    handleSwipe();
});

function handleSwipe() {
    let diff = startX - endX;

    if (diff > 50) nextPage();
    else if (diff < -50) prevPage();
}

function updateSlide() {
    container.style.transform = `translateX(-${currentPage * 100}vw)`;
}

function nextPage() {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updateSlide();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        updateSlide();
    }
}