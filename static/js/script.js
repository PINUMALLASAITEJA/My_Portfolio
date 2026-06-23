const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const sectionLinks = document.querySelectorAll(".nav-links a");

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

sectionLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    });
});

const sections = [...document.querySelectorAll("main section[id]")];

const setActiveLink = () => {
    const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 130 && rect.bottom >= 130;
    });

    sectionLinks.forEach((link) => {
        link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
    });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);
