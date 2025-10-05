const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("bg-white", "text-black", "shadow-md");
        navbar.classList.remove("text-white");
    } else {
        navbar.classList.remove("bg-white", "text-black", "shadow-md");
        navbar.classList.add("text-white");
    }
});

document.querySelectorAll(".faq-btn").forEach(button => {
    button.addEventListener("click", () => {
        const content = button.nextElementSibling;
        const icon = button.querySelector("svg");

        content.classList.toggle("hidden");
        icon.classList.toggle("rotate-180");
    });
});