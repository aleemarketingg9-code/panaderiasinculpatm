/* ======================================================================
   Script compartido para las páginas de upsell y downsell.
   Cada página llama a initOfferPage() (ver upsell.html / downsell.html).

   El botón de compra en 1 clic es el de Checkouts (checkoutbuilder.app):
   los datos del cobro se configuran allá, en Configuraciones.
   ====================================================================== */

const CHECKOUT_API = "https://checkoutbuilder.app";
const CHECKOUT_ID = "chk_p94vdi3";

function loadMetaPixel(pixelId) {
  if (!pixelId) return;
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
}

function loadClarity(clarityId) {
  if (!clarityId) return;
  /* eslint-disable */
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", clarityId);
  /* eslint-enable */
}

/* El checkout llega con un permiso (?fy=...) para cobrar la tarjeta ya
   usada. Se guarda y se saca de la dirección antes de cargar el píxel y
   Clarity, para no entregárselo a terceros. */
function takePermission(oferta) {
  const params = new URLSearchParams(window.location.search);
  const key = "psc_fy_" + oferta;
  const permiso = params.get("fy");
  try {
    if (!permiso) return sessionStorage.getItem(key);
    sessionStorage.setItem(key, permiso);
  } catch (e) {
    return permiso;
  }
  params.delete("fy");
  const resto = params.toString();
  window.history.replaceState(null, "", window.location.pathname + (resto ? "?" + resto : ""));
  return permiso;
}

function setupOneClick(oferta) {
  const boton = document.getElementById("wc-1click");
  if (!boton) return;
  const precio = document.getElementById("wc-1click-precio");
  const estado = document.getElementById("wc-1click-estado");
  const seguir = document.getElementById("wc-1click-seguir");
  const rechazos = document.querySelectorAll("[data-wc-rechazar]");
  const repetidos = document.querySelectorAll("[data-wc-repetir]");
  const permiso = takePermission(oferta);
  const destino = (accion) =>
    CHECKOUT_API + "/api/upsell/" + accion + "?c=" + CHECKOUT_ID + "&o=" + oferta +
    (permiso ? "&fy=" + encodeURIComponent(permiso) : "");

  boton.href = destino("go");
  rechazos.forEach((a) => { a.href = destino("skip"); });

  const post = (ruta, cuerpo) =>
    fetch(CHECKOUT_API + ruta, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo),
    }).then((r) => r.json());

  const decir = (texto) => {
    if (!estado) return;
    estado.textContent = texto;
    estado.hidden = false;
  };

  const quitarBotones = () => {
    boton.hidden = true;
    repetidos.forEach((a) => { a.hidden = true; });
  };

  // Ya comprado: se quitan la oferta y el "no gracias" y queda cómo seguir.
  const terminar = (texto) => {
    quitarBotones();
    document.querySelectorAll(".offer-decline").forEach((p) => { p.hidden = true; });
    decir(texto);
    if (seguir) seguir.hidden = false;
  };

  repetidos.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      boton.scrollIntoView({ block: "center" });
      if (!boton.hidden) boton.click();
    });
  });

  function unClic() {
    let cobrando = false;
    boton.addEventListener("click", (e) => {
      e.preventDefault();
      if (cobrando) return; // nunca cobrar dos veces
      cobrando = true;
      const largo = boton.href;
      boton.setAttribute("aria-disabled", "true");
      boton.textContent = "Procesando tu pago…";
      decir("Tarda unos segundos. No cierres ni recargues esta página.");
      document.querySelectorAll(".offer-decline").forEach((p) => { p.hidden = true; });
      post("/api/upsell/charge", { grant: permiso, offer: oferta })
        .then((d) => {
          if (d.charged) {
            if (d.pending) {
              terminar("Tu pago se está procesando. Te avisamos por correo.");
              return;
            }
            terminar("¡Listo! Ya lo tienes. Te llevamos al siguiente paso…");
            if (seguir) setTimeout(() => window.location.assign(seguir.href), 1800);
            return;
          }
          // Sin tarjeta guardada (PSE, Nequi…) o rechazo: checkout normal.
          window.location.assign(d.url || largo);
        })
        .catch(() => window.location.assign(largo));
    });
  }

  // Si esta consulta falla, el botón sigue funcionando como enlace al checkout.
  post("/api/upsell/eligible", { grant: permiso, offer: oferta, checkoutId: CHECKOUT_ID })
    .then((d) => {
      if (d.available === false) { quitarBotones(); return; }
      if (d.charged) { terminar("Ya tienes esta oferta."); return; }
      if (precio && typeof d.priceUsd === "number") {
        precio.textContent = " — $" + d.priceUsd.toFixed(2);
      }
      if (d.eligible) unClic();
    })
    .catch(() => {});
}

function setupCtaTracking() {
  document.querySelectorAll(".js-cta").forEach((el) => {
    el.addEventListener("click", () => {
      if (window.fbq) window.fbq("track", "InitiateCheckout", { content_name: el.dataset.cta || "cta" });
    });
  });
}

function initOfferPage(config) {
  document.addEventListener("DOMContentLoaded", () => {
    setupOneClick(config.oferta);
    loadMetaPixel(config.metaPixelId);
    loadClarity(config.clarityId);
    setupCtaTracking();
  });
}
