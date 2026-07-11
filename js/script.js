// ==========================
// Back To Top
// ==========================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        backToTop.style.display = "flex";

    }else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// ==========================
// Scroll Animation
// ==========================

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

hiddenElements.forEach((el) => observer.observe(el));
// ==========================
// ACTIVE NAVBAR (Scroll Spy)
// ==========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
// ==========================
// PRELOADER
// ==========================

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {

        preloader.style.opacity = "0";

        setTimeout(() => {

            preloader.style.display = "none";

        },600);

    },1200);

});
// ==========================
// Mobile Menu
// ==========================

const mobileMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

});
// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

    });

});
/* ===========================
      GMS ASSISTANT
=========================== */

const assistantBtn = document.getElementById("assistantBtn");
const assistantBox = document.getElementById("assistantBox");
const assistantClose = document.getElementById("assistantClose");

assistantBtn.addEventListener("click", () => {
    assistantBox.style.display = "block";
});

assistantClose.addEventListener("click", () => {
    assistantBox.style.display = "none";
});

/* Browse Mobiles */
document.querySelector('[data-target="featured"]')
.addEventListener("click", () => {

    document.getElementById("featured")
    .scrollIntoView({
        behavior: "smooth"
    });

    assistantBox.style.display = "none";
});

/* Latest Offers */
document.querySelector('[data-target="deals"]')
.addEventListener("click", () => {

    document.getElementById("deals")
    .scrollIntoView({
        behavior: "smooth"
    });

    assistantBox.style.display = "none";
});

/* Contact */
document.querySelector('[data-target="contact"]')
.addEventListener("click", () => {

    document.getElementById("contact")
    .scrollIntoView({
        behavior: "smooth"
    });

    assistantBox.style.display = "none";
});

/* Google Maps */
document.getElementById("assistantDirections")
.addEventListener("click", () => {

    window.open(
        "https://maps.app.goo.gl/VwJmnVH8M4RSm7kC6",
        "_blank"
    );

    assistantBox.style.display = "none";
});