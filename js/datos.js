"use strict";
const ESTRUCTURA = "<!DOCTYPE html> → <html> → <head> → <title> → </head> → <body> → contenido → </body> → </html>";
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
  reintentos: [
    { id: "reintento", nombre: "🛡️ Garantía extendida del objetivo", precio: 15 },
    { id: "cafe-entrevista", nombre: "🔋 Pila extra para la entrevista", precio: 20 }
  ]
};
