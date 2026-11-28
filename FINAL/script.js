
// =================================
// SWASTIK PANDAY - WEBSITE SCRIPT
// =================================

// 1. Mobile navigation

const socialCards = document.querySelectorAll(".social-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.2
});

socialCards.forEach((card, index) => {

    card.style.transitionDelay = `${index * 120}ms`;

    observer.observe(card);

});


const menu = document.getElementById("menu");
const nav = document.getElementById("navLinks");

menu.addEventListener("click", () => {

    const opened = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(opened));
    menu.textContent = opened ? "Close −" : "Menu +";

});

// Close menu after clicking a link

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menu.setAttribute("aria-expanded", "false");
        menu.textContent = "Menu +";

    });

});


// 2. Automatic copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();


// 3. Scroll reveal animation

const revealElements = document.querySelectorAll(
    ".hero, .section-head, .about-text, .skill, .project, .service, .contact-box"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 4. Scroll progress bar

const progress = document.createElement("div");

progress.id = "scroll-progress";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progress.style.width = percentage + "%";

}, { passive: true });


// 5. Active navigation link

const sections = document.querySelectorAll(
    "main section[id]"
);

const navLinks = document.querySelectorAll(
    ".nav-links a"
);

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});
if (entry.isIntersecting) {
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
}card.style.transitionDelay = `${index * 120}ms`;