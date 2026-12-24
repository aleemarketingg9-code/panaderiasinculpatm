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

  if (estado === "succeeded") { window.location.replace("gracias.html"); return; }
  if (estado) document.getElementById("pack-aviso").hidden = false;

  // Pago incrustado de Whop (docs.whop.com/payments/checkout-embed).
  var script = document.createElement("script");
  script.src = "https://cdn.whop.com/elements/amber/elements.js";
  script.setAttribute("data-whop-elements", "");
  script.onload = function () {
    var checkout = window.WhopElements({ locale: "es" }).checkout.create({
      plan: caja.getAttribute("data-plan"),
      returnUrl: window.location.origin + window.location.pathname,
      onComplete: function () { window.location.assign("gracias.html"); }
    });
    checkout.create("checkout").mount("#pack-pago");
  };
  document.body.appendChild(script);
})();
