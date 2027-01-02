"use strict";
const ESTRUCTURA = "<!DOCTYPE html> → <html> → <head> → <title> → </head> → <body> → contenido → </body> → </html>";
//-----------PALOS----------------------------
// ---------- Los 4 palos, 2 colores ----------
const TEMAS_PALOS = {
  clasicos: [
    { nombre: "A1", dibujo: "⛵" }, { nombre: "A2", dibujo: "🦈" },
    { nombre: "A3", dibujo: "🦎" }, { nombre: "A4", dibujo: "☕" }
  ],
  casa: [
    { nombre: "A1", dibujo: "🏠" }, { nombre: "A2", dibujo: "🚪" },
    { nombre: "A3", dibujo: "🪟" }, { nombre: "A4", dibujo: "💡" }
  ],
  puerto: [
    { nombre: "A1", dibujo: "⚓" }, { nombre: "A2", dibujo: "🐚" },
    { nombre: "A3", dibujo: "🌊" }, { nombre: "A4", dibujo: "⛵" }
  ],
  cafeteria: [
    { nombre: "A1", dibujo: "🫖" }, { nombre: "A2", dibujo: "🥐" },
    { nombre: "A3", dibujo: "🍰" }, { nombre: "A4", dibujo: "🥛" }
  ],
  carro: [
    { nombre: "A1", dibujo: "🚗" }, { nombre: "A2", dibujo: "🛞" },
    { nombre: "A3", dibujo: "🔑" }, { nombre: "A4", dibujo: "⛽" }
  ],
  taller: [
    { nombre: "A1", dibujo: "🧰" }, { nombre: "A2", dibujo: "🔨" },
    { nombre: "A3", dibujo: "📐" }, { nombre: "A4", dibujo: "🪚" }
  ],
  domino: [
    { nombre: "A1", dibujo: "🁢" }, { nombre: "A2", dibujo: "🎲" },
    { nombre: "A3", dibujo: "🁣" }, { nombre: "A4", dibujo: "🃏" }
  ],
  estadio: [
    { nombre: "A1", dibujo: "🏟️" }, { nombre: "A2", dibujo: "⚽" },
    { nombre: "A3", dibujo: "🥅" }, { nombre: "A4", dibujo: "🧢" }
  ],
  consulado: [
    { nombre: "A1", dibujo: "🛂" }, { nombre: "A2", dibujo: "📋" },
    { nombre: "A3", dibujo: "🪪" }, { nombre: "A4", dibujo: "🖊️" }
  ],
  baraja: [
    { nombre: "A1", dibujo: "♠️" }, { nombre: "A2", dibujo: "♥️" },
    { nombre: "A3", dibujo: "♣️" }, { nombre: "A4", dibujo: "♦️" }
  ]
};
const PALO_DE_ETIQUETA = {
  "!doctype": 3,
  html: 0, body: 0,
  head: 1, meta: 1, title: 1, link: 1,
  h1: 3, h2: 3, h3: 3, p: 3,
  strong: 3, em: 3, span: 3, div: 3, br: 3, hr: 3,
  blockquote: 3, small: 3, a: 3,
  img: 3, figure: 3, figcaption: 3,
  ul: 3, ol: 3, li: 3,
  table: 3, tr: 3, td: 3, th: 3,
  form: 3, label: 3, input: 3, button: 3, script: 3,
  select: 3, option: 3, textarea: 3
};
//-----MESA LIBRE Y HOJA DE ESTILOS------
// La hoja que Leo ya hizo. El jugador nomás la conecta con link;
const HOJA_DE_LEO = `
  .vista-conectada h1{color:#0a1f44}
  .vista-conectada h2{color:#c8102e}
  .vista-conectada .rojo{color:#c8102e;font-weight:800}
  .vista-conectada .azul{color:#123064;font-weight:800}
  .vista-conectada .tarjeta{
    border:3px solid #0a1f44;border-left:10px solid #c8102e;
    border-radius:14px;padding:10px 14px;margin:10px 0;
    background:#fff8ec;
  }
  .vista-conectada button{
    background:#c8102e;color:#ffffff;border:0;border-radius:999px;
    padding:9px 18px;font-weight:800;cursor:pointer;
  }
  .vista-conectada img{max-width:100%;border-radius:12px}
`;
// ---------- Mesa Libre ----------
const PLANTILLA =
`<!DOCTYPE html>
<html>
<head>
<title>Mi página</title>
</head>
<body>
<h1>Hola</h1>
<p>Escribe aquí lo que quieras.
Rompe lo que quieras, no pasa nada.</p>
</body>
</html>`;
// ---------- Centro Electrónico ----------
const CATALOGO = {
  palos: [
    { id: "clasicos",  nombre: "⛵🦈🦎☕ Palos de Leo",     precio: 0 },
    { id: "casa",      nombre: "🏠🚪🪟💡 Señal de la casa", precio: 25 },
    { id: "puerto",    nombre: "⚓🐚🌊⛵ Señal del puerto",  precio: 25 },
    { id: "cafeteria", nombre: "🫖🥐🍰🥛 Señal cafetería",  precio: 25 },
    { id: "carro",     nombre: "🚗🛞🔑⛽ Señal carro rojo", precio: 25 },
    { id: "taller",    nombre: "🧰🔨📐🪚 Señal del taller", precio: 25 },
    { id: "domino",    nombre: "🁢🎲🁣🃏 Señal del dominó",  precio: 25 },
    { id: "estadio",   nombre: "🏟️⚽🥅🧢 Señal del estadio", precio: 35 },
    { id: "consulado", nombre: "🛂📋🪪🖊️ Señal consulado",  precio: 35 },
    { id: "baraja",    nombre: "♠️♥️♣️♦️ Baraja común",     precio: 40 }
  ],
  consumibles: [
    { id: "pila",    nombre: "🔋 Pila extra para la entrevista", precio: 15, max: 2 },
    { id: "celda",   nombre: "🃏 Celda extra",                   precio: 20, max: 3 },
    { id: "reparto", nombre: "🔀 Reparto nuevo",                 precio: 10, max: 2 }
  ]
};
// ---------- Entrevistas ----------
const ENTREVISTAS = {
  1: {
    nombre: "Entrevista 1 · La Cafetería",
    desbloquea: 18,
    letrero: "Completa las primeras 3 semanas",
    encargo: "Quiero mi página completa. Que en la pestaña diga " +
      "La Cafetería, título grande igual, un subtítulo que diga " +
      "Cafés, un párrafo con el lechero en fuerte y Veracruz en " +
      "cursiva, una cita de un cliente, una línea, y hasta abajo " +
      "enlaces: al menú, a otra página en otra pestaña, que baje " +
      "a los cafés, mi correo y mi teléfono. Letra chica al final.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>",
      "La Cafetería", "</title>", "</head>", "<body>",
      "<h1>", "La Cafetería", "</h1>",
      "<p>", "Salta a", "<a href=\"#cafes\">", "los cafés", "</a>", "</p>",
      "<h2 id=\"cafes\">", "Cafés", "</h2>",
      "<p>", "El", "<strong>", "lechero", "</strong>",
      "sabe", "<em>", "a Veracruz", "</em>", "</p>",
      "<blockquote>", "<p>", "El café se toma", "con calma",
      "</p>", "</blockquote>", "<hr>",
      "<p>", "Ve a", "<a href=\"menu.html\">", "el menú", "</a>", "</p>",
      "<p>", "Y seguimos",
      "<a href=\"https://example.com\" target=\"_blank\">",
      "en otra pestaña", "</a>", "</p>",
      "<p>", "Escríbeme a",
      "<a href=\"mailto:leo@leocell.mx\">", "mi correo", "</a>", "</p>",
      "<p>", "O llámame al",
      "<a href=\"tel:+522281234567\">", "228 123 4567", "</a>", "</p>",
      "<p>", "<small>", "Precios con propina", "</small>", "</p>",
      "</body>", "</html>"],
    bloquesIA: [
      { bien: true,
        texto: "<!DOCTYPE html>\n<html>\n<head>\n<title>La Cafetería</title>\n</head>" },
      { bien: false,
        texto: "<body>\n<h1>La Cafetería<h1>",
        corregido: "<body>\n<h1>La Cafetería</h1>" },
      { bien: false,
        texto: "<p>Salta a <a href=\"cafes\">los cafés</a></p>",
        corregido: "<p>Salta a <a href=\"#cafes\">los cafés</a></p>" },
      { bien: true,
        texto: "<h2 id=\"cafes\">Cafés</h2>" },
      { bien: false,
        texto: "<p>El <strong>lechero</em> sabe a Veracruz</p>",
        corregido: "<p>El <strong>lechero</strong> sabe <em>a Veracruz</em></p>" },
      { bien: false,
        texto: "<blockquote>El café se toma con calma</blockquote>",
        corregido: "<blockquote>\n<p>El café se toma con calma</p>\n</blockquote>" },
      { bien: true, texto: "<hr>" },
      { bien: false,
        texto: "<p>Ve a <a href=menu.html>el menú</a></p>",
        corregido: "<p>Ve a <a href=\"menu.html\">el menú</a></p>" },
      { bien: false,
        texto: "<p>Y seguimos <a href=\"https://example.com\" target\"_blank\">en otra pestaña</a></p>",
        corregido: "<p>Y seguimos <a href=\"https://example.com\" target=\"_blank\">en otra pestaña</a></p>" },
      { bien: false,
        texto: "<p>Escríbeme a <a href=\"leo@leocell.mx\">mi correo</a></p>",
        corregido: "<p>Escríbeme a <a href=\"mailto:leo@leocell.mx\">mi correo</a></p>" },
      { bien: true,
        texto: "<p>O llámame al <a href=\"tel:+522281234567\">228 123 4567</a></p>" },
      { bien: false,
        texto: "<p><small>Precios con propina</p></small>\n</body>\n</html>",
        corregido: "<p><small>Precios con propina</small></p>\n</body>\n</html>" }
    ]
  },
  2: { nombre: "Entrevista 2 · El Taller", desbloquea: 24,
       letrero: "Completa el Mundo 4" },
  3: { nombre: "Entrevista 3 · El Dominó", desbloquea: 30,
       letrero: "Completa el Mundo 5" },
  4: { nombre: "Entrevista 4 · El Estadio", desbloquea: 36,
       letrero: "Completa el Mundo 6" },
  5: { nombre: "Entrevista 5 · El Consulado", desbloquea: 42,
       letrero: "Completa el Mundo 7" }
};
