const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after choosing a section
navLinks.addEventListener("click", () => setMenu(false));

// Open FlixIQ screenshots on top of the page instead of leaving it
const viewer = document.querySelector(".viewer");
const viewerImage = viewer.querySelector(".viewer-image");
const viewerCaption = viewer.querySelector(".viewer-caption");
const shots = [...document.querySelectorAll(".feature-main, .shots a")];
let currentShot = 0;

function showShot(index) {
    currentShot = (index + shots.length) % shots.length;
    const name = shots[currentShot].textContent.trim() || "Homepage";
    viewerImage.src = shots[currentShot].href;
    viewerImage.alt = `FlixIQ ${name}`;
    viewerCaption.textContent = `${name} (${currentShot + 1} of ${shots.length})`;
}

shots.forEach((shot, index) => {
    shot.addEventListener("click", (event) => {
        // Command-click and similar still open a new tab
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        showShot(index);
        viewer.showModal();
    });
});

viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.querySelector(".viewer-prev").addEventListener("click", () => showShot(currentShot - 1));
viewer.querySelector(".viewer-next").addEventListener("click", () => showShot(currentShot + 1));

viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showShot(currentShot - 1);
    if (event.key === "ArrowRight") showShot(currentShot + 1);
});

// Clicking the dark area around the image closes it
viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
});
