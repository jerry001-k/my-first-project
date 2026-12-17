
// 1. mobi;e navigaiton menu

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar")

menuToggle.addEventListener("click", function(){
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "x" : "=";

});

// Close menu after clicking a navigation link 

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link){
    
    link.addEventListener("click", function() {

        navbar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "=";
    });
});


// 2. Dark and light mode

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "☀️"

});

// 3. Back to Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


const copyrightYear = document.getElementById("copyright-year");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}