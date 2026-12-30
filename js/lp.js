/* Movimiento de la página principal (antes lo hacía Lovable).
   La medición y los enlaces de pago siguen en js/script.js. */
document.addEventListener("DOMContentLoaded", () => {
  window.lpListo = true;

  // Aparición suave al bajar.
  const bloques = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -40px 0px" }
    );
    bloques.forEach((b) => io.observe(b));
  } else {
    bloques.forEach((b) => b.classList.add("visible"));
  }

  // El botón de arriba baja hasta la oferta.
  document.querySelectorAll("[data-baja]").forEach((boton) =>
    boton.addEventListener("click", () =>
      document.getElementById("oferta-lanzamiento").scrollIntoView({ behavior: "smooth" })
    )
  );

  // Preguntas frecuentes.
  document.querySelectorAll("button[aria-expanded]").forEach((boton) =>
    boton.addEventListener("click", () => {
      const abrir = boton.getAttribute("aria-expanded") !== "true";
      boton.setAttribute("aria-expanded", abrir);
      boton.nextElementSibling.style.gridTemplateRows = abrir ? "1fr" : "0fr";
      boton.lastElementChild.style.transform = abrir ? "rotate(45deg)" : "rotate(0deg)";
    })
  );

  // Tocar una página del libro la muestra grande.
  const paginas = document.querySelectorAll(".lp-pagina");
  if (paginas.length) {
    const visor = document.createElement("div");
    visor.className = "lp-visor";
    visor.hidden = true;
    visor.innerHTML = '<button type="button">Cerrar ✕</button><img alt="">';
    document.body.appendChild(visor);
    const imagen = visor.querySelector("img");
    paginas.forEach((pagina) =>
      pagina.addEventListener("click", () => {
        imagen.src = pagina.dataset.grande;
        imagen.alt = pagina.querySelector("img").alt;
        visor.scrollTop = 0;
        visor.hidden = false;
      })
    );
    visor.addEventListener("click", () => (visor.hidden = true));
    document.addEventListener("keydown", (e) => e.key === "Escape" && (visor.hidden = true));
  }
});
