"use strict";
const ESTRUCTURA = "<!DOCTYPE html> → <html> → <head> → <title> → </head> → <body> → contenido → </body> → </html>";
// ---------- Los niveles ----------
// Semanas 1 y 2: mínimo 20 cartas, máximo 24. Tutorial aparte.
const NIVELES = {
  0: {
    semana: "Tutorial",
    nombre: "Nivel 0 · Así se juega",
    frase: "¡Hola! Soy Leo. Yo te voy a enseñar a hacer páginas web, pero a mi manera: jugando cartas, como el FreeCell.",
    intro: [
      "¡Hola! Soy Leo. Yo te voy a enseñar a hacer páginas web, pero a mi manera: jugando cartas, como el FreeCell. Sin prisa y sin miedo, aquí nadie se enoja si te equivocas. Pícale a «Organízame un café» y te sigo contando.",
      "Eso. Ese botón es mi favorito: cada que me pides un café, te doy una pista y te digo qué carta sigue. Úsalo cuando te atores, nomás que entre menos cafés, más fichas ganas. Pícale otra vez.",
      "Mira la mesa: abajo hay 8 cartas repartidas en 4 columnas, como en el FreeCell. Nomás puedes tocar la carta de arriba de cada columna, las de abajo están tapadas esperando su turno. Otro café y seguimos.",
      "Arriba a la derecha están los ases, A1, A2, A3 y A4, cada uno de su color y su dibujo: el barco azul, el tiburón rojo, el camaleón verde y el café dorado. Cada carta tiene su palo fijo, como en las cartas de verdad: la estructura es del barco, la cabeza del tiburón, el texto del camaleón y el contenido del café. Y arriba a la izquierda están las celdas libres, para guardar una carta que todavía no va. Otro cafecito.",
      "Fíjate arriba de la mesa: ahí está la estructura de toda página, siempre a la vista. DOCTYPE, html, head con su title, body con el contenido, y se cierra todo. Como un esqueleto: si te pierdes, mira ahí y sabes qué sigue. Y en la caja que dice Tu página se va formando lo que llevas, con un hueco donde va la que sigue. Otro café.",
      "Y cuando termines un nivel, ahí mismo te enseño tu página ya hecha, para que veas lo que armaste. Eso es lo bonito: juegas y la página aparece. Otro cafecito.",
      "Ah, y si mueves una carta y te arrepientes, abajo está el botón Deshacer. Regresa la última jugada, sin castigo. En el FreeCell de verdad no se puede, pero aquí estamos aprendiendo. Último café y a jugar.",
      "Listo, a jugar. La primera carta es <body>, del barco azul, las A1, que es donde vive todo lo que se ve en la página. Búscala arriba de alguna columna y tócala. Y si no la ves, ya sabes: pídeme un café."
    ],
    introGestos: ["feliz", "pensando", "pensando", "pensando", "pensando", "pensando", "pensando", "normal"],
    orden: ["<body>", "<h1>", "Hola", "</h1>", "<p>", "Soy Leo", "</p>", "</body>"],
    guia: [
      null,
      "¿Viste? Subió solita a la A1, la del barco, porque <body> es estructura. Y mira arriba, tu página ya empezó. Sigue <h1>, del café dorado, las A4, el título grande. Búscalo y tócalo.",
      "Esa cayó en la A4, la del café. Ahora va lo que dice el título: Hola, del camaleón verde, las A3. Todo el texto es del camaleón, ese soy yo.",
      "A3, la del camaleón. Fíjate en esto porque es la regla de oro: todo lo que abre, cierra, y el cierre es del mismo palo que su pareja. Toca </h1>, la del café, y cerramos el título.",
      "Encima de la A4, con su pareja. Sigue <p>, del café también, un párrafo, porque también es contenido. Y ojo: si tocas una carta que no va, se guarda en una celda libre, y si te arrepientes, Deshacer.",
      "Otra del café a la A4. Ahora el texto del párrafo: Soy Leo, del camaleón.",
      "Bien, a la A3 con los demás textos. Cierra el párrafo con </p>, la del café.",
      "Y la última, del barco, cierra todo lo que abrimos: </body>. Tócala.",
      "¿Viste? Ya sabes jugar. Ahora la cerramos, tú eliges cómo, y al final te enseño tu página armada. El Nivel 1 es igual, nomás con más cartas."
    ]
  },
  1: { // 20 cartas
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 1 · La primera carta",
    frase: "Siéntate. Esto es como el FreeCell: cada carta tiene su momento. Toda página empieza con la misma carta, mira la estructura arriba de la mesa.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Mi página", "</title>",
            "</head>", "<body>", "<h1>", "Hola", "</h1>", "<p>", "Soy Leo,",
            "el camaleón", "</p>", "<p>", "Aquí empieza todo", "</p>",
            "</body>", "</html>"]
  },
  2: { // 21 cartas
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 2 · Abre y cierra",
    frase: "Todo lo que abre, cierra. Como las puertas de una casa: primero entras, al final sales.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Abre y cierra", "</title>",
            "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>",
            "Ya llegué al puerto,", "por fin", "</p>", "<p>", "Huele a mar",
            "y a café", "</p>", "</body>", "</html>"]
  },
  3: { // 22 cartas
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 3 · La cabeza",
    frase: "La cabeza no se ve en la página, pero ahí vive el título, el que sale en la pestaña.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "LeoCell", "</title>",
            "</head>", "<body>", "<h1>", "La cabeza", "</h1>", "<p>",
            "El título vive en la pestaña", "</p>", "<p>",
            "Esto vive en el cuerpo", "</p>", "<p>", "Y esto sí se ve", "</p>",
            "</body>", "</html>"]
  },
  4: { // 22 cartas
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 4 · El cuerpo",
    frase: "El cuerpo es lo que la gente sí ve. Ahí va todo lo que quieres mostrar.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El cuerpo", "</title>",
            "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>",
            "Huele a mar y a café", "</p>", "<p>", "Los barcos van y vienen", "</p>",
            "<p>", "Esto sí se ve", "</p>", "</body>", "</html>"]
  },
  5: { // 23 cartas
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 5 · Tu primera página completa",
    frase: "Ahora sí, la página entera. Cimientos, cabeza y cuerpo, en orden.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Mi puerto", "</title>",
            "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>",
            "Aquí empieza todo,", "con calma", "</p>", "<p>",
            "Huele a mar y a café", "</p>", "<p>", "Sigue la cafetería", "</p>",
            "</body>", "</html>"]
  },
  6: { // 24 cartas
    semana: "Semana 1 · El Puerto",
    nombre: "Nivel 6 · Partida de cierre",
    frase: "Partida de cierre. Sin prisa, piensa dos jugadas adelante. Yo nomás miro.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La casa", "</title>",
            "</head>", "<body>", "<h1>", "Cimientos puestos", "</h1>", "<p>",
            "Semana 1 completa,", "sin prisa", "</p>", "<p>",
            "Sigue la cafetería", "</p>", "<h1>", "La casa", "</h1>", "<p>",
            "Ya tiene cimientos", "</p>", "</body>", "</html>"]
  }
};

// La orden del nivel, como en los ejercicios: qué te piden armar.
const MISIONES = {
  0: "Arma tu primera página: un título que diga Hola y un párrafo que diga Soy Leo",
  1: "Arma tu primera página completa, con título en la pestaña",
  2: "Arma la página de El Puerto, abre y cierra todo",
  3: "Arma la página y fíjate qué vive en la cabeza y qué en el cuerpo",
  4: "Arma la página de El Puerto, todo lo que se ve va en el cuerpo",
  5: "Arma la página entera de Mi puerto, cimientos, cabeza y cuerpo",
  6: "Partida de cierre: arma la página de La casa, con dos títulos"
};

// ---------- Estado guardado ----------
const CLAVE = "leocell_progreso";
let progreso = JSON.parse(localStorage.getItem(CLAVE) || "{}");
progreso.completados = progreso.completados || [];
progreso.fichas = progreso.fichas || 0;
progreso.tienda = progreso.tienda ||
  { estilo: "clasica", palos: "clasicos", comprados: [], reintentos: 0, cafesEntrevista: 0 };
progreso.objetivo = progreso.objetivo || null;
progreso.racha = progreso.racha || 0;
progreso.ultimoDia = progreso.ultimoDia || "";

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(progreso));
}

// ---------- Referencias al HTML ----------
const $ = id => document.getElementById(id);
const mesa = $("mesa"), zonaLibres = $("libres"), zonaFundaciones = $("fundaciones"),
      frase = $("frase"), leoImg = $("leo-img");

// ---------- Estado de la partida ----------
let nivelActual = 0, orden = [], columnas = [], libres = [],
    puestas = 0, cafes = 0, guia = null, intro = null, introGestos = null, introPaso = 0,
    historial = [], deshizo = false, erroresTipeo = 0;

function leo(gesto, texto) {
  const archivo = gesto === "normal" ? "oficial" : gesto;
  leoImg.src = "img/leo-" + archivo + ".png";
  if (texto) frase.textContent = texto;
}

function repartir(cartas, semilla) {
  const cols = [[], [], [], []];
  const copia = [...cartas].reverse();
  copia.forEach((carta, i) => cols[(i + semilla) % 4].push(carta));
  return cols;
}

function recordar() {
  historial.push(JSON.stringify({ columnas, libres, puestas }));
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
  intro = datos.intro || null;
  introGestos = datos.introGestos || null;
  introPaso = 0;
  columnas = repartir(orden, n);
  libres = [null, null, null, null];
  puestas = 0;
  cafes = 0;
  historial = [];
  deshizo = false;

  $("titulo-nivel").textContent = datos.semana;
  $("nombre-nivel").textContent = datos.nombre;
  $("progreso").textContent = n === 0 ? "Tutorial" : "Nivel " + n + " de 36";
  $("estructura").textContent = ESTRUCTURA;
  cerrarPopup($("popup-tipeo"));
  $("btn-siguiente").hidden = true;
  if (intro) leo(introGestos[0], intro[0]);
  else leo("normal", datos.frase);
  dibujar();
  document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
}

// ---------- Los 4 palos ----------
const TEMAS_PALOS = {
  clasicos: [
    { nombre: "A1", dibujo: "⛵" },
    { nombre: "A2", dibujo: "🦈" },
    { nombre: "A3", dibujo: "🦎" },
    { nombre: "A4", dibujo: "☕" }
  ],
  casa: [
    { nombre: "A1", dibujo: "🏠" },
    { nombre: "A2", dibujo: "🚪" },
    { nombre: "A3", dibujo: "🪟" },
    { nombre: "A4", dibujo: "💡" }
  ],
  puerto: [
    { nombre: "A1", dibujo: "⚓" },
    { nombre: "A2", dibujo: "🐚" },
    { nombre: "A3", dibujo: "🌊" },
    { nombre: "A4", dibujo: "⛵" }
  ]
};
function palosActuales() {
  return TEMAS_PALOS[progreso.tienda.palos] || TEMAS_PALOS.clasicos;
}

const PALO_DE_ETIQUETA = {
  "!doctype": 3,
  html: 0, body: 0,
  head: 1, title: 1,
  h1: 3, p: 3
};
function paloDe(carta) {
  if (!carta.startsWith("<")) return 2;
  const etiqueta = carta.replace(/^<\/?/, "").split(/[\s>]/)[0].toLowerCase();
  return PALO_DE_ETIQUETA[etiqueta] ?? 0;
}

function crearCarta(carta, palo, extra = "", etiqueta = "") {
  const el = document.createElement("div");
  el.className = "carta palo-" + palo + (extra ? " " + extra : "");
  const esquina = document.createElement("span");
  esquina.className = "esquina";
  esquina.textContent = carta;
  const dibujo = document.createElement("span");
  dibujo.className = "dibujo";
  dibujo.textContent = palosActuales()[palo].dibujo;
  const pie = document.createElement("span");
  pie.className = "pie";
  pie.textContent = etiqueta || palosActuales()[palo].nombre;
  const volteada = document.createElement("span");
  volteada.className = "esquina volteada";
  volteada.textContent = carta;
  el.append(esquina, dibujo, pie, volteada);
  return el;
}

function pintarPagina() {
  const tira = $("pagina-tira");
  tira.innerHTML = "";
  orden.slice(0, puestas).forEach(carta => {
    const chip = document.createElement("span");
    chip.className = "chip palo-" + paloDe(carta);
    chip.textContent = carta;
    tira.append(chip);
  });
  if (puestas < orden.length) {
    const hueco = document.createElement("span");
    hueco.className = "chip hueco";
    hueco.textContent = "?";
    tira.append(hueco);
  }
  tira.scrollLeft = tira.scrollWidth;
}

// Qué te piden ahorita, carta por carta. Esto no es café:
// el café te marca dónde está, esto nomás dice qué sigue.
function instruccionSiguiente() {
  if (puestas >= orden.length) return "// Listo, página completa";
  const carta = orden[puestas];
  const antes = orden[puestas - 1] || "";
  if (!carta.startsWith("<")) {
    if (antes === "<title>") return '// Ahora: el texto del título, "' + carta + '"';
    if (antes === "<h1>") return '// Ahora: el texto del título grande, "' + carta + '"';
    return '// Ahora: el texto, "' + carta + '"';
  }
  const que = {
    "<!DOCTYPE html>": "declara que esto es HTML",
    "<html>": "abre la página",
    "<head>": "abre la cabeza, lo que no se ve",
    "<title>": "abre el título de la pestaña",
    "</title>": "cierra el título de la pestaña",
    "</head>": "cierra la cabeza",
    "<body>": "abre el cuerpo, lo que sí se ve",
    "<h1>": "abre el título grande",
    "</h1>": "cierra el título grande",
    "<p>": "abre un párrafo",
    "</p>": "cierra el párrafo",
    "</body>": "cierra el cuerpo",
    "</html>": "cierra la página"
  }[carta] || "pon la que sigue";
  return "// Ahora: " + que;
}

function pintarMision() {
  $("mision").textContent = "🎯 Misión: " + (MISIONES[nivelActual] || "");
  $("ahora").textContent = instruccionSiguiente();
}

function pintarVista(armado, destino) {
  const titulo = armado.match(/<title>\s*([^<]*)/);
  const hayCuerpo = /<body>/.test(armado) && /<h1>|<p>/.test(armado);
  if (!hayCuerpo) {
    destino.innerHTML =
      "<p>🗂️ Pestaña del navegador: <strong>" +
      (titulo && titulo[1].trim() ? titulo[1].trim() : "(sin título todavía)") +
      "</strong></p>" +
      "<p><em>Esto vive en la cabeza, por eso no se ve en la página. " +
      "Lo que se ve va en el cuerpo.</em></p>";
    return;
  }
  destino.innerHTML = armado;
}

function dibujar() {
  const palos = palosActuales();

  mesa.innerHTML = "";
  columnas.forEach((col, i) => {
    const d = document.createElement("div");
    d.className = "columna";
    d.style.height = col.length
      ? "calc(var(--carta-alto) + " + (col.length - 1) + " * var(--encime))"
      : "var(--carta-alto)";
    col.forEach((carta, j) => {
      const esTope = j === col.length - 1;
      const el = crearCarta(carta, paloDe(carta), esTope ? "" : "tapada");
      el.style.top = "calc(" + j + " * var(--encime))";
      if (esTope) el.onclick = () => tocarColumna(i);
      d.append(el);
    });
    mesa.append(d);
  });

  zonaLibres.innerHTML = "";
  libres.forEach((carta, i) => {
    if (carta) {
      const el = crearCarta(carta, paloDe(carta));
      el.onclick = () => tocarLibre(i);
      zonaLibres.append(el);
    } else {
      const el = document.createElement("div");
      el.className = "celda";
      el.textContent = "libre";
      zonaLibres.append(el);
    }
  });

  zonaFundaciones.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    let ultima = null, cuantas = 0;
    for (let k = 0; k < puestas; k++) {
      if (paloDe(orden[k]) === i) { ultima = orden[k]; cuantas++; }
    }
    if (ultima) {
      zonaFundaciones.append(
        crearCarta(ultima, i, "puesta", palos[i].nombre + " · " + cuantas));
    } else {
      const el = document.createElement("div");
      el.className = "casilla fundacion palo-" + i;
      el.textContent = palos[i].dibujo;
      zonaFundaciones.append(el);
    }
  }

  $("fichas-saldo").textContent = "🁢 " + progreso.fichas;
  document.body.dataset.estilo = progreso.tienda.estilo;
  pintarMapa();
  pintarEntrevista();
  pintarObjetivo();
  pintarPagina();
  pintarMision();
}

function colocar() {
  puestas++;
  registrarObjetivo("colocar");
  if (deshizo) { registrarObjetivo("deshacer"); deshizo = false; }
  if (guia && guia[puestas]) {
    leo(puestas === orden.length ? "feliz" : "normal", guia[puestas]);
    if (puestas === orden.length) abrirTipeo();
  } else if (puestas === orden.length) {
    leo("feliz", "Eso. Todas en su lugar. Ahora la cerramos, tú eliges cómo.");
    abrirTipeo();
  } else {
    leo("normal", "Bien. Mira tu página arriba, ahí está el hueco que sigue.");
  }
  dibujar();
}

function enIntro() {
  return intro && introPaso < intro.length - 1;
}

function tocarColumna(i) {
  if (enIntro()) {
    leo("pensando", "Espérame tantito, déjame terminar de contarte. Pícale al café.");
    return;
  }
  const carta = columnas[i][columnas[i].length - 1];
  if (carta === orden[puestas]) {
    recordar();
    columnas[i].pop();
    colocar();
  } else {
    const hueco = libres.indexOf(null);
    if (hueco >= 0) {
      recordar();
      libres[hueco] = columnas[i].pop();
      leo("normal", guia
        ? "Esa se guardó en una celda libre, arriba a la izquierda, porque todavía no va. No pasa nada, ahí espera, y si te arrepientes, Deshacer."
        : "Guardada en celda libre. Piensa qué toca en el hueco, o pídeme un café.");
      dibujar();
    } else {
      leo("pensando", "Celdas llenas, cuarto down. Esa carta todavía no va, busca la que sigue, o deshaz una jugada.");
    }
  }
}

function tocarLibre(i) {
  if (enIntro()) return;
  if (libres[i] === orden[puestas]) {
    recordar();
    libres[i] = null;
    registrarObjetivo("libre");
    colocar();
  } else {
    leo("pensando", "Esa todavía no. Fíjate en el hueco de tu página, ¿qué toca ahí?");
  }
}

$("btn-deshacer").onclick = () => {
  if (enIntro()) return;
  if (!historial.length) {
    leo("pensando", "No hay nada que deshacer todavía. Mueve una carta primero.");
    return;
  }
  const antes = JSON.parse(historial.pop());
  columnas = antes.columnas;
  libres = antes.libres;
  puestas = antes.puestas;
  deshizo = true;
  cerrarPopup($("popup-tipeo"));
  $("btn-siguiente").hidden = true;
  leo("pensando", "Listo, como si no hubiera pasado. Piénsala con calma.");
  dibujar();
};

$("cafe").onclick = () => {
  if (enIntro()) {
    introPaso++;
    leo(introGestos[introPaso], intro[introPaso]);
    return;
  }
  if (puestas >= orden.length) return;
  cafes++;
  leo("pista", "☕ Ahí está tu café. La que sigue es " + orden[puestas] + ", búscala en la mesa, te la marqué.");
  document.querySelectorAll(".carta").forEach(el => {
    if (el.textContent.includes(orden[puestas])) el.classList.add("pista");
  });
};

// ---------- Popups ----------
function abrirPopup(dialogo) {
  if (!dialogo.open) dialogo.showModal();
}
function cerrarPopup(dialogo) {
  if (dialogo.open) dialogo.close();
}
document.querySelectorAll("[data-cerrar]").forEach(btn => {
  btn.onclick = () => cerrarPopup($(btn.dataset.cerrar));
});
document.querySelectorAll("dialog").forEach(dialogo => {
  dialogo.addEventListener("click", e => {
    if (e.target === dialogo) cerrarPopup(dialogo);
  });
});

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

function consolaMostrar(cual) {
  const esCodigo = cual === "codigo";
  $("consola-input").hidden = !esCodigo;
  $("consola-vista").hidden = esCodigo;
  $("consola-pestana-codigo").classList.toggle("activa", esCodigo);
  $("consola-pestana-vista").classList.toggle("activa", !esCodigo);
  if (!esCodigo) {
    $("consola-vista").srcdoc = $("consola-input").value;
    const codigo = $("consola-input").value.toLowerCase();
    if (codigo.includes("<h1>") && codigo.includes("<p>")) {
      registrarObjetivo("consola");
    }
  }
}
$("consola-pestana-codigo").onclick = () => consolaMostrar("codigo");
$("consola-pestana-vista").onclick = () => consolaMostrar("vista");
$("btn-consola-ver").onclick = () => consolaMostrar("vista");
$("btn-consola-plantilla").onclick = () => {
  $("consola-input").value = PLANTILLA;
  consolaMostrar("codigo");
};
$("btn-mesa-libre").onclick = () => {
  $("consola-input").value = PLANTILLA;
  consolaMostrar("codigo");
  abrirPopup($("popup-consola"));
};

// ---------- Cierre del nivel: Clásica o IA ----------
function objetivoPideIA() {
  const o = progreso.objetivo;
  return o && o.fecha === fechaHoy() && !o.hecho && o.id.startsWith("ia-");
}

function abrirTipeo() {
  $("tipeo-titulo").textContent = "¿Cómo lo cerramos?";
  $("cierre-eleccion").hidden = false;
  $("tipeo-formulario").hidden = true;
  $("ia").hidden = true;
  $("tipeo-logro").hidden = true;
  erroresTipeo = 0;
  const pideIA = objetivoPideIA();
  $("btn-modo-clasica").disabled = pideIA;
  $("cierre-aviso").textContent = pideIA
    ? "🤖 Hoy el objetivo es con la IA, eh. La clásica descansa."
    : "La clásica te enseña a escribirlo. La IA te enseña a revisarlo.";
  abrirPopup($("popup-tipeo"));
}

function completarNivel(modo, errores) {
  const ganadas = Math.max(1, 6 - cafes - errores);
  progreso.fichas += ganadas;
  if (!progreso.completados.includes(nivelActual)) {
    progreso.completados.push(nivelActual);
  }
  guardar();
  $("tipeo-titulo").textContent = "¡Mira lo que hiciste!";
  $("cierre-eleccion").hidden = true;
  $("tipeo-formulario").hidden = true;
  $("ia").hidden = true;
  $("tipeo-logro").hidden = false;
  pintarVista(orden.join("\n"), $("tipeo-pagina"));
  $("tipeo-fichas").textContent =
    "🁢 +" + ganadas + " fichas" +
    (cafes === 0 && errores === 0 ? ", limpio, sin café y sin errores. Así me gusta." : ".");
  $("btn-tipeo-siguiente").textContent = NIVELES[nivelActual + 1]
    ? "Siguiente nivel →" : "Volver al mapa 🗺";
  leo("feliz", nivelActual === 0
    ? "¡Eso! Tutorial completo. Ahí está tu página, mírala bien."
    : modo === "ia"
      ? "¿Ves? La IA propone y tú dispones. Esa página quedó bien porque la revisaste."
      : "¿Ves? Sí podías. Esa página la hiciste tú.");
  if (cafes <= 1) registrarObjetivo("sin-cafe");
  if (!errores) registrarObjetivo("tipeo");
  if (modo === "ia" && !errores) registrarObjetivo("ia-perfecto");
  $("btn-siguiente").hidden = false;
  pintarCasa();
  dibujar();
}

$("btn-tipeo-siguiente").onclick = () => {
  cerrarPopup($("popup-tipeo"));
  if (NIVELES[nivelActual + 1]) {
    cargarNivel(nivelActual + 1);
  } else {
    document.getElementById("mapa").scrollIntoView({ behavior: "smooth" });
  }
};

// ---------- Modo Clásica ----------
$("btn-modo-clasica").onclick = () => {
  $("tipeo-titulo").textContent = "Ahora tú, sin copiar";
  $("cierre-eleccion").hidden = true;
  $("tipeo-formulario").hidden = false;
  const meta = $("tipeo-meta");
  meta.innerHTML = "";
  orden.forEach((carta, i) => {
    const span = document.createElement("span");
    span.className = "meta-carta";
    span.textContent = carta;
    meta.append(span);
    if (i < orden.length - 1) meta.append("\n");
  });
  $("tipeo-input").value = "";
  tipeoAnterior = "";
  $("tipeo-resultado").textContent = "";
  pintarVista("", $("tipeo-vista"));
  $("tipeo-input").focus();
};

function normalizar(texto) {
  return texto.replace(/\s+/g, " ").trim().toLowerCase();
}

let tipeoAnterior = "";
const tipeoInput = $("tipeo-input");

function reganar() {
  $("tipeo-resultado").textContent =
    "☕ Eh, eh. Eso es copiar, y copiar no es aprender. Con tus deditos.";
}
tipeoInput.addEventListener("paste", e => { e.preventDefault(); reganar(); });
tipeoInput.addEventListener("drop", e => { e.preventDefault(); reganar(); });
tipeoInput.addEventListener("contextmenu", e => e.preventDefault());
tipeoInput.addEventListener("beforeinput", e => {
  if (e.inputType === "insertFromPaste" || e.inputType === "insertFromDrop") {
    e.preventDefault();
    reganar();
  }
});
tipeoInput.addEventListener("input", () => {
  if (tipeoInput.value.length - tipeoAnterior.length > 3) {
    tipeoInput.value = tipeoAnterior;
    reganar();
    return;
  }
  tipeoAnterior = tipeoInput.value;
  pintarVista(tipeoInput.value, $("tipeo-vista"));
});
$("tipeo-meta").addEventListener("copy", e => e.preventDefault());
$("tipeo-meta").addEventListener("contextmenu", e => e.preventDefault());

$("btn-revisar").onclick = () => {
  const escrito = normalizar($("tipeo-input").value);
  const meta = normalizar(orden.join("\n"));
  if (escrito === meta) {
    completarNivel("clasica", erroresTipeo);
    return;
  }
  erroresTipeo++;
  // Carta por carta, da igual si va en renglones o todo junto.
  const cartas = ($("tipeo-input").value.match(/<[^>]+>|[^<]+/g) || [])
    .map(c => c.trim()).filter(c => c);
  let cual = -1;
  for (let i = 0; i < Math.max(cartas.length, orden.length); i++) {
    if (normalizar(cartas[i] || "") !== normalizar(orden[i] || "")) {
      cual = i;
      break;
    }
  }
  const donde = cual === 0 ? "La primera carta"
    : cual === orden.length - 1 ? "La última carta"
    : "La carta " + (cual + 1);
  leo("pensando", "Casi. " + donde + ", fíjate bien cómo va. Todo lo que abre, cierra.");
  $("tipeo-resultado").textContent =
    "Todavía no. " + donde + " quedó distinta a la meta.";
  document.querySelectorAll(".meta-carta").forEach((span, i) => {
    span.classList.toggle("error", i === cual);
    if (i === cual) span.scrollIntoView({ block: "center", behavior: "smooth" });
  });
};

// ---------- Modo IA ----------
let ia = null;

function barajar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function rondaIA(conError) {
  const cartas = [...orden];
  if (!conError) return { cartas, indiceError: -1 };
  const candidatas = cartas
    .map((carta, i) => i)
    .filter(i => /^<\/?[a-z]/.test(cartas[i]));
  const i = candidatas[Math.floor(Math.random() * candidatas.length)];
  const original = cartas[i];
  let mala;
  if (original.startsWith("</")) mala = "<" + original.slice(2);
  else if (original.startsWith("<")) mala = "</" + original.slice(1);
  if (mala === original || cartas.filter(c => c === mala).length > 1) {
    const otras = [...new Set(orden)].filter(c => c !== original);
    mala = otras[Math.floor(Math.random() * otras.length)];
  }
  cartas[i] = mala;
  return { cartas, indiceError: i };
}

$("btn-modo-ia").onclick = () => {
  $("tipeo-titulo").textContent = "🤖 Revisa a la IA";
  $("cierre-eleccion").hidden = true;
  $("ia").hidden = false;
  ia = { ronda: 0, errores: 0, plan: barajar([true, true, false]) };
  siguienteRondaIA();
};

function siguienteRondaIA() {
  const { cartas, indiceError } = rondaIA(ia.plan[ia.ronda]);
  ia.cartas = cartas;
  ia.indiceError = indiceError;
  ia.fase = "juzgar";
  $("ia-ronda").textContent = "Ronda " + (ia.ronda + 1) + " de 3";
  $("ia-frase").textContent = "La IA dice que ya quedó. ¿Está bien o algo está mal?";
  $("ia-resultado").textContent = "";
  $("ia-botones").hidden = false;
  $("ia-correcciones").hidden = true;
  pintarCartasIA();
}

function pintarCartasIA() {
  const zona = $("ia-cartas");
  zona.innerHTML = "";
  ia.cartas.forEach((carta, i) => {
    const el = document.createElement("button");
    el.className = "ia-carta" + (ia.corregida === i ? " corregida" : "");
    el.textContent = carta;
    el.onclick = () => tocarCartaIA(i);
    zona.append(el);
  });
}

function pasarRondaIA(mensaje) {
  $("ia-resultado").textContent = mensaje;
  $("ia-botones").hidden = true;
  $("ia-correcciones").hidden = true;
  ia.fase = "pausa";
  setTimeout(() => {
    ia.ronda++;
    ia.corregida = -1;
    if (ia.ronda >= 3) completarNivel("ia", ia.errores);
    else siguienteRondaIA();
  }, 1400);
}

$("btn-ia-bien").onclick = () => {
  if (ia.fase !== "juzgar") return;
  if (ia.indiceError === -1) {
    pasarRondaIA("✅ Bien visto. Esa sí estaba bien, la IA a veces acierta.");
  } else {
    ia.errores++;
    ia.fase = "buscar";
    $("ia-botones").hidden = true;
    $("ia-frase").textContent = "Mmm, algo huele mal ahí. Toca la carta que está mal.";
    $("ia-resultado").textContent = "☕ Revísala con calma, carta por carta.";
  }
};

$("btn-ia-mal").onclick = () => {
  if (ia.fase !== "juzgar") return;
  if (ia.indiceError === -1) {
    ia.errores++;
    $("ia-resultado").textContent =
      "☕ Esa estaba bien, campeón. No todo lo de la IA está mal. Fíjate otra vez y dime.";
  } else {
    ia.fase = "buscar";
    $("ia-botones").hidden = true;
    $("ia-frase").textContent = "Eso. Ahora toca la carta que está mal.";
    $("ia-resultado").textContent = "";
  }
};

function tocarCartaIA(i) {
  if (ia.fase !== "buscar") return;
  if (i !== ia.indiceError) {
    ia.errores++;
    $("ia-resultado").textContent =
      "Esa está bien, déjala. Busca la que no cuadra con lo que abre y cierra.";
    return;
  }
  ia.fase = "corregir";
  $("ia-frase").textContent = "¡Esa mera! ¿Con qué carta se corrige?";
  $("ia-resultado").textContent = "";
  const correcta = orden[ia.indiceError];
  const distractores = barajar([...new Set(orden)].filter(c => c !== correcta))
    .slice(0, 2);
  const zona = $("ia-opciones");
  zona.innerHTML = "";
  barajar([correcta, ...distractores]).forEach(opcion => {
    const btn = document.createElement("button");
    btn.className = "ia-carta";
    btn.textContent = opcion;
    btn.onclick = () => {
      if (ia.fase !== "corregir") return;
      if (opcion !== correcta) {
        ia.errores++;
        $("ia-resultado").textContent =
          "Esa no. Piensa qué se abrió antes y qué toca cerrar.";
        return;
      }
      ia.cartas[ia.indiceError] = correcta;
      ia.corregida = ia.indiceError;
      pintarCartasIA();
      registrarObjetivo("ia-cacha");
      pasarRondaIA("✅ ¡Cachada y corregida! Así se trabaja con la IA.");
    };
    zona.append(btn);
  });
  $("ia-correcciones").hidden = false;
}

// ---------- Centro Electrónico ----------
const CATALOGO = {
  estilos: [
    { id: "clasica",   nombre: "🎴 De fábrica",              precio: 0 },
    { id: "cafeteria", nombre: "☕ Carcasa Cafetería",       precio: 30 },
    { id: "carro",     nombre: "🚗 Carcasa Carro Rojo",      precio: 40 },
    { id: "dorada",    nombre: "✨ Carcasa Dorada, edición especial", precio: 80 }
  ],
  palos: [
    { id: "clasicos", nombre: "⛵🦈🦎☕ Palos de Leo",  precio: 0 },
    { id: "casa",     nombre: "🏠 Señal de la casa",   precio: 25 },
    { id: "puerto",   nombre: "⚓ Señal del puerto",   precio: 25 }
  ],
  reintentos: [
    { id: "reintento", nombre: "🛡️ Garantía extendida del objetivo", precio: 15 },
    { id: "cafe-entrevista", nombre: "🔋 Pila extra para la entrevista", precio: 20 }
  ]
};

function pintarTienda() {
  $("tienda-saldo").textContent = "🁢 " + progreso.fichas + " fichas" +
    " · 🛡️ " + progreso.tienda.reintentos +
    " · 🔋 " + progreso.tienda.cafesEntrevista;

  const pintar = (zona, lista, tipo) => {
    zona.innerHTML = "";
    lista.forEach(item => {
      const fila = document.createElement("div");
      fila.className = "tienda-item";
      const nombre = document.createElement("span");
      nombre.textContent = item.nombre;
      const btn = document.createElement("button");
      const esReintento = tipo === "reintentos";
      const comprado = item.precio === 0 ||
        progreso.tienda.comprados.includes(item.id);
      const puesto = !esReintento &&
        progreso.tienda[tipo === "estilos" ? "estilo" : "palos"] === item.id;

      if (puesto) { btn.textContent = "Instalado ✓"; btn.disabled = true; }
      else if (comprado && !esReintento) btn.textContent = "Instálamelo";
      else btn.textContent = "🁢 " + item.precio;

      btn.onclick = () => {
        if (!comprado || esReintento) {
          if (progreso.fichas < item.precio) {
            $("tienda-frase").textContent =
              "No te alcanza, campeón. Aquí no fiamos... y mira que a ti sí te conozco. Termina un nivel y regresas.";
            return;
          }
          progreso.fichas -= item.precio;
          if (item.id === "reintento") progreso.tienda.reintentos++;
          else if (item.id === "cafe-entrevista") progreso.tienda.cafesEntrevista++;
          else progreso.tienda.comprados.push(item.id);
          $("tienda-frase").textContent =
            "Vendido. Te lo pruebo aquí mismo, como debe ser.";
        }
        if (!esReintento) {
          progreso.tienda[tipo === "estilos" ? "estilo" : "palos"] = item.id;
        }
        guardar();
        pintarTienda();
        dibujar();
      };
      fila.append(nombre, btn);
      zona.append(fila);
    });
  };

  pintar($("tienda-estilos"), CATALOGO.estilos, "estilos");
  pintar($("tienda-palos"), CATALOGO.palos, "palos");
  pintar($("tienda-reintentos"), CATALOGO.reintentos, "reintentos");
}

$("fichas").onclick = () => {
  registrarObjetivo("tienda");
  $("tienda-frase").textContent =
    "Pásale, pásale. Este es mi Centro Electrónico, aquí empezó todo. ¿Qué andas buscando?";
  pintarTienda();
  abrirPopup($("popup-tienda"));
};

// ---------- Objetivo del día ----------
const OBJETIVOS = [
  { id: "colocar",  texto: "Coloca 8 cartas en los ases", meta: 8, nivel: 5 },
  { id: "sin-cafe", texto: "Termina un nivel con 1 café o menos", meta: 1, nivel: 2 },
  { id: "libre",    texto: "Guarda una carta en libre y luego sácala", meta: 1, nivel: 4 },
  { id: "deshacer", texto: "Deshaz una jugada y luego acierta", meta: 1, nivel: 4 },
  { id: "tipeo",    texto: "Cierra un nivel sin equivocarte", meta: 1, nivel: 3 },
  { id: "tienda",   texto: "Visita el Centro Electrónico", meta: 1, nivel: 1 },
  { id: "consola",  texto: "En Mesa Libre, pon un título y un párrafo", meta: 1, nivel: 1 },
  { id: "ia-cacha", texto: "🤖 Cacha el error de la IA", meta: 1, nivel: 4 },
  { id: "ia-perfecto", texto: "🤖 Cierra un nivel en modo IA sin fallar", meta: 1, nivel: 4 }
];

function fechaDe(d) {
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function fechaHoy() {
  return fechaDe(new Date());
}
function objetivoDeHoy() {
  const h = new Date();
  const semilla = h.getFullYear() * 372 + (h.getMonth() + 1) * 31 + h.getDate();
  return OBJETIVOS[semilla % OBJETIVOS.length];
}

function pintarObjetivo() {
  const o = progreso.objetivo;
  $("btn-partida-dia").textContent =
    o && o.fecha === fechaHoy() && o.hecho
      ? "✅ Partida hecha" : "📅 Partida del Día";
  const datos = o && o.fecha === fechaHoy()
    ? OBJETIVOS.find(x => x.id === o.id) : null;
  $("objetivo-mini").textContent = !datos ? ""
    : o.hecho ? "✅ Objetivo diario realizado"
    : "🎯 Hoy: " + datos.texto + " (" + o.avance + "/" + datos.meta + ")" +
      (progreso.racha > 1 ? " · 🔥 " + progreso.racha + " días" : "");
}

function registrarObjetivo(id, cantidad = 1) {
  const o = progreso.objetivo;
  if (!o || o.hecho || o.fecha !== fechaHoy() || o.id !== id) return;
  o.avance += cantidad;
  const datos = OBJETIVOS.find(x => x.id === o.id);
  if (datos && o.avance >= datos.meta) {
    o.hecho = true;
    progreso.fichas += 5;
    const fechaAyer = fechaDe(new Date(Date.now() - 86400000));
    progreso.racha = progreso.ultimoDia === fechaAyer
      ? progreso.racha + 1 : 1;
    progreso.ultimoDia = fechaHoy();
    leo("feliz", "¡Partida del día hecha! +5 fichas. Mañana hay otra, no faltes.");
  }
  guardar();
  pintarObjetivo();
  $("fichas-saldo").textContent = "🁢 " + progreso.fichas;
}

// ---------- Entrevista ----------
function entrevistaDesbloqueada() {
  return progreso.completados.includes(18) || nivelActual >= 19;
}
function pintarEntrevista() {
  const btn = $("btn-entrevista");
  const libre = entrevistaDesbloqueada();
  btn.disabled = !libre;
  btn.textContent = libre ? "🎤 Entrevista" : "🔒 🎤 Entrevista";
}
$("btn-entrevista").onclick = () => {
  leo("normal", "Siéntate derecho. La entrevista viene en camino, estoy preparando las preguntas.");
  document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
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
$("btn-tutorial").onclick = () => cargarNivel(0);
$("btn-historia").onclick = () => {
  const siguiente = [0,1,2,3,4,5,6].find(n => !progreso.completados.includes(n)) || 1;
  cargarNivel(siguiente);
};
$("btn-partida-dia").onclick = () => {
  const datos = objetivoDeHoy();
  if (!progreso.objetivo || progreso.objetivo.fecha !== fechaHoy()) {
    progreso.objetivo = { fecha: fechaHoy(), id: datos.id, avance: 0, hecho: false };
    guardar();
  }
  if (progreso.objetivo.hecho) {
    pintarObjetivo();
    leo("normal", "La partida de hoy ya la hiciste, campeón. Vuelve mañana y hay otra. Si quieres seguir jugando, ahí está Historia.");
    document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
    return;
  }
  cargarNivel(datos.nivel);
  pintarObjetivo();
  leo("normal", "Hoy nomás te pido esto: " + datos.texto.toLowerCase() +
    ". No tienes que terminar la partida.");
};

// ---------- Arranque ----------
pintarCasa();
cargarNivel(progreso.completados.length ? 1 : 0);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
