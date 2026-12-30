/* Si la persona acaba de pagar el Pack, le avisa la compra a Meta, una sola vez.
   js/pack.js deja la compra anotada; loadMetaPixel está en js/offer.js. */
(function () {
  var compra;
  try {
    compra = JSON.parse(sessionStorage.getItem("psc_compra_pack"));
    sessionStorage.removeItem("psc_compra_pack");
  } catch (e) { return; }
  if (!compra || !compra.valor) return;

  loadMetaPixel("1206398472243811"); // el mismo píxel de la página principal
  window.fbq("track", "Purchase", {
    value: compra.valor,
    currency: "USD",
    content_ids: [compra.plan],
    content_type: "product",
    content_name: "Pack Mesa de Fiesta Sin Culpa"
  });
})();
