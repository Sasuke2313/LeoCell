// ===== LeoCell · script.js =====
// Aprende HTML estilo FreeCell, semana a semana.

"use strict";

// ---------- Los niveles ----------
const NIVELES = {
  0: {
    semana: "Tutorial",
    nombre: "Nivel 0 · Así se juega",
    frase: "Partida de práctica, 8 cartas como en el juego de verdad. Abajo están repartidas en 4 columnas y solo puedes tocar la de arriba de cada columna. La que va primero es <body>, búscala y tócala.",
    orden: ["<body>", "<h1>", "Hola", "</h1>", "<p>", "Soy Leo", "</p>", "</body>"],
    guia: [
      null,
      "Subió a la primera casilla de los ases. Son 4 fundaciones, como los 4 palos, y las cartas van cayendo una en cada una. Sigue <h1>, el título grande.",
      "Esa cayó en la segunda fundación. Ahora va el texto del título: Hola.",
      "Tercera fundación. Todo lo que abre, cierra: toca </h1> para cerrar el título.",
      "Cuarta fundación, ya se llenaron los 4 palos una vez. Sigue <p>, un párrafo. Si tocas una que no va, se guarda en una celda libre.",
      "Segunda vuelta: esa cayó encima de la primera fundación. Va el texto del párrafo: Soy Leo.",
      "Bien. Cierra el párrafo con </p>.",
      "Y la última cierra todo: </body>. Tócala.",
      "Ya sabes jugar: solo tocas la carta de arriba de cada columna, la que va sube a los ases en orden, la que no va se guarda en libres, y si te atoras, pídeme un café. El Nivel 1 es igual, nomás con más cartas. Ahora tipéalo tú."
    ]
  },
  1: {
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 1 · La primera carta",
    frase: "Siéntate. Esto es como el FreeCell: cada carta tiene su momento. Toda página empieza con la misma carta.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Mi página", "</title>",
            "</head>", "<body>", "<h1>", "Hola", "</h1>", "</body>", "</html>"]
  },
  2: {
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 2 · Abre y cierra",
    frase: "Todo lo que abre, cierra. Como las puertas de una casa: primero entras, al final sales.",
    orden: ["<html>", "<body>", "<p>", "Ya llegué al puerto", "</p>", "</body>", "</html>"]
  },
  3: {
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 3 · La cabeza",
    frase: "La cabeza no se ve en la página, pero ahí vive el título, el que sale en la pestaña.",
    orden: ["<head>", "<title>", "LeoCell", "</title>", "</head>"]
  },
  4: {
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 4 · El cuerpo",
    frase: "El cuerpo es lo que la gente sí ve. Ahí va todo lo que quieres mostrar.",
    orden: ["<body>", "<h1>", "El Puerto", "</h1>", "<p>", "Huele a mar y a café", "</p>", "</body>"]
  },
  5: {
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 5 · Tu primera página completa",
    frase: "Ahora sí, la página entera. Cimientos, cabeza y cuerpo, en orden.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Mi puerto", "</title>",
            "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>", "Aquí empieza todo",
            "</p>", "</body>", "</html>"]
  },
  6: {
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 6 · Partida de cierre",
    frase: "Partida de cierre. Sin prisa, piensa dos jugadas adelante. Yo nomás miro.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La casa", "</title>",
            "</head>", "<body>", "<h1>", "Cimientos puestos", "</h1>", "<p>",
            "Semana 1 completa", "</p>", "<p>", "Sigue la cafetería", "</p>",
            "</body>", "</html>"]
  }
};

// ---------- Estado guardado ----------
const CLAVE = "leocell_progreso";
let progreso = JSON.parse(localStorage.getItem(CLAVE) || "{}");
progreso.completados = progreso.completados || [];
progreso.fichas = progreso.fichas || 0;

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(progreso));
}

// ---------- Referencias al HTML ----------
const $ = id => document.getElementById(id);
const mesa = $("mesa"), zonaLibres = $("libres"), zonaFundaciones = $("fundaciones"),
      pagina = $("pagina"), vista = $("vista"), frase = $("frase"), leoImg = $("leo-img");

// ---------- Estado de la partida ----------
let nivelActual = 0, orden = [], columnas = [], libres = [],
    puestas = 0, cafes = 0, guia = null;

// Leo cambia de gesto. El serio es leo-oficial.png, no leo-normal.png
function leo(gesto, texto) {
  const archivo = gesto === "normal" ? "oficial" : gesto;
  leoImg.src = "img/leo-" + archivo + ".png";
  if (texto) frase.textContent = texto;
}

// Reparto estilo FreeCell: columnas que se destapan en orden jugable
function repartir(cartas, semilla) {
  const cols = [[], [], [], []];
  const copia = [...cartas].reverse();
  copia.forEach((carta, i) => cols[(i + semilla) % 4].push(carta));
  return cols;
}

function cargarNivel(n) {
  const datos = NIVELES[n];
  if (!datos) {
    leo("pensando", "Esa semana todavía está en construcción. Estamos en El Puerto, con calma.");
    document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
    return;
  }
  nivelActual = n;
  orden = datos.orden;
  guia = datos.guia || null;
  columnas = repartir(orden, n);
  libres = [null, null, null, null];
  puestas = 0;
  cafes = 0;

  $("titulo-nivel").textContent = datos.semana;
  $("nombre-nivel").textContent = datos.nombre;
  $("progreso").textContent = n === 0 ? "Tutorial" : "Nivel " + n + " de 36";
  $("tipeo").hidden = true;
  $("btn-siguiente").hidden = true;
  leo("normal", datos.frase);
  dibujar();
  document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
}

function dibujar() {
  mesa.innerHTML = "";
  columnas.forEach((col, i) => {
    const d = document.createElement("div");
    d.className = "columna";
    col.forEach((carta, j) => {
      const esTope = j === col.length - 1;
      const el = document.createElement("div");
      el.className = "carta" + (esTope ? "" : " tapada");
      el.innerHTML = "<small>" + (esTope ? "♥" : "·") + "</small>";
      el.append(document.createTextNode(carta));
      if (esTope) el.onclick = () => tocarColumna(i);
      d.append(el);
    });
    mesa.append(d);
  });

  zonaLibres.innerHTML = "";
  libres.forEach((carta, i) => {
    const el = document.createElement("div");
    if (carta) {
      el.className = "carta";
      el.textContent = carta;
      el.onclick = () => tocarLibre(i);
    } else {
      el.className = "celda";
      el.textContent = "libre";
    }
    zonaLibres.append(el);
  });

  // Fundaciones: las cartas puestas suben aquí, repartidas en las 4
  zonaFundaciones.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const el = document.createElement("div");
    let ultima = null, cuantas = 0;
    for (let k = 0; k < puestas; k++) {
      if (k % 4 === i) { ultima = orden[k]; cuantas++; }
    }
    if (ultima) {
      el.className = "carta puesta";
      el.innerHTML = "<small>A · " + cuantas + "</small>";
      el.append(document.createTextNode(ultima));
    } else {
      el.className = "casilla fundacion";
      el.textContent = "A";
    }
    zonaFundaciones.append(el);
  }

  const armado = orden.slice(0, puestas).join("\n");
  pagina.textContent = puestas ? armado : "<!-- aquí nace tu página -->";
  vista.innerHTML = puestas ? armado : "";
  $("fichas").textContent = "🁢 " + progreso.fichas + " fichas";
  pintarMapa();
}

function colocar() {
  puestas++;
  if (guia && guia[puestas]) {
    leo(puestas === orden.length ? "feliz" : "normal", guia[puestas]);
    if (puestas === orden.length) abrirTipeo();
  } else if (puestas === orden.length) {
    leo("feliz", "Eso. Todas en su lugar. Ahora tipéalo tú, sin copiar, y es tuyo.");
    abrirTipeo();
  } else {
    leo("normal", "Bien. Sigue la que va después de " + orden[puestas - 1]);
  }
  dibujar();
}

function tocarColumna(i) {
  const carta = columnas[i][columnas[i].length - 1];
  if (carta === orden[puestas]) {
    columnas[i].pop();
    colocar();
  } else {
    const hueco = libres.indexOf(null);
    if (hueco >= 0) {
      libres[hueco] = columnas[i].pop();
      leo("normal", guia
        ? "Esa se guardó en una celda libre, arriba a la izquierda, porque todavía no va. Tócala cuando le toque. Primero va " + orden[puestas]
        : "Guardada en celda libre. Piensa, no hay prisa.");
      dibujar();
    } else {
      leo("pensando", "Celdas llenas, cuarto down. Esa carta todavía no va, busca la que sigue.");
    }
  }
}

function tocarLibre(i) {
  if (libres[i] === orden[puestas]) {
    libres[i] = null;
    colocar();
  } else {
    leo("pensando", "Esa todavía no. Primero va " + orden[puestas]);
  }
}

// El café: la pista
$("cafe").onclick = () => {
  if (puestas >= orden.length) return;
  cafes++;
  leo("pista", "☕ Ahí está tu café. La que sigue es " + orden[puestas] + ", búscala en la mesa.");
  document.querySelectorAll(".carta").forEach(el => {
    if (el.textContent.includes(orden[puestas])) el.classList.add("pista");
  });
};

// ---------- Fase de tipeo ----------
function abrirTipeo() {
  $("tipeo").hidden = false;
  $("tipeo-meta").textContent = orden.join("\n");
  $("tipeo-input").value = "";
  $("tipeo-resultado").textContent = "";
  $("tipeo").scrollIntoView({ behavior: "smooth" });
}

function normalizar(texto) {
  return texto.replace(/\s+/g, " ").trim().toLowerCase();
}

$("btn-revisar").onclick = () => {
  const escrito = normalizar($("tipeo-input").value);
  const meta = normalizar(orden.join("\n"));
  if (escrito === meta) {
    const ganadas = Math.max(1, 6 - cafes);
    progreso.fichas += ganadas;
    if (!progreso.completados.includes(nivelActual)) {
      progreso.completados.push(nivelActual);
    }
    guardar();
    leo("feliz", nivelActual === 0
      ? "Tutorial completo. Ahora sí, al Puerto. Toca Siguiente nivel."
      : "¿Ves? Sí podías. +" + ganadas + " fichas" +
        (cafes === 0 ? ", y sin café. Así me gusta." : "."));
    $("tipeo-resultado").textContent = "✅ Nivel completo. +" + ganadas + " fichas";
    $("btn-siguiente").hidden = false;
    pintarCasa();
    dibujar();
  } else {
    leo("pensando", "Casi. Revisa etiqueta por etiqueta, alguna quedó distinta.");
    $("tipeo-resultado").textContent = "Todavía no. Compara con la meta, línea por línea.";
  }
};

// ---------- Mapa y casa ----------
function pintarMapa() {
  document.querySelectorAll("[data-nivel]").forEach(btn => {
    const n = Number(btn.dataset.nivel);
    btn.classList.toggle("completado", progreso.completados.includes(n));
    btn.classList.toggle("actual", n === nivelActual);
    btn.classList.toggle("bloqueado", !NIVELES[n]);
  });
}

function pintarCasa() {
  const semanasHechas = Math.floor(
    progreso.completados.filter(n => n >= 1 && n <= 36).length / 6);
  const etapas = [
    ["🏗️", "Cimientos por poner"],
    ["🧱", "Cimientos puestos"],
    ["🏠", "Muros levantados"],
    ["🚪", "Puerta puesta"],
    ["🪟", "Ventanas puestas"],
    ["🏡", "Techo puesto"],
    ["🏡💡", "La casa está completa, con luz en la ventana"]
  ];
  const [dibujo, texto] = etapas[Math.min(semanasHechas, 6)];
  $("casa-dibujo").textContent = dibujo;
  $("casa-texto").textContent = texto;
}

// ---------- Controles ----------
document.querySelectorAll("[data-nivel]").forEach(btn => {
  btn.onclick = () => cargarNivel(Number(btn.dataset.nivel));
});
$("btn-reiniciar").onclick = () => cargarNivel(nivelActual);
$("btn-siguiente").onclick = () => cargarNivel(nivelActual + 1);
$("btn-mapa").onclick = () =>
  document.getElementById("mapa").scrollIntoView({ behavior: "smooth" });
// El tutorial siempre accesible, no solo la primera vez
$("btn-tutorial").onclick = () => cargarNivel(0);
$("btn-historia").onclick = () => {
  const siguiente = [0,1,2,3,4,5,6].find(n => !progreso.completados.includes(n)) || 1;
  cargarNivel(siguiente);
};
$("btn-mesa-libre").onclick = () =>
  cargarNivel(1 + Math.floor(Math.random() * 6));
$("btn-partida-dia").onclick = () => {
  const hoy = new Date();
  const semilla = hoy.getFullYear() * 372 + (hoy.getMonth() + 1) * 31 + hoy.getDate();
  cargarNivel(1 + (semilla % 6));
};

// ---------- Arranque: si nunca ha jugado, el tutorial ----------
pintarCasa();
cargarNivel(progreso.completados.length ? 1 : 0);

// Service worker: el modo offline
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
