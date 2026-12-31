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
