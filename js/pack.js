/* Páginas del Pack (pack.html y pack-downsell.html): pago de Whop dentro de la página.
   El plan que se cobra lo dice cada página en <div id="pack-pago" data-plan="...">. */
(function () {
  var caja = document.getElementById("pack-pago");
  var params = new URLSearchParams(window.location.search);
  var estado = params.get("status"); // lo agrega Whop al volver del banco

  // El permiso de cobro que manda el checkout no debe llegar al píxel ni a Clarity.
  params.delete("fy");
  var resto = params.toString();
  window.history.replaceState(null, "", window.location.pathname + (resto ? "?" + resto : ""));

  // Se anota la compra del pack para que gracias.html se la avise a Meta.
  // (Las compras del checkout principal las avisa el propio checkout.)
  function anotarCompra() {
    try {
      sessionStorage.setItem("psc_compra_pack", JSON.stringify({
        plan: caja.getAttribute("data-plan"),
        valor: Number(caja.getAttribute("data-precio"))
      }));
    } catch (e) { /* sin sessionStorage no se avisa, pero la compra sigue igual */ }
  }

  if (estado === "succeeded") { anotarCompra(); window.location.replace("gracias.html"); return; }
  if (estado) document.getElementById("pack-aviso").hidden = false;

  // Pago incrustado de Whop (docs.whop.com/payments/checkout-embed).
  var script = document.createElement("script");
  script.src = "https://cdn.whop.com/elements/amber/elements.js";
  script.setAttribute("data-whop-elements", "");
  script.onload = function () {
    var checkout = window.WhopElements({ locale: "es" }).checkout.create({
      plan: caja.getAttribute("data-plan"),
      returnUrl: window.location.origin + window.location.pathname,
      onComplete: function () { anotarCompra(); window.location.assign("gracias.html"); }
    });
    checkout.create("checkout").mount("#pack-pago");

    // El aviso de "cargando" se quita cuando el formulario ya se ve.
    var cargando = document.getElementById("pack-cargando");
    var vueltas = 0;
    var reloj = setInterval(function () {
      var marco = caja.querySelector("iframe");
      if ((marco && caja.offsetHeight > 300) || ++vueltas > 60) {
        cargando.hidden = true;
        clearInterval(reloj);
      }
    }, 300);
  };
  document.body.appendChild(script);
})();
