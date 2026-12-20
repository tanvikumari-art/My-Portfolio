// Mobile menu interaction
const navLinks = document.querySelectorAll(".nav-links a");

// Smooth scrolling
navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Tanvi's Portfolio!");
});

// Button interaction
const exploreButton = document.querySelector(".hero .btn");

exploreButton.addEventListener("click", function() {
    alert("Welcome to my projects section!");
});