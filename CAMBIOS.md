# CAMBIOS

Registro de despliegues de `pagina-nueva/`. Un renglón por cambio: fecha y
hora, código, qué cambió, qué señal mirar, resultado a 24 y 48 horas.
Para volver atrás: `git revert <commit>` del código correspondiente, o
promover el despliegue anterior en Vercel.

## 2026-12-29 — Más de 180 recetas, Términos y Privacidad (publicada)

- "200 recetas" pasa a "más de 180" (descripción de la página y subtítulo); el desplegable dice "Ver los nombres de las recetas".
- Páginas nuevas `terminos.html` y `privacidad.html` (estilo en `css/legal.css`), enlazadas desde el pie. En `js/script.js` solo cambiaron esas dos direcciones; la medición no se tocó.
- Fuera de esta carpeta, sin publicar: recetario corregido en `X1 pro max/PDFs_corregidos/` (lo sube ella) y reintento de inicio de sesión en el área de miembros (sin desplegar).

## 2026-12-29 — Testimonios, bonos y botones (publicada)

- Las burbujas de chat se cambiaron por capturas de los 8 mensajes reales, tomadas del panel de Ares: solo el globo, sin nombre ni número, con la frase clave subrayada.
- Tres van recortadas y rotuladas "fragmento" (la parte sobre el pago voluntario): mensaje sin nombre, A. R. A. y Leonardo.
- Bonos: el mismo bloque de /original2/ (dos columnas en el celular), en vez de las tarjetas grandes.
- El botón de arriba ya no baja a la oferta: todos los botones de compra van directo al pago.
- Oferta: "Pago único · Sin suscripciones · Acceso de por vida".
- Señal: en Clarity, cuánto bajan después de esa sección. En Meta, "Ver contenido" puede bajar: quien paga desde arriba ya no pasa por la oferta.

## 2026-12-29 — Principal nueva: clon de la de Lovable (publicada)

- index.html es la página de Lovable (css/lp.css, css/lp-extra.css, js/lp.js, images/lp/) con pago en checkoutbuilder a $15 y la medición de js/script.js.
- Agregado: subtítulo "200 recetas" y bloque "Las recetas por nombre" (nombres sacados del recetario).
- Quitado: testimonios y cifras sin respaldo, cuenta regresiva y urgencia. Corregidas las frases sobre índice glucémico, glucosa y tiempos.
- Segunda ronda: "más de 1.000 personas" (dato de la dueña), módulos en acordeón como en /original/, sección "Las recetas por dentro" (páginas del libro y 6 fotos; los nombres quedan plegados) y testimonios en forma de chat con una captura real.
- La vista previa /nueva/ se borró al publicar. Captura de Whop con el nombre de usuario borroso.
- Falta: número de la calificación.
- La página anterior queda idéntica en /original2/. Para volver: copiar original2/index.html sobre index.html.
- Señal: en Clarity, tiempo en la página y cuánto bajan; en Meta, de clic a "Iniciar pago".

## 2026-12-23 — Inicio de pago sin contar doble

- La principal ya no envía `InitiateCheckout`: lo envía el checkout al abrirse (antes llegaban dos por persona).
- Señal: en el píxel nuevo, InitiateCheckout cercano al número de visitas al checkout.

## 2026-12-23 — El aviso de compra del Pack va al píxel nuevo

- js/gracias.js envía `Purchase` (USD 12 o 6) a 1206398472243811.

## 2026-12-23 — Píxel nuevo en la página principal

- index.html (js/script.js) usa el píxel 1206398472243811 ("Alimentos pixel") en lugar de 4039427159523335.
- upsell, downsell, pack, pack-downsell y gracias siguen con el anterior.
- El checkout (checkoutbuilder) debe llevar este mismo píxel y su token para que las compras lleguen a él.
- Señal: PageView, ViewContent e InitiateCheckout en el píxel nuevo.

## 2026-12-23 — Aviso de compra del Pack a Meta

- El Pack se paga fuera del checkout: js/pack.js anota la compra y js/gracias.js envía `Purchase` (USD 12 o 6) al píxel una sola vez.
- No se cuenta si pagan por el enlace de respaldo "¿No ves el formulario? Paga aquí".
- La compra principal la avisa el propio checkout (sección de píxeles: ID del píxel + token de Conversion API).
- Señal: eventos `Purchase` en Events Manager después de la compra de prueba.

## 2026-12-23 — Downsell del Pack y aviso de compra confirmada

- Nueva pack-downsell.html: el mismo Pack a $6 (plan_RuqE40GBTPi7k). Se llega con "No gracias" desde pack.html.
- Las dos páginas del Pack abren con "Tu compra está confirmada. Pero antes, no te pierdas esta oportunidad."
- El pago incrustado quedó en js/pack.js, compartido por las dos.

## 2026-12-23 — El Pack pasa a su propia página, antes de la de gracias

- Nueva pack.html (misma estructura que upsell/downsell) con los 3 libros, el pago de Whop dentro de la página y "No gracias" hacia gracias.html.
- gracias.html vuelve a ser solo la confirmación. "Continuar" en upsell y downsell lleva a pack.html.
- Falta en Checkouts: cambiar "Página de gracias" a .../pack.html (para quienes rechazan el downsell).

## 2026-12-23 — Oferta del Pack Mesa de Fiesta en la página de gracias

- Debajo de la confirmación: oferta de los 3 libros (45 recetas) por 12 USD, con fotos sacadas de los libros.
- El botón va al enlace de pago de Whop (plan_THoN92m7ZqJOE); no es compra en 1 clic.
- El libro de bebidas pasa a llamarse "Bebidas Sin Azúcar" (también en el área de miembros y en el PDF).
- Señal a mirar: ventas del Pack en Whop.

## 2026-12-23 — Textos

- "Esto es para ti si tienes diabetes... o simplemente quieres cuidar de tu salud".
- "Acceso inmediato y permanente, de por vida" (principal y upsell).

## 2026-12-23 — Botones de arriba bajan a la oferta

- El primer botón y el de la barra de abajo ya no van directo al pago: bajan a "Todo lo que recibes hoy".
- La barra de abajo se esconde mientras se ve la oferta.
- Se quitó la nota de los complementos (Kit y Banco) bajo el botón de la oferta.

## 2026-12-23 — Página principal combinada (orgánica + publicidad)

- Diseño de la página de publicidad (titulares, secciones oscuras, fotos, 3 verdades, 7 sistemas, antes/después, bloque de oferta) con el contenido de la orgánica. Nuevo css/landing.css.
- Sin testimonios, cifras de clientas, contador.
- La barra de compra de abajo aparece solo después del primer botón.
- 3 verdades sin fotos; oferta con valor total tachado ($82) y "Solo por hoy pagas $15"; botones de compra con movimiento (verdes en la oferta y el cierre); se quitó la nota de que Olivia es un personaje.
- Volver atrás: git restore index.html js/script.js y borrar css/landing.css.

## 2026-12-23 — Upsell y downsell con compra en 1 clic

- Botón de Checkouts (1 clic) en upsell.html y downsell.html en lugar del pago incrustado. Precios 20 y 10 USD, sin cuenta regresiva ni 47 tachado.
- Tras comprar aparece "Continuar a mi libro" (antes quedaba el "No gracias").
- Falta comprobar un cobro real de un clic.

## 2026-12-23 — Optimización para tráfico pago

- Botones "Quiero el libro" van al checkout builder de Whop (chk_p94vdi3); se quitaron el pago incrustado, la ventana de pago y los complementos propios (dos de sus planes ya no existían).
- Precio en la página: $15 USD (lo que cobra Whop). Antes decía $12.99.
- Nuevo: 3 verdades, resumen "Todo lo que recibes", 3 preguntas frecuentes; bonos más arriba; acceso por el área de miembros.
- Sin testimonios, cifras de clientas ni cuenta regresiva.

## 2026-11-11 — D1 a D8 (lote único, brief "Molde Carmencita")

Commit anterior a este lote: `d4efd5c` (último despliegue estable previo).

| Hora aprox. | Código | Qué cambió | Dónde | Señal a mirar | Resultado 24 h | Resultado 48 h |
|---|---|---|---|---|---|---|
| — | D1 | Checkout de Whop en español (`locale: "es"`, confirmado que funciona sin texto de respaldo) + atribución de origen (`?v=` → `attribution.utmSource/utmCampaign` + `metadata.v`) | `js/script.js` | Clics muertos/abandonos en el pago (Clarity); pagos en Whop con etiqueta de origen | Pendiente | Pendiente |
| — | D2 | Línea de "cómo llega el libro" bajo el botón del hero | `index.html`, hero | Clics en "¿Cómo recibo el libro?" y clic para comprar | Pendiente | Pendiente |
| — | D3 | "Las recetas por dentro": acordeón de 10 capítulos con nombres reales (sin número por capítulo), reemplaza el carrusel de 4 tarjetas | `index.html`, `#dentro` | Clics en esa zona, profundidad de desplazamiento | Pendiente | Pendiente |
| — | D4 | Receta completa de muestra (pan de lentejas, pág. 23 del PDF) con botón al final | `index.html`, `#receta-muestra` | Tiempo en la sección, clic para comprar | Pendiente | Pendiente |
| — | D5 | "Quién es Olivia": bienvenida del recetario + aviso de personaje creado con IA | `index.html`, `#quien-es-olivia` | Profundidad de desplazamiento, clic para comprar | Pendiente | Pendiente |
| — | D6 | Franja de cifras reales de Instagram/Facebook/YouTube, con fecha (panel, 11/11/2026) | `index.html`, `#cifras` | Clic para comprar por sesión | Pendiente | Pendiente |
| — | D8 | Garantía de 7 días + las 3 dudas más abiertas (cómo recibo el libro, si cobran cada mes, si es adecuado con diabetes/prediabetes/celiaquía) junto al botón de pago | `index.html`, `#comprar` | Clics en preguntas frecuentes | Pendiente | Pendiente |
| — | D7 | Pago en ventana dentro de la página: los botones "Quiero el libro" abren `#comprar` como ventana superpuesta (portada, nombre, precio, garantía, dudas, complementos y formulario de Whop) en vez de bajar 7.000+ px. Respaldo: si el JS falla, los enlaces siguen siendo anclas normales a `#comprar` | `index.html`, `css/styles.css`, `js/script.js` | Pagos por clic para comprar; `InitiateCheckout` y pagos completados en Whop | Pendiente | Pendiente |

Marca en Clarity de este lote: `clarity("set", "cambio", "D1-D8")`.

Probado en este despliegue: vista de 375 px (sin desplazamiento horizontal en
toda la página), apertura/cierre de la ventana de pago (botón, fondo, tecla
Escape), checkout de Whop en español, atribución con `?v=` de ejemplo.

No probado: navegador interno de Instagram/TikTok (no disponible en este
entorno de pruebas); moneda e idioma del pago desde otros países.
