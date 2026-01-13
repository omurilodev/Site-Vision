const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");




hamburger.addEventListener("click", () => {
    // Alterna a classe 'active' no botão e no menu
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Fecha o menu quando clicar em um link (boa prática de UX)
document.querySelectorAll(".nav-menu li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));