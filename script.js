// script.js

// Contact Form Submit
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.querySelector("#contact form");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("✅ Your request has been sent successfully!");
            contactForm.reset();
        });
    }

    // Smooth Scroll for Navbar Links
    const navLinks = document.querySelectorAll(".tabs a");

    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    });

    // Highlight Active Section in Navbar while Scrolling
    const sections = document.querySelectorAll("section, div[id]");
    const options = {
        threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const id = entry.target.getAttribute("id");
            if (entry.isIntersecting) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href").substring(1) === id) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, options);

    sections.forEach((section) => {
        if (section.getAttribute("id")) {
            observer.observe(section);
        }
    });

    // Card Hover Animation via JS (extra DOM effect)
    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "scale(1.05)";
            card.style.transition = "transform 0.3s ease";
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "scale(1)";
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const tabs = document.querySelector(".tabs");

  menuBtn.addEventListener("click", () => {
    tabs.classList.toggle("active");
  });
});
