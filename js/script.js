// Menú móvil
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  const expanded = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", !expanded);
  navLinks.classList.toggle("open");
});

// Cambio de imagen en inicio
function changeMain(src) {
  const mainImg = document.querySelector(".hero-image .main");
  const thumbs = document.querySelectorAll(".thumbs img");
  mainImg.src = src;
  thumbs.forEach((img) => img.classList.remove("active"));
  event.target.classList.add("active");
}

// Validación simple de formulario contacto
const form = document.getElementById("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    ["name", "email", "message"].forEach((id) => {
      const input = document.getElementById(id);
      const error = document.querySelector(`.error[data-for="${id}"]`);
      if (!input.value.trim()) {
        error.textContent = "Este campo es obligatorio";
        valid = false;
      } else {
        error.textContent = "";
        if (id === "email") {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(input.value.trim())) {
            error.textContent = "Correo inválido";
            valid = false;
          }
        }
      }
    });

    if (valid) {
      form.reset();
      document.getElementById("success").style.display = "block";
      setTimeout(() => (document.getElementById("success").style.display = "none"), 4000);
    }
  });
}
