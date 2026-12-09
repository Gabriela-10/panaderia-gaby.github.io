// 1. Cambiar el estilo del header al hacer scroll
function headerAlHacerScroll() {
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("header--scroll", window.scrollY > 50);
  });
}

// 2. Scroll suave al hacer clic en los enlaces del menú
function scrollSuave() {
  const enlaces = document.querySelectorAll('.header__nav a[href^="#"]');
  enlaces.forEach((enlace) => {
    enlace.addEventListener("click", (e) => {
      const destino = document.querySelector(enlace.getAttribute("href"));
      if (destino) {
        e.preventDefault();
        destino.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// 3. Animar los productos cuando aparecen en pantalla
function animarProductos() {
  const productos = document.querySelectorAll(".producto");
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("producto--visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  productos.forEach((p) => observador.observe(p));
}

// 4. Botón "volver arriba"
function botonVolverArriba() {
  const boton = document.createElement("button");
  boton.id = "volver-arriba";
  boton.textContent = "↑";
  boton.setAttribute("aria-label", "Volver arriba");
  document.body.appendChild(boton);

  window.addEventListener("scroll", () => {
    boton.classList.toggle("visible", window.scrollY > 400);
  });

  boton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 5. Abrir WhatsApp al hacer clic en los números de contacto
function enlacesWhatsapp() {
  const numeros = document.querySelectorAll(".contactos1 h5");
  numeros.forEach((numero) => {
    const limpio = numero.textContent.replace(/\s/g, ""); // "3174682477"
    numero.style.cursor = "pointer";
    numero.title = "Clic para abrir WhatsApp";
    numero.addEventListener("click", () => {
      const mensaje = encodeURIComponent("Hola, quiero hacer un pedido al por mayor.");
      window.open(`https://wa.me/57${limpio}?text=${mensaje}`, "_blank");
    });
  });
}

// Iniciar todo cuando cargue la página
document.addEventListener("DOMContentLoaded", () => {
  headerAlHacerScroll();
  scrollSuave();
  animarProductos();
  botonVolverArriba();
  enlacesWhatsapp();
});