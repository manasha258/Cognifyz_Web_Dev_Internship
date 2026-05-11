const images = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200", // OMNI SENTINEL
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200", // NIDAN-LIVE
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200", // SDLC Agent
    "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200"  // Vision API
];

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "block";
    document.getElementById("modal-img").src = images[currentIndex];
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeSlide(direction) {
    currentIndex += direction;
    if (currentIndex >= images.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = images.length - 1;
    document.getElementById("modal-img").src = images[currentIndex];
}