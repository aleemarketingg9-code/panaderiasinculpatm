/* ======================================================================
   CONFIGURACIÓN — todo lo que cambia seguido vive aquí, en un solo lugar.
   Ver LEEME.md para instrucciones de cada campo.
   ====================================================================== */
const CONFIG = {
  // Medición. Este píxel lo usan la página principal y el aviso de compra del
  // Pack (js/gracias.js). upsell, downsell, pack y pack-downsell siguen con
  // 4039427159523335.
  CLARITY_ID: "100fibppffc",
  META_PIXEL_ID: "1206398472243811",

  // Checkout de Whop (checkout builder). Los complementos se eligen allá.
  CHECKOUT_URL: "https://checkoutbuilder.app/c/chk_p94vdi3",

  // Precio. Si no hay precio regular confirmado todavía, deja REGULAR_PRICE
  // en null: se muestra solo "$15 USD" sin tachado ni cuenta regresiva.
  PRICE: "$15 USD",
  REGULAR_PRICE: null, // ej: "$47 USD"
  OFFER_END_ISO: null, // ej: "2026-12-15T23:59:59-05:00" (fecha real, no se reinicia)

  // Contacto y legales — si quedan vacíos, esos enlaces no se muestran
  // (mejor ocultarlos que mostrar un enlace roto).
  SUPPORT_EMAIL: "reallbienestarr@gmail.com",
  TERMS_URL: "terminos.html",
  PRIVACY_URL: "privacidad.html",
};

/* ====================== Utilidades de tracking ====================== */
function getOriginParam() {
  const url = new URL(window.location.href);
  let v = url.searchParams.get("v");
  if (v) {
    try { sessionStorage.setItem("psc_v", v); } catch (e) {}
  } else {
    try { v = sessionStorage.getItem("psc_v"); } catch (e) {}
  }
  return v;
}

// D1: origen del tráfico para el checkout de Whop.
// La parte después del último guion (ig, fb, yt, tt) es la red; lo anterior
// es la campaña. Sin ?v=, se marca como "directo".
function getAttribution() {
  const v = getOriginParam();
  const sourceMap = { ig: "instagram", fb: "facebook", yt: "youtube", tt: "tiktok" };
  if (!v) return { utmSource: "directo" };
  const lastDash = v.lastIndexOf("-");
  if (lastDash === -1) return { utmSource: sourceMap[v] || v };
  const suffix = v.slice(lastDash + 1);
  const campaign = v.slice(0, lastDash);
  return { utmSource: sourceMap[suffix] || suffix, utmCampaign: campaign };
}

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

/* ====================== Precio / oferta ====================== */
function renderPrice() {
  const now = new Date();
  const offerEnd = CONFIG.OFFER_END_ISO ? new Date(CONFIG.OFFER_END_ISO) : null;
  const offerActive = offerEnd && now < offerEnd;
  const showStrike = CONFIG.REGULAR_PRICE && offerActive;

  const priceHtml = showStrike
    ? `<span class="price-regular">${CONFIG.REGULAR_PRICE}</span> ${CONFIG.PRICE}`
    : CONFIG.PRICE;

  const priceDisplay = document.getElementById("priceDisplay");
  if (priceDisplay) priceDisplay.innerHTML = priceHtml;
  const stickyPrice = document.getElementById("stickyPriceDisplay");
  if (stickyPrice) stickyPrice.textContent = CONFIG.PRICE;

  // {{FECHA_FIN_PRECIO}} — solo se muestra si CONFIG.OFFER_END_ISO tiene una
  // fecha real y futura. Sin fecha real, no se muestra ningún texto de
  // "oferta de lanzamiento" (nada de urgencia inventada).
  const fechaTexto = offerActive
    ? "Precio de lanzamiento hasta el " +
      offerEnd.toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" }) +
      "."
    : "";
  ["launchBadge", "launchBadge2"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (fechaTexto) {
      el.textContent = fechaTexto;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });
}

/* ====================== Checkout (Whop) ====================== */
// Los botones ya traen el enlace en el HTML (funcionan sin este script).
// Aquí se les agrega el origen del anuncio para poder reconocerlo en Whop.
function setupCheckoutLinks() {
  const entrada = new URL(window.location.href).searchParams;
  const origen = getAttribution();
  // Los enlaces que empiezan por # solo bajan a la oferta: no se tocan.
  document.querySelectorAll('a.js-cta:not([href^="#"])').forEach((a) => {
    const url = new URL(CONFIG.CHECKOUT_URL);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach((k) => {
      if (entrada.get(k)) url.searchParams.set(k, entrada.get(k));
    });
    if (getOriginParam()) {
      url.searchParams.set("utm_source", origen.utmSource);
      if (origen.utmCampaign) url.searchParams.set("utm_campaign", origen.utmCampaign);
    }
    a.href = url.toString();
  });
}

/* ====================== Carrusel de recetas (vitrina) ====================== */
function setupCarousel() {
  const track = document.getElementById("carouselTrack");
  const container = track ? track.closest(".carousel") : null;
  if (!track || !container) return;
  const prevBtn = container.querySelector(".carousel-prev");
  const nextBtn = container.querySelector(".carousel-next");
  function scrollByCard(dir) {
    const card = track.querySelector(".recipe-card");
    const step = card ? card.offsetWidth + 16 : 220;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  }
  if (prevBtn) prevBtn.addEventListener("click", () => scrollByCard(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => scrollByCard(1));
}

/* ====================== Enlaces de contacto / legales ====================== */
function setupFooterLinks() {
  const terms = document.getElementById("termsLink");
  const privacy = document.getElementById("privacyLink");
  const contact = document.getElementById("contactLink");

  if (CONFIG.TERMS_URL) { terms.href = CONFIG.TERMS_URL; terms.target = "_blank"; terms.rel = "noopener"; }
  else terms.hidden = true;

  if (CONFIG.PRIVACY_URL) { privacy.href = CONFIG.PRIVACY_URL; privacy.target = "_blank"; privacy.rel = "noopener"; }
  else privacy.hidden = true;

  if (CONFIG.SUPPORT_EMAIL) {
    contact.href = "mailto:" + CONFIG.SUPPORT_EMAIL;
    contact.hidden = false;
  }
}

/* ====================== Testimonios (apagados hasta tener 3+) ====================== */
async function setupTestimonials() {
  try {
    const res = await fetch("testimonios.json");
    const items = await res.json();
    if (!Array.isArray(items) || items.length < 3) return;

    const grid = document.getElementById("testimonialGrid");
    grid.innerHTML = items
      .map((t, i) => {
        // El primero va grande. La frase "destacado" se marca como con resaltador.
        const texto = t.destacado ? t.texto.replace(t.destacado, `<mark>${t.destacado}</mark>`) : t.texto;
        const nombre = t.nombre || t.via || "";
        const detalle = [t.nombre ? t.via : "", t.ciudad].filter(Boolean).join(" · ");
        return `
      <li class="testimonial-card${i === 0 ? " testimonial-card--featured" : ""}">
        ${t.foto ? `<img src="${t.foto}" alt="" loading="lazy">` : ""}
        <blockquote><p>${texto}</p></blockquote>
        <div class="testimonial-who">
          <span class="testimonial-avatar" aria-hidden="true">${t.nombre ? t.nombre.charAt(0) : "💬"}</span>
          <span><strong>${nombre}</strong>${detalle ? `<small>${detalle}</small>` : ""}</span>
        </div>
      </li>`;
      })
      .join("");
    document.getElementById("testimonios").hidden = false;
  } catch (e) {
    // sin testimonios.json o vacío: la sección se queda oculta
  }
}

/* ====================== Barra fija móvil ====================== */
function setupStickyBar() {
  const bar = document.getElementById("stickyBar");
  // Solo aparece cuando el botón de la primera pantalla ya quedó arriba,
  // para no tapar el inicio ni repetir el mismo botón.
  const target = document.querySelector(".hero .js-cta");
  if (!bar || !target) return;

  // Tampoco se muestra mientras se está viendo la oferta, que ya tiene su botón.
  const oferta = document.getElementById("comprar");
  const actualizar = () => {
    const caja = oferta.getBoundingClientRect();
    const mitad = window.innerHeight / 2;
    const enOferta = caja.top < mitad && caja.bottom > mitad;
    bar.hidden = target.getBoundingClientRect().bottom > 0 || enOferta;
  };
  window.addEventListener("scroll", actualizar, { passive: true });
  actualizar();
}

/* ====================== ViewContent al llegar al pago ====================== */
function setupViewContentTracking() {
  const buySection = document.getElementById("comprar");
  if (!buySection) return;
  let fired = false;
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        if (window.fbq) window.fbq("track", "ViewContent");
        io.disconnect();
      }
    },
    { threshold: 0.4 }
  );
  io.observe(buySection);
}

/* ====================== Init ====================== */
document.addEventListener("DOMContentLoaded", () => {
  getOriginParam();
  loadMetaPixel(CONFIG.META_PIXEL_ID);
  loadClarity(CONFIG.CLARITY_ID);
  if (window.clarity) window.clarity("set", "cambio", "checkout-15");
  renderPrice();
  setupCheckoutLinks();
  setupFooterLinks();
  setupTestimonials();
  setupStickyBar();
  setupViewContentTracking();
  // InitiateCheckout no se avisa aquí: ya lo envía el checkout al abrirse.
  setupCarousel();
});
