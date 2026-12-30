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
