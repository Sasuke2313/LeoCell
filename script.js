"use strict";
const ESTRUCTURA = "<!DOCTYPE html> → <html> → <head> → <title> → </head> → <body> → contenido → </body> → </html>";
// ---------- Los niveles ----------
const NIVELES = {
  0: {
    semana: "Tutorial",
    nombre: "Nivel 0 · Así se juega",
    frase: "¡Hola! Soy Leo. Yo te voy a enseñar a hacer páginas web, pero a mi manera: jugando cartas, como el FreeCell.",
    intro: [
      "¡Hola! Soy Leo. Yo te voy a enseñar a hacer páginas web, pero a mi manera: jugando cartas, como el FreeCell. Sin prisa y sin miedo, aquí nadie se enoja si te equivocas. Pícale a «Organízame un café» y te sigo contando.",
      "Eso. Ese botón es mi favorito: cada que me pides un café, te doy una pista: te digo qué carta mover y a dónde, y te la marco con un marquito amarillo. Úsalo cuando te atores, nomás que entre menos cafés, más fichas ganas. Pícale otra vez.",
      "Mira la mesa: abajo hay 8 cartas repartidas en 4 columnas, como en el FreeCell. Los gestos son estos: un tap marca la carta, y si hay una columna vacía, el tap la manda para allá. El doble tap es el que hace: si es la que sigue, sube a los ases, y si no, se guarda en una celda libre. Otro café y seguimos.",
      "Arriba a la derecha están los ases, A1, A2, A3 y A4, cada uno con su dibujo: el barco, el tiburón, el camaleón y el café. Cada carta tiene su palo fijo: la estructura es del barco, la cabeza del tiburón, el texto del camaleón y el contenido del café. Pero colores hay dos nomás, como en el FreeCell: el barco y el camaleón azules, el tiburón y el café dorados. Azul sobre dorado, dorado sobre azul, así se arman las escaleras. Y arriba a la izquierda están las celdas libres. Otro cafecito.",
      "Fíjate arriba de la mesa: ahí está la estructura de toda página, siempre a la vista. DOCTYPE, html, head con su title, body con el contenido, y se cierra todo. Como un esqueleto: si te pierdes, mira ahí y sabes qué sigue. Y en la caja que dice Tu página se va formando lo que llevas, con un hueco donde va la que sigue. Otro café.",
      "Y cuando termines un nivel, ahí mismo te enseño tu página ya hecha, para que veas lo que armaste. Eso es lo bonito: juegas y la página aparece. Otro cafecito.",
      "Ah, y si mueves una carta y te arrepientes, abajo está el botón Deshacer. Regresa la última jugada, sin castigo. En el FreeCell de verdad no se puede, pero aquí estamos aprendiendo. Último café y a jugar.",
      "Listo, a jugar. La primera carta es <body>, del barco azul, las A1, que es donde vive todo lo que se ve en la página. Búscala y dale doble tap para que suba. Y si no la ves, ya sabes: pídeme un café."
    ],
    introGestos: ["feliz", "pensando", "pensando", "pensando", "pensando", "pensando", "pensando", "normal"],
    orden: ["<body>", "<h1>", "Hola", "</h1>", "<p>", "Soy Leo", "</p>", "</body>"],
    guia: [
      null,
      "¿Viste? Subió a la A1, la del barco. Ahora fíjate: el <h1> está tapado por Hola y por </h1>. Hay que hacer una escalera. Marca </h1> y ponlo sobre </body>, que es azul. Luego Hola, azul, sobre </p>, dorado. Ahí se destapa el <h1>: doble tap y sube.",
      "Esa cayó en la A4, la del café. Ahora Hola quedó arriba de su columna: doble tap y sube a la A3, la del camaleón. Todo el texto es del camaleón, ese soy yo.",
      "A3. Y el </h1> quedó arriba de </body>: doble tap y cierra el título en la A4. Regla de oro: todo lo que abre, cierra, y el cierre es del mismo palo que su pareja.",
      "Encima de la A4, con su pareja. Sigue <p>, del café también, pero está tapado por Soy Leo y por </p>. Marca </p> y guárdalo con doble tap en una celda libre, o ponlo sobre una azul. Ahí se destapa el <p>.",
      "Otra del café a la A4. Ahora el texto del párrafo: Soy Leo, del camaleón azul. Doble tap.",
      "Bien, a la A3 con los demás textos. Cierra el párrafo con </p>, la del café, doble tap donde lo hayas guardado.",
      "Y la última, del barco, cierra todo lo que abrimos: </body>. Doble tap.",
      "¿Viste? Ya sabes jugar, y ya hiciste escaleras. Ahora la cerramos, tú eliges cómo, y al final te enseño tu página armada."
    ]
  },
  1: { semana: "Semana 1 · El Puerto", nombre: "Nivel 1 · La primera carta",
    frase: "Toda página empieza con la misma carta. Mira la estructura arriba de la mesa y piensa dónde estacionar cada paquete.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Mi página", "</title>", "</head>", "<body>", "<h1>", "Hola", "</h1>", "<p>", "Soy Leo,", "el camaleón", "</p>", "<p>", "De blanco", "</p>", "<h2>", "Mi puerto", "</h2>", "<p>", "Aquí empieza todo", "</p>", "</body>", "</html>"] },
  2: { semana: "Semana 1 · El Puerto", nombre: "Nivel 2 · Abre y cierra",
    frase: "Todo lo que abre, cierra. Como las puertas de una casa: primero entras, al final sales.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Abre y cierra", "</title>", "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>", "Ya llegué", "al puerto", "</p>", "<p>", "Huele a mar", "</p>", "<h2>", "Abre y cierra", "</h2>", "<p>", "Como una puerta", "</p>", "</body>", "</html>"] },
  3: { semana: "Semana 1 · El Puerto", nombre: "Nivel 3 · La cabeza",
    frase: "La cabeza no se ve en la página, pero ahí vive el título, el que sale en la pestaña.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "LeoCell", "</title>", "</head>", "<body>", "<h1>", "La cabeza", "</h1>", "<p>", "El título vive", "en la pestaña", "</p>", "<p>", "Esto sí se ve", "</p>", "<h2>", "La pestaña", "</h2>", "<p>", "Y esto también", "</p>", "</body>", "</html>"] },
  4: { semana: "Semana 1 · El Puerto", nombre: "Nivel 4 · El cuerpo",
    frase: "El cuerpo es lo que la gente sí ve. Ahí va todo lo que quieres mostrar.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El cuerpo", "</title>", "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>", "Huele a mar", "y a café", "</p>", "<p>", "Los barcos van y vienen", "</p>", "<h2>", "El cuerpo", "</h2>", "<p>", "Todo se ve aquí", "</p>", "</body>", "</html>"] },
  5: { semana: "Semana 1 · El Puerto", nombre: "Nivel 5 · Tu primera página completa",
    frase: "Ahora sí, la página entera. Cimientos, cabeza y cuerpo, en orden.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Mi puerto", "</title>", "</head>", "<body>", "<h1>", "El Puerto", "</h1>", "<p>", "Aquí empieza todo,", "con calma", "</p>", "<p>", "Huele a mar y a café", "</p>", "<h2>", "Mi puerto", "</h2>", "<p>", "Sigue la cafetería", "</p>", "</body>", "</html>"] },
  6: { semana: "Semana 1 · El Puerto", nombre: "Nivel 6 · Partida de cierre",
    frase: "Partida de cierre. Sin prisa, piensa dos jugadas adelante. Yo nomás miro.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La casa", "</title>", "</head>", "<body>", "<h1>", "Cimientos", "</h1>", "<p>", "Semana 1 completa,", "sin prisa", "</p>", "<p>", "Sigue la cafetería", "</p>", "<h2>", "La casa", "</h2>", "<p>", "Ya tiene cimientos", "</p>", "</body>", "</html>"] },
  7: { semana: "Semana 2 · La Cafetería", nombre: "Nivel 7 · Títulos grandes y chicos",
    frase: "El h1 es el nombre del lugar. El h2, las secciones. El h3, lo que va adentro de cada sección.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La Cafetería", "</title>", "</head>", "<body>", "<h1>", "La Cafetería", "</h1>", "<h2>", "Cafés", "</h2>", "<h3>", "De la casa", "</h3>", "<p>", "Recién hecho", "</p>", "<p>", "Huele", "a canela", "</p>", "</body>", "</html>"] },
  8: { semana: "Semana 2 · La Cafetería", nombre: "Nivel 8 · Párrafos",
    frase: "Cada idea en su párrafo. Si todo va junto, nadie lo lee.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La Cafetería", "</title>", "</head>", "<body>", "<h1>", "La Cafetería", "</h1>", "<p>", "Abre temprano", "con café", "</p>", "<p>", "Cierra tarde", "</p>", "<p>", "Hay café lechero", "</p>", "<p>", "Y pan de dulce", "</p>", "</body>", "</html>"] },
  9: { semana: "Semana 2 · La Cafetería", nombre: "Nivel 9 · Énfasis",
    frase: "Strong es decirlo fuerte. Em es decirlo con intención. Los dos van adentro del párrafo.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Énfasis", "</title>", "</head>", "<body>", "<h1>", "La Cafetería", "</h1>", "<p>", "El café", "<strong>", "lechero", "</strong>", "</p>", "<p>", "Sabe", "<em>", "a Veracruz", "</em>", "con calma", "</p>", "</body>", "</html>"] },
  10: { semana: "Semana 2 · La Cafetería", nombre: "Nivel 10 · Saltos y líneas",
    frase: "Br salta de renglón y hr dibuja una línea. Esos dos no cierran, son de una sola pieza.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Saltos y líneas", "</title>", "</head>", "<body>", "<h1>", "La Cafetería", "</h1>", "<p>", "Primera línea", "</p>", "<br>", "<p>", "Segunda línea", "</p>", "<hr>", "<p>", "Abajo de la línea", "café y pan", "</p>", "<br>", "</body>", "</html>"] },
  11: { semana: "Semana 2 · La Cafetería", nombre: "Nivel 11 · Citas y texto chico",
    frase: "Blockquote es lo que dijo alguien más. Small es la letra chica, la que casi nadie lee.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Citas", "</title>", "</head>", "<body>", "<h1>", "La Cafetería", "</h1>", "<blockquote>", "<p>", "El café se toma", "con calma", "</p>", "</blockquote>", "<p>", "Precio", "<small>", "con propina", "</small>", "desde siempre", "</p>", "</body>", "</html>"] },
  12: { semana: "Semana 2 · La Cafetería", nombre: "Nivel 12 · Partida de cierre",
    frase: "El menú completo de la cafetería. Muros levantados si lo cierras.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Menú", "</title>", "</head>", "<body>", "<h1>", "Menú", "</h1>", "<p>", "Lechero", "<strong>", "de la casa", "</strong>", "</p>", "<p>", "Concha", "<em>", "recién hecha", "</em>", "</p>", "<hr>", "</body>", "</html>"] },
  13: { semana: "Semana 3 · El Carro Rojo", nombre: "Nivel 13 · Tu primer enlace",
    frase: "La a es una puerta y href dice a dónde lleva. Sin href, la puerta no abre a ningún lado.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El Carro Rojo", "</title>", "</head>", "<body>", "<h1>", "El Carro Rojo", "</h1>", "<p>", "Salimos del puerto", "</p>", "<p>", "Mira", "<a href=\"https://example.com\">", "esta página", "</a>", "</p>", "<p>", "Es la primera puerta", "</p>", "<h2>", "La ruta", "</h2>", "<p>", "Sigue", "<a href=\"https://example.org\">", "por aquí", "</a>", "</p>", "<p>", "El carro es rojo", "con azul", "</p>", "<p>", "La ruta sigue", "con calma", "</p>", "<p>", "Parada y café", "con calma", "</p>", "<hr>", "<br>", "</body>", "</html>"] },
  14: { semana: "Semana 3 · El Carro Rojo", nombre: "Nivel 14 · Enlace a otra página tuya",
    frase: "Si la página es tuya, no necesitas la dirección completa, nomás su nombre de archivo.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El Carro Rojo", "</title>", "</head>", "<body>", "<h1>", "El Carro Rojo", "</h1>", "<p>", "Ve a", "<a href=\"menu.html\">", "el menú", "</a>", "</p>", "<p>", "Vuelve a", "<a href=\"index.html\">", "la casa", "</a>", "</p>", "<p>", "Cada página", "es una parada", "</p>", "<p>", "Y esta es", "<a href=\"puerto.html\">", "el puerto", "</a>", "</p>", "<p>", "Sin salir", "del sitio", "</p>", "<p>", "El carro es rojo", "con azul", "</p>", "<p>", "La ruta sigue", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  15: { semana: "Semana 3 · El Carro Rojo", nombre: "Nivel 15 · Abrir en otra pestaña",
    frase: "Target blank abre la puerta sin cerrar la tuya. Úsalo cuando mandas a la gente a otro sitio.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Otra pestaña", "</title>", "</head>", "<body>", "<h1>", "El Carro Rojo", "</h1>", "<p>", "Abre", "<a href=\"https://example.com\" target=\"_blank\">", "en otra pestaña", "</a>", "</p>", "<p>", "Sin perder esta", "</p>", "<h2>", "Otra ventana", "</h2>", "<p>", "También", "<a href=\"https://example.org\">", "esta", "</a>", "</p>", "<p>", "Y regresas", "cuando quieras", "</p>", "<p>", "El carro es rojo", "con azul", "</p>", "<p>", "La ruta sigue", "con calma", "</p>", "<p>", "Parada y café", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  16: { semana: "Semana 3 · El Carro Rojo", nombre: "Nivel 16 · Enlace a una parte de la misma página",
    frase: "El id es el nombre de una parada y el # es decir: llévame ahí mismo, sin salir.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La misma página", "</title>", "</head>", "<body>", "<h1>", "El Carro Rojo", "</h1>", "<h2 id=\"menu\">", "El menú", "</h2>", "<p>", "Aquí está", "el menú", "</p>", "<p>", "Salta a", "<a href=\"#menu\">", "el menú", "</a>", "</p>", "<h2>", "El viaje", "</h2>", "<p>", "Sin salir", "de la página", "</p>", "<p>", "Y regresa a", "<a href=\"#menu\">", "arriba", "</a>", "</p>", "<p>", "El carro es rojo", "con azul", "</p>", "<p>", "La ruta sigue", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  17: { semana: "Semana 3 · El Carro Rojo", nombre: "Nivel 17 · Enlaces de correo y teléfono",
    frase: "Mailto abre el correo y tel marca el número. En el celular eso se siente como magia.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Contacto", "</title>", "</head>", "<body>", "<h1>", "El Carro Rojo", "</h1>", "<p>", "Escríbeme a", "<a href=\"mailto:leo@leocell.mx\">", "mi correo", "</a>", "</p>", "<p>", "O llámame al", "<a href=\"tel:+522281234567\">", "228 123 4567", "</a>", "</p>", "<h2>", "Contacto", "</h2>", "<p>", "Leo contesta con café", "</p>", "<p>", "También por", "<a href=\"mailto:hola@leocell.mx\">", "aquí", "</a>", "</p>", "<p>", "Con calma", "</p>", "<p>", "El carro es rojo", "con azul", "</p>", "<p>", "La ruta sigue", "con calma", "</p>", "</body>", "</html>"] },
  18: { semana: "Semana 3 · El Carro Rojo", nombre: "Nivel 18 · Partida de cierre",
    frase: "Un viaje con paradas enlazadas. Si lo cierras, la puerta de la casa queda puesta.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El viaje", "</title>", "</head>", "<body>", "<h1>", "El viaje", "</h1>", "<p>", "Salimos de", "<a href=\"puerto.html\">", "El Puerto", "</a>", "</p>", "<p>", "Paramos en", "<a href=\"menu.html\">", "La Cafetería", "</a>", "</p>", "<p>", "Y seguimos", "<a href=\"https://example.com\" target=\"_blank\">", "en otra pestaña", "</a>", "</p>", "<h2>", "Contacto", "</h2>", "<p>", "Escríbeme a", "<a href=\"mailto:leo@leocell.mx\">", "mi correo", "</a>", "</p>", "<p>", "Puerta", "armada", "</p>", "<p>", "El carro es rojo", "con azul", "</p>", "</body>", "</html>"] },
  19: { semana: "Semana 4 · El Taller del Arquitecto", nombre: "Nivel 19 · Tu primera imagen",
    frase: "Img es una ventana y src dice qué se ve por ella. Como br, no cierra: es de una sola pieza.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El Taller", "</title>", "</head>", "<body>", "<h1>", "El Taller del Arquitecto", "</h1>", "<p>", "Mira el plano", "</p>", "<img src=\"img/casa-1-ancho.jpeg\">", "<p>", "Así va la casa", "</p>", "<h2>", "Los planos", "</h2>", "<p>", "Papel y lápiz", "</p>", "<p>", "Y mucha calma", "</p>", "<p>", "El plano está listo", "con calma", "</p>", "<p>", "La luz entra bien", "con calma", "</p>", "<p>", "Mide otra vez", "con calma", "</p>", "<p>", "La ventana mira al puerto", "con calma", "</p>", "<p>", "Papel, lápiz y calma", "</p>", "</body>", "</html>"] },
  20: { semana: "Semana 4 · El Taller del Arquitecto", nombre: "Nivel 20 · El texto alternativo",
    frase: "Alt es contar la foto en voz alta, para quien no la puede ver. Nunca lo dejes vacío por flojera.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Alt", "</title>", "</head>", "<body>", "<h1>", "El Taller", "</h1>", "<img src=\"img/leo-feliz.png\" alt=\"Leo sonriendo\">", "<p>", "Ese soy yo", "</p>", "<p>", "El alt lo cuenta", "sin ver la foto", "</p>", "<h2>", "La ventana", "</h2>", "<img src=\"img/casa-2-ancho.jpeg\" alt=\"Los muros de la casa\">", "<p>", "Muros levantados", "</p>", "<p>", "El plano está listo", "con calma", "</p>", "<p>", "La luz entra bien", "con calma", "</p>", "<p>", "Mide otra vez", "con calma", "</p>", "<p>", "La ventana mira al puerto", "con calma", "</p>", "<p>", "Papel, lápiz y calma", "con calma", "</p>", "</body>", "</html>"] },
  21: { semana: "Semana 4 · El Taller del Arquitecto", nombre: "Nivel 21 · Ancho de la foto",
    frase: "Width dice qué tan ancha va la foto. Sin medida, sale del tamaño que quiera.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Medidas", "</title>", "</head>", "<body>", "<h1>", "El Taller", "</h1>", "<p>", "Foto chica", "</p>", "<img src=\"img/leo-feliz.png\" alt=\"Leo\" width=\"120\">", "<p>", "Foto grande", "</p>", "<img src=\"img/casa-3-ancho.jpeg\" alt=\"La casa con puerta\" width=\"320\">", "<h2>", "Medir dos veces", "</h2>", "<p>", "Cortar una", "</p>", "<p>", "El plano está listo", "con calma", "</p>", "<p>", "La luz entra bien", "con calma", "</p>", "<p>", "Mide otra vez", "con calma", "</p>", "<p>", "La ventana mira al puerto", "con calma", "</p>", "<p>", "Papel, lápiz y calma", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  22: { semana: "Semana 4 · El Taller del Arquitecto", nombre: "Nivel 22 · Foto con pie",
    frase: "Figure es el marco y figcaption es el letrerito de abajo, como en los museos.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El marco", "</title>", "</head>", "<body>", "<h1>", "El Taller", "</h1>", "<figure>", "<img src=\"img/casa-4-ancho.jpeg\" alt=\"La casa con ventanas\">", "<figcaption>", "Ventanas puestas", "</figcaption>", "</figure>", "<p>", "Ya entra la luz", "</p>", "<h2>", "El plano", "</h2>", "<p>", "Firmado por Leo", "</p>", "<p>", "El plano está listo", "con calma", "</p>", "<p>", "La luz entra bien", "con calma", "</p>", "<p>", "Mide otra vez", "con calma", "</p>", "<p>", "La ventana mira al puerto", "con calma", "</p>", "<p>", "Papel, lápiz y calma", "con calma", "</p>", "</body>", "</html>"] },
  23: { semana: "Semana 4 · El Taller del Arquitecto", nombre: "Nivel 23 · Foto que es puerta",
    frase: "Si metes la foto adentro de una a, la foto se vuelve puerta. Pícale y te lleva.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Foto puerta", "</title>", "</head>", "<body>", "<h1>", "El Taller", "</h1>", "<p>", "Pica la foto", "</p>", "<a href=\"index.html\">", "<img src=\"img/icono-512.png\" alt=\"Volver a la casa\" width=\"96\">", "</a>", "<p>", "Y regresas", "a la casa", "</p>", "<h2>", "Otra ventana", "</h2>", "<img src=\"img/casa-5-ancho.jpeg\" alt=\"La casa con techo\">", "<p>", "Techo puesto", "</p>", "<p>", "El plano está listo", "con calma", "</p>", "<p>", "La luz entra bien", "con calma", "</p>", "<p>", "Mide otra vez", "con calma", "</p>", "<p>", "La ventana mira al puerto", "con calma", "</p>", "<hr>", "<br>", "</body>", "</html>"] },
  24: { semana: "Semana 4 · El Taller del Arquitecto", nombre: "Nivel 24 · Partida de cierre",
    frase: "La galería del taller, con marcos y letreritos. Ventanas puestas si lo cierras.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La galería", "</title>", "</head>", "<body>", "<h1>", "La galería", "</h1>", "<figure>", "<img src=\"img/casa-1-ancho.jpeg\" alt=\"Los cimientos\">", "<figcaption>", "Cimientos", "</figcaption>", "</figure>", "<figure>", "<img src=\"img/casa-6-ancho.jpeg\" alt=\"La casa completa\">", "<figcaption>", "La casa completa", "</figcaption>", "</figure>", "<p>", "Ventanas", "puestas", "</p>", "<p>", "El plano está listo", "con calma", "</p>", "<p>", "La luz entra bien", "con calma", "</p>", "<p>", "Mide otra vez", "con calma", "</p>", "<p>", "La ventana mira al puerto", "con calma", "</p>", "<p>", "Papel, lápiz y calma", "</p>", "</body>", "</html>"] },
  25: { semana: "Semana 5 · El Dominó", nombre: "Nivel 25 · Lista con puntos",
    frase: "Ul es la lista y cada li es una ficha. Los puntos salen solos, tú nomás ordenas.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El Dominó", "</title>", "</head>", "<body>", "<h1>", "El Dominó", "</h1>", "<p>", "Para jugar necesitas", "</p>", "<ul>", "<li>", "Fichas", "</li>", "<li>", "Mesa", "</li>", "<li>", "Café", "</li>", "<li>", "Calma", "</li>", "</ul>", "<p>", "Y buena mano", "</p>", "<p>", "La mesa está lista", "con calma", "</p>", "<p>", "Ficha puesta, ficha contada", "con calma", "</p>", "<p>", "El café no falta", "con calma", "</p>", "<p>", "Sin hacer trampa", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  26: { semana: "Semana 5 · El Dominó", nombre: "Nivel 26 · Lista con números",
    frase: "Ol es cuando el orden importa: primero esto, luego esto. Los números también salen solos.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El orden", "</title>", "</head>", "<body>", "<h1>", "El Dominó", "</h1>", "<h2>", "Cómo se juega", "</h2>", "<ol>", "<li>", "Revuelve las fichas", "</li>", "<li>", "Reparte siete", "</li>", "<li>", "Sale la mula", "</li>", "<li>", "A poner fichas", "</li>", "</ol>", "<p>", "Sin hacer trampa", "</p>", "<p>", "La mesa está lista", "con calma", "</p>", "<p>", "Ficha puesta, ficha contada", "con calma", "</p>", "<p>", "El café no falta", "con calma", "</p>", "<p>", "Sin hacer trampa", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  27: { semana: "Semana 5 · El Dominó", nombre: "Nivel 27 · Lista adentro de lista",
    frase: "Una lista puede vivir adentro de un li, como una caja adentro de otra caja.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Cajas", "</title>", "</head>", "<body>", "<h1>", "El Dominó", "</h1>", "<ul>", "<li>", "Bebidas", "<ul>", "<li>", "Café", "</li>", "<li>", "Agua", "</li>", "</ul>", "</li>", "<li>", "Botana", "<ul>", "<li>", "Cacahuates", "</li>", "</ul>", "</li>", "</ul>", "<p>", "Todo en su caja", "</p>", "<p>", "La mesa está lista", "con calma", "</p>", "<p>", "Ficha puesta, ficha contada", "con calma", "</p>", "<p>", "El café no falta", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  28: { semana: "Semana 5 · El Dominó", nombre: "Nivel 28 · Tu primera tabla",
    frase: "Table es el marcador: tr es cada renglón y td es cada casilla. Como la libreta del dominó.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El marcador", "</title>", "</head>", "<body>", "<h1>", "El marcador", "</h1>", "<table>", "<tr>", "<td>", "Leo", "</td>", "<td>", "120", "</td>", "</tr>", "<tr>", "<td>", "Tú", "</td>", "<td>", "95", "</td>", "</tr>", "</table>", "<p>", "Voy ganando, eh", "</p>", "<p>", "La mesa está lista", "con calma", "</p>", "<p>", "Ficha puesta, ficha contada", "con calma", "</p>", "<p>", "El café no falta", "con calma", "</p>", "<p>", "Sin hacer trampa", "con calma", "</p>", "</body>", "</html>"] },
  29: { semana: "Semana 5 · El Dominó", nombre: "Nivel 29 · Encabezados de tabla",
    frase: "Th es el título de cada columna, sale en negrita solito. Así se sabe qué es cada número.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El marcador", "</title>", "</head>", "<body>", "<h1>", "El marcador", "</h1>", "<table>", "<tr>", "<th>", "Jugador", "</th>", "<th>", "Puntos", "</th>", "</tr>", "<tr>", "<td>", "Leo", "</td>", "<td>", "120", "</td>", "</tr>", "<tr>", "<td>", "Tú", "</td>", "<td>", "130", "</td>", "</tr>", "</table>", "<p>", "Ya me alcanzaste", "</p>", "<p>", "La mesa está lista", "con calma", "</p>", "<p>", "Ficha puesta, ficha contada", "con calma", "</p>", "</body>", "</html>"] },
  30: { semana: "Semana 5 · El Dominó", nombre: "Nivel 30 · Partida de cierre",
    frase: "Lista y marcador juntos, la noche de dominó completa. Techo puesto si lo cierras.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La noche", "</title>", "</head>", "<body>", "<h1>", "Noche de dominó", "</h1>", "<ul>", "<li>", "Fichas listas", "</li>", "<li>", "Café servido", "</li>", "</ul>", "<table>", "<tr>", "<th>", "Jugador", "</th>", "<th>", "Puntos", "</th>", "</tr>", "<tr>", "<td>", "Leo", "</td>", "<td>", "200", "</td>", "</tr>", "</table>", "<p>", "Techo", "puesto", "</p>", "<p>", "La mesa está lista", "con calma", "</p>", "<p>", "Ficha puesta, ficha contada", "</p>", "</body>", "</html>"] },
  31: { semana: "Semana 6 · El Estadio", nombre: "Nivel 31 · Los cables de la cabeza",
    frase: "La casa ya está construida, ahora se conecta. Meta charset cuida los acentos y meta viewport hace que se vea bien en el celular. Los dos van en la cabeza y no cierran.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<meta charset=\"UTF-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<title>", "El Estadio", "</title>", "</head>", "<body>", "<h1>", "El Estadio", "</h1>", "<p>", "Casa de", "Los Trazadores", "</p>", "<img src=\"img/fondo-estadio-ancho.jpeg\" alt=\"El estadio vacío, con el logo en el centro\">", "<h2>", "Los cables", "</h2>", "<p>", "Primero la cabeza", "bien conectada", "</p>", "<p>", "Acentos cuidados", "con calma", "</p>", "<p>", "En el celular", "se ve bien", "</p>", "<p>", "La tribuna espera", "con calma", "</p>", "<hr>", "</body>", "</html>"] },
  32: { semana: "Semana 6 · El Estadio", nombre: "Nivel 32 · Conectar la hoja de estilos",
    frase: "Link conecta la hoja de estilos, la que yo ya hice. Tú no escribes CSS, nomás enchufas el cable en la cabeza y mira cómo se pinta la página.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<meta charset=\"UTF-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<title>", "Los Trazadores", "</title>", "<link rel=\"stylesheet\" href=\"estilos.css\">", "</head>", "<body>", "<h1>", "Los Trazadores", "</h1>", "<p>", "Marino y rojo", "como el logo", "</p>", "<img src=\"img/fondo-estadio-ancho.jpeg\" alt=\"El estadio de Los Trazadores\">", "<h2>", "La hoja", "</h2>", "<p>", "La hoja ya existía", "tú la conectaste", "</p>", "<p>", "El cable va", "en la cabeza", "</p>", "<p>", "Y la página", "se pinta sola", "</p>", "<hr>", "</body>", "</html>"] },
  33: { semana: "Semana 6 · El Estadio", nombre: "Nivel 33 · Un pedazo de texto con clase",
    frase: "Span marca un pedacito de texto sin partir el renglón, y class le pone nombre para que la hoja lo pinte. La clase rojo ya está en mi hoja, mira.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<meta charset=\"UTF-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<title>", "La tribuna", "</title>", "<link rel=\"stylesheet\" href=\"estilos.css\">", "</head>", "<body>", "<h1>", "La tribuna", "</h1>", "<p>", "La llama", "<span class=\"rojo\">", "roja", "</span>", "de un lado", "</p>", "<p>", "Y la otra", "<span class=\"azul\">", "azul", "</span>", "del otro", "</p>", "<h2>", "El lápiz", "</h2>", "<p>", "Mitad", "<span class=\"rojo\">", "rojo", "</span>", "mitad marino", "</p>", "<p>", "Sin partir", "el renglón", "</p>", "<hr>", "</body>", "</html>"] },
  34: { semana: "Semana 6 · El Estadio", nombre: "Nivel 34 · Una caja con clase",
    frase: "Div es el span pero de caja completa: envuelve un bloque entero. Con class tarjeta, la hoja lo enmarca como credencial del equipo.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<meta charset=\"UTF-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<title>", "La tarjeta", "</title>", "<link rel=\"stylesheet\" href=\"estilos.css\">", "</head>", "<body>", "<h1>", "El Estadio", "</h1>", "<div class=\"tarjeta\">", "<h2>", "Los Trazadores", "</h2>", "<p>", "Equipo de la casa", "desde siempre", "</p>", "</div>", "<div class=\"tarjeta\">", "<h2>", "La tribuna", "</h2>", "<p>", "Marino y rojo", "con calma", "</p>", "</div>", "<p>", "Cada caja", "en su marco", "</p>", "<hr>", "</body>", "</html>"] },
  35: { semana: "Semana 6 · El Estadio", nombre: "Nivel 35 · Conectar el script",
    frase: "El botón ya lo conoces de lejos: id le pone nombre y script conecta el archivo que lo escucha, al final del cuerpo. Yo ya hice el script, tú enchufa el cable y pícale en la vista.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<meta charset=\"UTF-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<title>", "El saludo", "</title>", "<link rel=\"stylesheet\" href=\"estilos.css\">", "</head>", "<body>", "<h1>", "El Estadio", "</h1>", "<p>", "Pica el botón", "y escucha", "</p>", "<button id=\"saludo\">", "Saludar", "</button>", "<p>", "El script ya existía", "tú lo conectaste", "</p>", "<h2>", "El cable", "</h2>", "<p>", "Al final", "del cuerpo", "</p>", "<script src=\"script.js\">", "</script>", "</body>", "</html>"] },
  36: { semana: "Semana 6 · El Estadio", nombre: "Nivel 36 · Partida de cierre",
    frase: "La página completa de verdad: meta, link, span, div y script, todo conectado. Si lo cierras, la casa queda con luz. Nomás falta el sello.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<meta charset=\"UTF-8\">", "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "<title>", "Los Trazadores", "</title>", "<link rel=\"stylesheet\" href=\"estilos.css\">", "</head>", "<body>", "<h1>", "Los Trazadores", "</h1>", "<div class=\"tarjeta\">", "<h2>", "Casa de Los Trazadores", "</h2>", "<p>", "Llama", "<span class=\"rojo\">", "roja", "</span>", "y llama azul", "</p>", "<img src=\"img/fondo-estadio-ancho.jpeg\" alt=\"El estadio con el logo en la yarda 50\">", "</div>", "<p>", "Pica y saluda", "</p>", "<button id=\"saludo\">", "Saludar", "</button>", "<p>", "Luz", "conectada", "</p>", "<script src=\"script.js\">", "</script>", "</body>", "</html>"] },
  37: { semana: "Semana 7 · El Consulado", nombre: "Nivel 37 · Tu primer formulario",
    frase: "Form es la solicitud completa. Adentro van las preguntas, una por una.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El Consulado", "</title>", "</head>", "<body>", "<h1>", "El Consulado", "</h1>", "<p>", "Llena tu solicitud", "con calma", "</p>", "<img src=\"img/casa-7-ancho.jpeg\" alt=\"La casa con luz en la ventana\">", "<h2>", "Tu solicitud", "</h2>", "<p>", "Una pregunta por renglón", "</p>", "<form>", "<label>", "Tu nombre", "</label>", "<input type=\"text\">", "<label>", "Tu apellido", "</label>", "<input type=\"text\">", "<label>", "Tu ciudad", "</label>", "<input type=\"text\">", "<button>", "Enviar", "</button>", "</form>", "<p>", "Sin prisa", "</p>", "<hr>", "<p>", "Revisa", "antes de enviar", "</p>", "<p>", "Toma tu turno", "</p>", "</body>", "</html>"] },
  38: { semana: "Semana 7 · El Consulado", nombre: "Nivel 38 · Nombre y correo",
    frase: "Cada input tiene su type: text para escribir, email para el correo. El celular hasta cambia el teclado.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La solicitud", "</title>", "</head>", "<body>", "<h1>", "La solicitud", "</h1>", "<p>", "Nombre y correo", "para avisarte", "</p>", "<img src=\"img/casa-7-ancho.jpeg\" alt=\"La casa con luz en la ventana\">", "<h2>", "Tus datos", "</h2>", "<form>", "<label>", "Nombre", "</label>", "<input type=\"text\">", "<label>", "Apellido", "</label>", "<input type=\"text\">", "<label>", "Correo", "</label>", "<input type=\"email\">", "<label>", "Correo de Leo", "</label>", "<input type=\"email\">", "<button>", "Enviar", "</button>", "</form>", "<p>", "Revisa antes", "de enviar", "</p>", "<hr>", "<p>", "Te avisamos", "por correo", "sin prisa", "</p>", "</body>", "</html>"] },
  39: { semana: "Semana 7 · El Consulado", nombre: "Nivel 39 · Contraseña y número",
    frase: "Password esconde lo que escribes con puntitos. Number nomás deja números, como debe ser.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Datos", "</title>", "</head>", "<body>", "<h1>", "Tus datos", "</h1>", "<p>", "Contraseña y número", "cada uno en su caja", "</p>", "<img src=\"img/casa-7-ancho.jpeg\" alt=\"La casa con luz en la ventana\">", "<h2>", "Tu cuenta", "</h2>", "<form>", "<label>", "Nombre", "</label>", "<input type=\"text\">", "<label>", "Correo", "</label>", "<input type=\"email\">", "<label>", "Contraseña", "</label>", "<input type=\"password\">", "<label>", "Edad", "</label>", "<input type=\"number\">", "<button>", "Guardar", "</button>", "</form>", "<p>", "Tu contraseña", "es tuya", "</p>", "<hr>", "<p>", "No la compartas", "con nadie", "nunca", "</p>", "</body>", "</html>"] },
  40: { semana: "Semana 7 · El Consulado", nombre: "Nivel 40 · Escoger de una lista",
    frase: "Select es la ventanilla de opciones y cada option es una. Escoges una, como en el consulado.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "El trámite", "</title>", "</head>", "<body>", "<h1>", "El trámite", "</h1>", "<p>", "Escoge de la lista", "una sola opción", "</p>", "<img src=\"img/casa-7-ancho.jpeg\" alt=\"La casa con luz en la ventana\">", "<h2>", "Tu turno", "</h2>", "<form>", "<label>", "Nombre", "</label>", "<input type=\"text\">", "<label>", "Correo", "</label>", "<input type=\"email\">", "<label>", "¿Qué trámite?", "</label>", "<select>", "<option>", "Pasaporte", "</option>", "<option>", "Visa", "</option>", "<option>", "Acta", "</option>", "</select>", "<button>", "Seguir", "</button>", "</form>", "<p>", "Toma tu turno", "</p>", "<hr>", "</body>", "</html>"] },
  41: { semana: "Semana 7 · El Consulado", nombre: "Nivel 41 · Escribir largo",
    frase: "Textarea es para escribir largo, con renglones. El input es de un renglón nomás.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "Tu mensaje", "</title>", "</head>", "<body>", "<h1>", "Escríbele a Leo", "</h1>", "<p>", "Escribir largo", "con renglones", "</p>", "<img src=\"img/casa-7-ancho.jpeg\" alt=\"La casa con luz en la ventana\">", "<form>", "<label>", "Tu nombre", "</label>", "<input type=\"text\">", "<label>", "Tu correo", "</label>", "<input type=\"email\">", "<label>", "Tu mensaje", "</label>", "<textarea>", "Hola Leo", "</textarea>", "<label>", "Tu recado", "</label>", "<textarea>", "Nos vemos en la casa", "</textarea>", "<button>", "Enviar", "</button>", "</form>", "<p>", "Leo contesta", "con café", "</p>", "<hr>", "<br>", "<p>", "Gracias por escribir", "</p>", "</body>", "</html>"] },
  42: { semana: "Semana 7 · El Consulado", nombre: "Nivel 42 · Partida de cierre",
    frase: "La solicitud completa, con el sello del quetzal. Si lo cierras, la casa queda completa.",
    orden: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "La casa completa", "</title>", "</head>", "<body>", "<h1>", "La casa completa", "</h1>", "<img src=\"img/casa-7-ancho.jpeg\" alt=\"La casa con luz en la ventana\">", "<form>", "<label>", "Nombre", "</label>", "<input type=\"text\">", "<label>", "Correo", "</label>", "<input type=\"email\">", "<label>", "Trámite", "</label>", "<select>", "<option>", "Pasaporte", "</option>", "<option>", "Visa", "</option>", "<option>", "Acta", "</option>", "</select>", "<label>", "Mensaje", "</label>", "<textarea>", "La casa queda completa", "</textarea>", "<button>", "Poner el sello", "</button>", "</form>", "<p>", "Sello del quetzal", "puesto", "</p>", "<hr>", "</body>", "</html>"] }
};
const MISIONES = {
  0: "Arma tu primera página: un título que diga Hola y un párrafo que diga Soy Leo",
  1: "Arma tu primera página completa, con título en la pestaña",
  2: "Arma la página de El Puerto, abre y cierra todo",
  3: "Arma la página y fíjate qué vive en la cabeza y qué en el cuerpo",
  4: "Arma la página de El Puerto, todo lo que se ve va en el cuerpo",
  5: "Arma la página entera de Mi puerto, cimientos, cabeza y cuerpo",
  6: "Partida de cierre: arma la página de La casa, título y sección",
  7: "Arma la página de La Cafetería con títulos grandes y chicos",
  8: "Arma la página de La Cafetería, cada idea en su párrafo",
  9: "Arma la página con strong y em adentro de los párrafos",
  10: "Arma la página con un salto br y una línea hr",
  11: "Arma la página con una cita blockquote y letra chica small",
  12: "Partida de cierre: arma el menú completo de la cafetería",
  13: "Arma la página con tu primer enlace y su href",
  14: "Arma la página enlazando a otras páginas tuyas",
  15: "Arma la página con un enlace que abre en otra pestaña",
  16: "Arma la página con un id y un enlace que salta ahí mismo",
  17: "Arma la página con enlace de correo y de teléfono",
  18: "Partida de cierre: arma el viaje con paradas enlazadas",
  19: "Arma la página del taller con tu primera imagen y su src",
  20: "Arma la página con imágenes que traen su alt",
  21: "Arma la página con una foto chica y una grande, con width",
  22: "Arma la página con una foto en su marco figure y su figcaption",
  23: "Arma la página con una foto que es puerta, adentro de una a",
  24: "Partida de cierre: arma la galería del taller",
  25: "Arma la página con una lista ul de lo que necesitas",
  26: "Arma la página con una lista ol, en orden",
  27: "Arma la página con una lista adentro de otra lista",
  28: "Arma el marcador con table, tr y td",
  29: "Arma el marcador con encabezados th",
  30: "Partida de cierre: lista y marcador de la noche de dominó",
  31: "Arma la página del estadio con meta charset y meta viewport en la cabeza",
  32: "Conecta la hoja de estilos con link y mira cómo se pinta la página",
  33: "Arma la página con span class rojo y azul adentro de los párrafos",
  34: "Arma la página con dos cajas div class tarjeta",
  35: "Arma la página con button id saludo y conecta el script al final del cuerpo",
  36: "Partida de cierre: la página completa conectada, meta, link, span, div y script",
  37: "Arma tu primer formulario con label, input y button",
  38: "Arma la solicitud con nombre y correo",
  39: "Arma el formulario con contraseña y edad",
  40: "Arma el formulario escogiendo trámite con select",
  41: "Arma el formulario para escribirle largo a Leo",
  42: "Partida de cierre: la solicitud completa con el sello del quetzal"
};

const PORQUE = {
  "!doctype": "El DOCTYPE no se ve, pero le dice al navegador: esto es HTML moderno, trátalo como tal.",
  html: "Html es la casa entera. Todo lo demás vive adentro de ella.",
  head: "La cabeza no se ve en la página. Ahí va lo que el navegador necesita saber.",
  meta: "Meta le da datos al navegador sin verse: charset cuida los acentos y viewport hace que la página se vea bien en el celular. No cierra.",
  title: "El title sale en la pestaña y en Google. Si lo pones en el cuerpo, se ve como texto feo.",
  link: "Link conecta otro archivo, como la hoja de estilos. Va en la cabeza, no se ve, y no cierra: nomás enchufa el cable.",
  body: "El body es lo que la gente sí ve. Todo lo visible vive aquí.",
  h1: "El h1 es el título principal. Casi siempre uno por página, como un solo nombre en la puerta.",
  h2: "El h2 parte la página en secciones, como los letreros de un menú. Esos sí pueden ser varios.",
  h3: "El h3 va adentro de una sección. Si te saltas el h2, el orden se rompe.",
  p: "El p es un párrafo. El navegador le deja aire arriba y abajo solito.",
  strong: "Strong no es nomás negrita: es decir esto importa. El lector de pantalla lo lee fuerte.",
  em: "Em es énfasis, como cuando levantas la voz en una palabra al hablar.",
  span: "Span marca un pedacito de texto sin partir el renglón. Solo no hace nada: con class, la hoja de estilos sabe cómo pintarlo.",
  div: "Div es una caja que envuelve un bloque entero, como el span pero de caja completa. Con class, la hoja la enmarca o la acomoda.",
  br: "Br salta de renglón sin abrir párrafo nuevo. No cierra porque no abre nada.",
  hr: "Hr es una línea que separa temas, como cambiar de asunto en la plática.",
  blockquote: "Blockquote avisa: esto lo dijo alguien más, no yo.",
  small: "Small es la letra chica: precios, notas, lo que va en voz baja.",
  a: "La a es una puerta. El href dice a dónde lleva y el texto es lo que la gente pica.",
  img: "Img es una ventana: src dice qué foto se ve y alt la cuenta en voz alta. No cierra.",
  figure: "Figure es el marco de la foto, para que la foto y su letrerito viajen juntos.",
  figcaption: "Figcaption es el letrerito de abajo de la foto, como en los museos.",
  ul: "Ul es lista sin orden, con puntos. Cada cosa va en su li.",
  ol: "Ol es lista con orden, con números. Úsala cuando el orden importa.",
  li: "Li es cada renglón de la lista. Sin ul u ol alrededor, no es lista, es huérfano.",
  table: "Table es para datos en filas y columnas, como un marcador. No para acomodar la página.",
  tr: "Tr es cada renglón de la tabla. Adentro van las casillas.",
  td: "Td es cada casilla de datos del renglón.",
  th: "Th es la casilla de encabezado, el título de la columna. Sale en negrita solito.",
  form: "Form es la solicitud completa. Todo lo que se va a enviar vive adentro.",
  label: "Label es la pregunta escrita junto a la casilla. Picarla también pone el cursor ahí.",
  input: "Input es la casilla para escribir. Su type dice qué clase de respuesta espera. No cierra.",
  button: "Button es el botón que se pica. Con id, el script lo escucha; adentro de un form, envía la solicitud.",
  script: "Script conecta el archivo que le da comportamiento a la página, como que el botón salude. Va al final del cuerpo, para que ya exista todo lo que va a escuchar.",
  select: "Select es escoger de una lista ya hecha, en vez de escribir libre.",
  option: "Option es cada opción de la lista del select.",
  textarea: "Textarea es para escribir largo, con varios renglones."
};

// ---------- Estado guardado ----------
const CLAVE = "leocell_progreso";
// Versión 2: entró El Estadio en 31-36 y El Consulado se corrió a 37-42.
// El progreso viejo no trae version, y sus 31-36 eran del Consulado.
function migrarProgreso(p) {
  if (!p || p.version >= 2) return p;
  p.completados = (p.completados || [])
    .map(n => n >= 31 && n <= 36 ? n + 6 : n);
  p.version = 2;
  return p;
}
let progreso = migrarProgreso(
  JSON.parse(localStorage.getItem(CLAVE) || "{}"));
progreso.completados = progreso.completados || [];
progreso.fichas = progreso.fichas || 0;
progreso.tienda = progreso.tienda ||
  { estilo: "clasica", palos: "clasicos", comprados: [], reintentos: 0, cafesEntrevista: 0 };
progreso.objetivo = progreso.objetivo || null;
progreso.racha = progreso.racha || 0;
progreso.ultimoDia = progreso.ultimoDia || "";
progreso.version = 2;
// Se guarda de una vez, para que la migración no se repita
// ni se pierda si se cierra antes de jugar.
localStorage.setItem(CLAVE, JSON.stringify(progreso));

let esperaNube = null;
function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(progreso));
  if (window.nube && window.nube.usuario()) {
    clearTimeout(esperaNube);
    esperaNube = setTimeout(() => {
      window.nube.guardar(progreso).catch(() => {});
    }, 800);
  }
}

window.addEventListener("nube-usuario", async e => {
  if (!e.detail || !window.nube) return;
  try {
    const enNube = migrarProgreso(await window.nube.cargar());
    if (!enNube) {
      await window.nube.guardar(progreso);
      return;
    }
    progreso.completados = [...new Set([
      ...(enNube.completados || []), ...progreso.completados])];
    progreso.fichas = Math.max(enNube.fichas || 0, progreso.fichas);
    progreso.racha = Math.max(enNube.racha || 0, progreso.racha);
    if ((enNube.tienda?.comprados?.length || 0) >=
        progreso.tienda.comprados.length) {
      progreso.tienda = enNube.tienda;
    }
    if ((enNube.ultimoDia || "") > progreso.ultimoDia) {
      progreso.ultimoDia = enNube.ultimoDia;
      progreso.objetivo = enNube.objetivo || progreso.objetivo;
    }
    progreso.version = 2;
    guardar();
    pintarCasa();
    dibujar();
    leo("feliz", "☁️ Listo, tu progreso ya está en la nube. Juegues donde juegues, es el mismo.");
  } catch (err) {}
});

const $ = id => document.getElementById(id);
const mesa = $("mesa"), zonaLibres = $("libres"), zonaFundaciones = $("fundaciones"),
      frase = $("frase"), leoImg = $("leo-img");

let nivelActual = 0, orden = [], columnas = [], libres = [],
    puestas = 0, cafes = 0, guia = null, intro = null, introGestos = null, introPaso = 0,
    historial = [], deshizo = false, erroresTipeo = 0,
    marcada = null, pista = null, semillaActual = 1,
    ultimoToque = { clave: "", carta: "", cuando: 0, autoVacia: false };

function leo(gesto, texto) {
  const archivo = gesto === "normal" ? "oficial" : gesto;
  leoImg.src = "img/leo-" + archivo + ".png";
  if (texto) frase.textContent = texto;
}

function azarDe(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
// Etiquetas que abren paquete y cuentan profundidad.
// Las de una sola pieza (br, hr, img, input, meta, link) no van aquí.
const ABRE_PAQUETE = /^<(h1|h2|h3|p|blockquote|figure|ul|ol|table|form|div|script)[\s>]/;
const ABRE_ADENTRO = /^<(h1|h2|h3|p|blockquote|strong|em|small|span|a|figure|figcaption|ul|ol|li|table|tr|td|th|form|label|button|select|option|textarea|div|script)[\s>]/;
const ES_SUELTA = c => ["<br>", "<hr>"].includes(c) ||
  /^<(img|input|meta|link)[\s>]/.test(c);

// Reparte según dificultad nivel
function repartir(cartas, nivel, semilla) {
  if (nivel === 0) {
    return [["<body>"], ["<h1>", "Hola", "</h1>"],
            ["<p>", "Soy Leo", "</p>"], ["</body>"]];
  }
  const cuantasCols = nivel <= 24 ? 6 : 8;
  // El mismo tope dinámico de topeColumna(): promedio + 1.
  const tope = Math.ceil(cartas.length / cuantasCols) + 1;
  const cols = Array.from({ length: cuantasCols }, () => []);
  const paquetes = [], estructura = [];
  for (let i = 0; i < cartas.length; i++) {
    const carta = cartas[i];
    if (carta === "<title>") {
      const paquete = [carta];
      while (!cartas[++i].startsWith("</")) paquete.push(cartas[i]);
      paquete.push(cartas[i]);
      paquetes.push({ cartas: paquete, protegido: true });
    } else if (ABRE_PAQUETE.test(carta)) {
      const paquete = [carta];
      let profundidad = 1;
      while (profundidad > 0) {
        const siguiente = cartas[++i];
        paquete.push(siguiente);
        if (ABRE_ADENTRO.test(siguiente)) profundidad++;
        else if (siguiente.startsWith("</")) profundidad--;
      }
      paquetes.push({ cartas: paquete, protegido: paquetes.length === 1 });
    } else {
      estructura.push(carta);
    }
  }

  const azar = azarDe(semilla);
  const columnaAlAzar = () => Math.floor(azar() * cuantasCols);
  // La más corta con cupo, al azar entre empatadas.
  const columnaConCupo = () => {
    const conCupo = cols
      .map((c, k) => k)
      .filter(k => cols[k].length < tope)
      .sort((a, b) => cols[a].length - cols[b].length);
    if (!conCupo.length) return 0;
    const corta = cols[conCupo[0]].length;
    const empatadas = conCupo.filter(k => cols[k].length === corta);
    return empatadas[Math.floor(azar() * empatadas.length)];
  };

  const protegidas = new Set();
  paquetes
    .filter(p => p.protegido)
    .forEach(p => {
      let col = columnaAlAzar();
      while (protegidas.has(col)) col = columnaAlAzar();
      protegidas.add(col);
      cols[col].push(...p.cartas);
    });
  // Paquetes grandes primero, cada uno donde más cupo haya.
  paquetes
    .filter(p => !p.protegido)
    .sort((a, b) => b.cartas.length - a.cartas.length)
    .forEach(p => {
      const candidatas = cols
        .map((c, k) => k)
        .filter(k => !protegidas.has(k))
        .sort((a, b) => cols[a].length - cols[b].length);
      const col = candidatas.find(k =>
        cols[k].length + p.cartas.length <= tope) ?? candidatas[0];
      cols[col].push(...p.cartas);
    });

  const sueltas = estructura.filter(c => !ES_SUELTA(c));
  const saltos = estructura.filter(c => ES_SUELTA(c));
  [...sueltas].reverse().forEach(c => cols[columnaConCupo()].push(c));
  saltos.forEach(c => cols[columnaConCupo()].push(c));

  const tapas = nivel <= 6 ? 0 : nivel <= 12 ? 1 : nivel <= 24 ? 2 : 3;
  const cuantasTapadas = nivel <= 6 ? 0 : nivel <= 12 ? 2
    : nivel <= 24 ? 4 : 6;
  sueltas.slice(0, cuantasTapadas).forEach(objetivo => {
    let col = cols.find(c => c.includes(objetivo));
    if (!col) return;
    const encima = col.length - 1 - col.indexOf(objetivo);
    if (encima >= tapas) return;
    col.splice(col.indexOf(objetivo), 1);
    if (col.length < tapas) {
      const conCupo = cols.filter(c => c.length >= tapas && c.length < tope);
      if (conCupo.length) {
        col = conCupo.reduce((larga, c) =>
          c.length > larga.length ? c : larga, conCupo[0]);
      }
    }
    col.splice(Math.max(0, col.length - tapas), 0, objetivo);
  });
  return cols;
}

// Guarda jugada pa deshacer
function recordar() {
  historial.push(JSON.stringify({ columnas, libres, puestas }));
}

function cargarNivel(n, semilla) {
  const datos = NIVELES[n];
  if (!datos) {
    leo("pensando", "Esa semana todavía está en construcción. Vamos por partes, con calma.");
    document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
    return;
  }
  nivelActual = n;
  orden = datos.orden;
  guia = datos.guia || null;
  intro = datos.intro || null;
  introGestos = datos.introGestos || null;
  introPaso = 0;
  semillaActual = semilla ?? Math.floor(Math.random() * 1000000000);
  columnas = repartir(orden, n, semillaActual);
  libres = [null, null, null, null];
  puestas = 0;
  cafes = 0;
  historial = [];
  deshizo = false;
  marcada = null;
  pista = null;
  document.body.dataset.mundo = n === 0 ? 1 : Math.ceil(n / 6);
  mesa.dataset.columnas = n === 0 ? 4 : n <= 24 ? 6 : 8;

  $("titulo-nivel").textContent = datos.semana;
  $("nombre-nivel").textContent = datos.nombre;
  $("progreso").textContent = n === 0 ? "Tutorial" : "Nivel " + n + " de 42";
  $("estructura").textContent = ESTRUCTURA;
  cerrarPopup($("popup-tipeo"));
  $("btn-siguiente").hidden = true;
  if (intro) leo(introGestos[0], intro[0]);
  else leo("normal", datos.frase);
  dibujar();
  document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
}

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

// Señal instalada o clásica
function palosActuales() {
  return TEMAS_PALOS[progreso.tienda.palos] || TEMAS_PALOS.clasicos;
}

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

// Saca etiqueta de carta
function etiquetaDe(carta) {
  return carta.replace(/^<\/?/, "").split(/[\s>]/)[0].toLowerCase();
}

// Palo fijo según etiqueta
function paloDe(carta) {
  if (!carta.startsWith("<")) return 2;
  return PALO_DE_ETIQUETA[etiquetaDe(carta)] ?? 0;
}

// Color alterno del palo
function colorDe(carta) {
  return paloDe(carta) % 2;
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
function escaparHTML(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function resultadoEsperado() {
  const partes = [];
  let dentro = null, texto = "";
  const cerrar = () => {
    if (!dentro) return;
    const limpio = texto.replace(/\s+/g, " ").trim();
    if (dentro === "title") partes.push('pestaña "' + limpio + '"');
    if (dentro === "h1") partes.push('título "' + limpio + '"');
    if (dentro === "h2") partes.push('sección "' + limpio + '"');
    if (dentro === "p") partes.push('párrafo "' + limpio + '"');
    dentro = null; texto = "";
  };
  orden.forEach(carta => {
    if (["<title>", "<h1>", "<p>"].includes(carta) ||
        /^<h2[\s>]/.test(carta)) {
      dentro = etiquetaDe(carta);
    } else if (["</title>", "</h1>", "</h2>", "</p>"].includes(carta)) cerrar();
    else if (carta === "<strong>") texto += "<strong>";
    else if (carta === "</strong>") texto += "</strong> ";
    else if (carta === "<em>") texto += "<em>";
    else if (carta === "</em>") texto += "</em> ";
    else if (/^<span class="rojo">/.test(carta)) texto += '<span class="resultado-rojo">';
    else if (/^<span class="azul">/.test(carta)) texto += '<span class="resultado-azul">';
    else if (carta === "</span>") texto += "</span> ";
    else if (/^<a[\s>]/.test(carta)) texto += '<span class="resultado-enlace">';
    else if (carta === "</a>") texto += "</span> ";
    else if (carta === "<br>") { cerrar(); partes.push("salto de línea ⏎"); }
    else if (carta === "<hr>") { cerrar(); partes.push("línea separadora ―――"); }
    else if (dentro && !carta.startsWith("<")) texto += escaparHTML(carta) + " ";
  });
  if (orden.some(c => /^<img[\s>]/.test(c))) partes.push("una foto");
  if (orden.some(c => c === "<ul>" || c === "<ol>")) partes.push("una lista");
  if (orden.some(c => c === "<table>")) partes.push("una tabla");
  if (orden.some(c => /^<div class="tarjeta">/.test(c))) partes.push("una tarjeta enmarcada");
  if (orden.some(c => /^<button id="saludo">/.test(c))) partes.push("un botón que saluda");
  if (orden.some(c => c === "<form>")) partes.push("un formulario");
  if (orden.some(c => /^<link[\s>]/.test(c))) partes.push("con la hoja de estilos conectada");
  if (orden.some(c => /^<script[\s>]/.test(c))) partes.push("con el script conectado");
  return "👀 Resultado: " + partes.join(" · ");
}

function pintarMision() {
  $("mision").textContent = "🎯 Misión: " + (MISIONES[nivelActual] || "");
  $("ahora").innerHTML = resultadoEsperado();
}

// La hoja que Leo ya hizo. El jugador nomás la conecta con link;
// aquí se simula el archivo, porque con innerHTML un link no carga.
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

function pintarVista(armado, destino) {
  const titulo = armado.match(/<title>\s*([^<]*)/);
  const hayCuerpo = /<body>/.test(armado) &&
    /<h1>|<h2>|<p>|<img|<ul|<ol|<table|<form|<div|<button/.test(armado);
  if (!hayCuerpo) {
    destino.classList.remove("vista-conectada");
    destino.innerHTML =
      "<p>🗂️ Pestaña del navegador: <strong>" +
      (titulo && titulo[1].trim() ? titulo[1].trim() : "(sin título todavía)") +
      "</strong></p>" +
      "<p><em>Esto vive en la cabeza, por eso no se ve en la página. " +
      "Lo que se ve va en el cuerpo.</em></p>";
    return;
  }
  // Los cables se simulan: link inyecta la hoja, script le da
  // comportamiento al botón. El jugador ve el efecto real.
  const traeHoja = /<link[^>]*href="estilos\.css"/.test(armado);
  const traeScript = /<script[^>]*src="script\.js"/.test(armado);
  destino.classList.toggle("vista-conectada", traeHoja);
  destino.innerHTML =
    (traeHoja ? "<style>" + HOJA_DE_LEO + "</style>" : "") + armado;
  if (traeScript) {
    const boton = destino.querySelector("#saludo");
    if (boton) {
      boton.onclick = () => {
        let saludo = destino.querySelector(".saludo-puesto");
        if (!saludo) {
          saludo = document.createElement("p");
          saludo.className = "saludo-puesto";
          boton.after(saludo);
        }
        saludo.textContent = "🏟️ ¡Vamos, Trazadores! El script te escuchó.";
      };
    }
  }
}

// Pinta mesa completa siempre
function dibujar() {
  const palos = palosActuales();
  // La guía nomás en el mundo 1 o con café: del mundo 2
  // en adelante marcas tu carta y tú decides dónde va.
  const guiaVisible = nivelActual <= 6 || pista;
  mesa.innerHTML = "";
  columnas.forEach((col, i) => {
    const d = document.createElement("div");
    d.className = "columna" + (col.length ? "" : " vacia");
    if (guiaVisible && marcada && marcada.col !== i && puedeCaer(i)) d.classList.add("destino");
    d.style.height = col.length
      ? "calc(var(--carta-alto) + " + (col.length - 1) + " * var(--encime))"
      : "var(--carta-alto)";
    d.onclick = () => tocarColumna(i, col.length - 1);
    col.forEach((carta, j) => {
      const esTope = j === col.length - 1;
      const enEscalera = marcada && marcada.col === i && j >= marcada.desde;
      const esPista = pista && pista.col === i && pista.desde === j;
      const el = crearCarta(carta, paloDe(carta),
        (esTope ? "" : "tapada") + (enEscalera ? " marcada" : "") +
        (esPista ? " pista" : ""));
      el.style.top = "calc(" + j + " * var(--encime))";
      el.onclick = e => { e.stopPropagation(); tocarColumna(i, j); };
      d.append(el);
    });
    mesa.append(d);
  });

  zonaLibres.innerHTML = "";
  libres.forEach((carta, i) => {
    if (carta) {
      const el = crearCarta(carta, paloDe(carta),
        (marcada && marcada.libre === i ? "marcada " : "") +
        (pista && pista.libre === i ? "pista" : ""));
      el.onclick = () => tocarLibre(i);
      zonaLibres.append(el);
    } else {
      const el = document.createElement("div");
      el.className = "celda";
      el.textContent = "libre";
      el.onclick = () => tocarLibre(i);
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

  const ayuda = $("ayuda-escalera");
  ayuda.hidden = !pista && !(marcada && nivelActual <= 6);
  if (pista) {
    ayuda.textContent = "☕ Doble tap a la carta del marquito amarillo y se mueve a donde te dije.";
  } else if (marcada && nivelActual <= 6) {
    ayuda.textContent = cuantasMarcadas() === 1
      ? "Traes una carta marcada. Toca una columna de color contrario, o dale doble tap para la libre."
      : "Traes una escalera de " + cuantasMarcadas() +
        ". Toca una columna de color contrario.";
  }

  $("fichas-saldo").textContent = "🁢 " + progreso.fichas;
  pintarMapa();
  pintarEntrevista();
  pintarObjetivo();
  pintarPagina();
  pintarMision();
}
function hayJugada() {
  if (puestas >= orden.length) return true;
  const siguiente = orden[puestas];
  if (libres.includes(siguiente)) return true;
  if (columnas.some(c => c[c.length - 1] === siguiente)) return true;
  if (libres.includes(null) && columnas.some(c => c.length)) return true;
  if (columnas.some(c => !c.length) &&
      (columnas.some(c => c.length) || libres.some(c => c))) return true;
  for (let i = 0; i < columnas.length; i++) {
    const col = columnas[i];
    for (let j = 0; j < col.length; j++) {
      if (!esEscalera(col, j)) continue;
      const guardada = marcada;
      marcada = { col: i, desde: j };
      const puede = columnas.some((c, k) => k !== i && c.length && puedeCaer(k));
      marcada = guardada;
      if (puede) return true;
    }
  }
  return false;
}

function revisarMesa() {
  if (!hayJugada()) {
    leo("pensando", "Esta partida ya se murió, campeón. No queda jugada. Deshaz una o reinicia el nivel, la mesa se reparte distinta.");
  }
}

// Sube carta y avisa
function colocar() {
  const colocada = orden[puestas];
  puestas++;
  marcada = null;
  pista = null;
  revisarCartaMeta(colocada);
  if (deshizo) { deshizo = false; }
  if (guia && guia[puestas]) {
    leo(puestas === orden.length ? "feliz" : "normal", guia[puestas]);
    if (puestas === orden.length) abrirTipeo();
  } else if (puestas === orden.length) {
    leo("feliz", "Eso. Todas en su lugar. Ahora la cerramos, tú eliges cómo.");
    abrirTipeo();
  } else {
    const etiqueta = colocada.startsWith("<") && !colocada.startsWith("</")
      ? etiquetaDe(colocada) : null;
    const primeraVez = etiqueta &&
      orden.slice(0, puestas - 1).every(c =>
        !c.startsWith("<") || c.startsWith("</") || etiquetaDe(c) !== etiqueta);
    leo("normal", primeraVez && PORQUE[etiqueta]
      ? PORQUE[etiqueta]
      : "Bien. Mira tu página arriba, ahí está el hueco que sigue.");
  }
  dibujar();
  revisarMesa();
}

function enIntro() {
  return intro && introPaso < intro.length - 1;
}

function esEscalera(col, desde) {
  for (let j = desde; j < col.length - 1; j++) {
    if (colorDe(col[j]) === colorDe(col[j + 1])) return false;
  }
  return true;
}

// Carta que traes marcada
function cartaMarcada() {
  return marcada.libre !== undefined
    ? libres[marcada.libre]
    : columnas[marcada.col][marcada.desde];
}

// Cuántas trae la escalera
function cuantasMarcadas() {
  return marcada.libre !== undefined
    ? 1 : columnas[marcada.col].length - marcada.desde;
}

// Cuántas puedes mover juntas
function capacidad(destino) {
  const libresVacias = libres.filter(c => !c).length;
  const colsVacias = columnas.filter((c, i) => !c.length && i !== destino).length;
  return (libresVacias + 1) * Math.pow(2, colsVacias);
}

// Tope dinámico por columna
function topeColumna() {
  if (nivelActual === 0) return 99;
  return Math.ceil(orden.length / columnas.length) + 1;
}

// ¿Cae ahí la marcada?
function puedeCaer(destino) {
  if (!marcada || marcada.col === destino) return false;
  const col = columnas[destino];
  if (cuantasMarcadas() > capacidad(destino)) return false;
  if (col.length + cuantasMarcadas() > topeColumna()) return false;
  return !col.length ||
    colorDe(col[col.length - 1]) !== colorDe(cartaMarcada());
}

// Mueve escalera a columna
function moverEscalera(destino) {
  recordar();
  const cartas = marcada.libre !== undefined
    ? [libres[marcada.libre]]
    : columnas[marcada.col].splice(marcada.desde);
  if (marcada.libre !== undefined) libres[marcada.libre] = null;
  columnas[destino].push(...cartas);
  marcada = null;
  pista = null;
  leo("normal", cartas.length > 1
    ? "Eso, escalera movida. Azul sobre dorado, dorado sobre azul."
    : "Ahí quedó. Fíjate qué se destapó.");
  dibujar();
  revisarMesa();
}

// Estaciona tope en libre
function aLaLibre(col) {
  const hueco = libres.indexOf(null);
  if (hueco < 0) {
    leo("pensando", "Celdas llenas. Esa no cabe en libre, hay que hacer escalera.");
    return;
  }
  recordar();
  libres[hueco] = col.pop();
  marcada = null;
  pista = null;
  leo("normal", "A la libre, sin escalas. Fíjate qué se destapó.");
  dibujar();
  revisarMesa();
}

// Ejecuta pista del café
function hacerPista() {
  if (pista.destino === "ases") {
    recordar();
    if (pista.libre !== undefined) {
      libres[pista.libre] = null;
    } else {
      columnas[pista.col].pop();
    }
    colocar();
  } else if (pista.destino === "libre") {
    aLaLibre(columnas[pista.col]);
  } else {
    marcada = { col: pista.col, desde: pista.desde };
    moverEscalera(pista.destino);
  }
}
// Tap en carta de columna
function tocarColumna(i, j) {
  if (enIntro()) {
    leo("pensando", "Espérame tantito, déjame terminar de contarte. Pícale al café.");
    return;
  }
  const col = columnas[i];
  if (!col.length && !marcada) return;
  const esTope = j === col.length - 1;
  const carta = col[j];

  const clave = i + ":" + j + ":" + carta;
  const ahora = Date.now();
  const doble = ultimoToque.clave === clave && ahora - ultimoToque.cuando < 400;
  const dobleTrasVacia = ultimoToque.autoVacia &&
    ultimoToque.carta === carta && ahora - ultimoToque.cuando < 400;
  ultimoToque = { clave, carta, cuando: ahora, autoVacia: false };

  if (doble && pista && pista.col === i && pista.desde === j) {
    hacerPista();
    return;
  }
  if ((doble || dobleTrasVacia) && esTope) {
    if (carta === orden[puestas]) {
      recordar();
      col.pop();
      colocar();
    } else {
      aLaLibre(col);
    }
    return;
  }

  if (marcada && marcada.col !== i && esTope) {
    if (puedeCaer(i)) { moverEscalera(i); return; }
    leo("pensando", cuantasMarcadas() > capacidad(i)
      ? "Esa escalera está muy larga para moverla de una vez. Libera celdas o una columna y se puede."
      : col.length + cuantasMarcadas() > topeColumna()
      ? "Ya se llenó esa columna, campeón. Ahí caben " + topeColumna() +
        " y ya van " + col.length +
        ". Estaciónala en una celda libre o busca otra columna."
      : "Ahí no cae. Azul sobre dorado, dorado sobre azul, como en el FreeCell.");
    return;
  }
  if (!col.length) return;

  if (pista && pista.col === i && pista.desde === j) {
    marcada = { col: i, desde: j };
    dibujar();
    return;
  }
  if (marcada && marcada.col === i && marcada.desde === j) {
    marcada = null;
    dibujar();    return;
  }
  if (!esEscalera(col, j)) {
    leo("pensando", "Esa no forma escalera, los colores no alternan. Busca donde azul y dorado se turnen.");
    return;
  }

  const vacia = columnas.findIndex((c, k) => !c.length && k !== i);
  const esSolaYSigue = j === col.length - 1 && carta === orden[puestas];
  if (vacia >= 0 && !esSolaYSigue) {
    marcada = { col: i, desde: j };
    if (puedeCaer(vacia)) {
      moverEscalera(vacia);
      ultimoToque = { clave: "", carta, cuando: Date.now(), autoVacia: true };
      return;
    }
    marcada = null;
  }
  marcada = { col: i, desde: j };
  dibujar();
}

// Tap en celda libre
function tocarLibre(i) {
  if (enIntro()) return;
  const carta = libres[i];
  const clave = "libre:" + i + ":" + carta;
  const ahora = Date.now();
  const doble = ultimoToque.clave === clave && ahora - ultimoToque.cuando < 400;
  ultimoToque = { clave, carta, cuando: ahora, autoVacia: false };

  if (doble && pista && pista.libre === i) { hacerPista(); return; }
  if (doble && carta === orden[puestas]) {
    recordar();
    libres[i] = null;
    colocar();
    return;
  }

  if (marcada && !carta) {
    if (cuantasMarcadas() > 1) {
      leo("pensando", "En la celda libre cabe una carta, no la escalera entera.");
      return;
    }
    recordar();
    libres[i] = columnas[marcada.col].pop();
    marcada = null;
    pista = null;
    leo("normal", "Guardada en celda libre. Fíjate qué se destapó.");
    dibujar();
    revisarMesa();
    return;
  }

  if (!carta) return;
  const vacia = columnas.findIndex(c => !c.length);
  if (vacia >= 0 && carta !== orden[puestas] &&
      !(pista && pista.libre === i)) {
    marcada = { libre: i };
    moverEscalera(vacia);
    return;
  }
  marcada = marcada && marcada.libre === i ? null : { libre: i };
  dibujar();
}

// Deshace la última jugada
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
  marcada = null;
  pista = null;
  cerrarPopup($("popup-tipeo"));
  $("btn-siguiente").hidden = true;
  leo("pensando", "Listo, como si no hubiera pasado. Piénsala con calma.");
  dibujar();
};

// Café: pista o intro
$("cafe").onclick = () => {
  if (enIntro()) {
    introPaso++;
    leo(introGestos[introPaso], intro[introPaso]);
    return;
  }
  if (puestas >= orden.length) return;
  cafes++;
  marcada = null;
  const siguiente = orden[puestas];

  const enLibre = libres.indexOf(siguiente);
  if (enLibre >= 0) {
    pista = { libre: enLibre, destino: "ases" };
    leo("pista", "☕ Ahí está tu café. La que sigue es " + siguiente +
      " y está en una celda libre, te la marqué. Doble tap y sube a los ases.");
    dibujar();
    return;
  }

  const col = columnas.findIndex(c => c.includes(siguiente));
  const donde = columnas[col].indexOf(siguiente);
  if (donde === columnas[col].length - 1) {
    pista = { col, desde: donde, destino: "ases" };
    leo("pista", "☕ Ahí está tu café. La que sigue es " + siguiente +
      ", te la marqué en amarillo. Doble tap y sube a los ases.");
    dibujar();
    return;
  }

  const tapa = columnas[col][columnas[col].length - 1];
  const destino = columnas.findIndex((c, k) =>
    k !== col && c.length && c.length < topeColumna() &&
    colorDe(c[c.length - 1]) !== colorDe(tapa));
  if (destino >= 0) {
    pista = { col, desde: columnas[col].length - 1, destino };
    leo("pista", "☕ Ahí está tu café. La que sigue es " + siguiente +
      ", pero la tapa " + tapa + ". Te marqué " + tapa +
      ": doble tap y lo mando a la columna del " +
      columnas[destino][columnas[destino].length - 1] + ".");
  } else {
    const vacia = columnas.findIndex((c, k) => !c.length && k !== col);
    if (vacia >= 0) {
      pista = { col, desde: columnas[col].length - 1, destino: vacia };
      leo("pista", "☕ Ahí está tu café. La que sigue es " + siguiente +
        ", pero la tapa " + tapa + ". Te lo marqué: doble tap y lo mando a la columna vacía.");
    } else if (libres.includes(null)) {
      pista = { col, desde: columnas[col].length - 1, destino: "libre" };
      leo("pista", "☕ Ahí está tu café. La que sigue es " + siguiente +
        ", pero la tapa " + tapa + ". Te lo marqué: doble tap y lo guardo en una celda libre.");
    } else {
      pista = null;
      leo("pensando", "☕ Uy. La que sigue es " + siguiente +
        " y está tapada, sin columna ni celda donde estacionar lo que la tapa. Deshaz una jugada y lo pensamos.");
    }
  }
  dibujar();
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
// ¿Objetivo pide modo IA?
function objetivoPideIA() {
  const o = progreso.objetivo;
  return o && o.fecha === fechaHoy() && !o.hecho && o.id.startsWith("ia-");
}

let cierre = null;

// Pedazo que te toca cerrar
function segmentoCierre() {
  const mundo = nivelActual === 0 ? 1 : Math.ceil(nivelActual / 6);
  const fraccion = mundo <= 2 ? 1 : mundo <= 4 ? 1 / 2 : 1 / 3;
  let fin = orden.length;
  while (fin > 0 && ["</body>", "</html>"].includes(orden[fin - 1])) fin--;
  let desde = fraccion === 1 ? 0 : fin - Math.ceil(fin * fraccion);
  while (desde > 0 && desde < fin &&
         !ABRE_PAQUETE.test(orden[desde]) && orden[desde] !== "<title>") {
    desde++;
  }
  return {
    desde, fin,
    antes: orden.slice(0, desde),
    cartas: orden.slice(desde, fin),
    despues: orden.slice(fin),
    rondasIA: mundo <= 2 ? 3 : mundo <= 4 ? 5 : 7
  };
}

// Vista con inicio y final
function pintarVistaCierre(escrito, destino) {
  pintarVista(
    cierre.antes.join("\n") + "\n" + escrito + "\n" +
    cierre.despues.join("\n"),
    destino);
}

// ¿El cierre es por objetivo?
let cierreEsObjetivo = false;

// Abre elección de cierre
function abrirTipeo(esObjetivo = false) {
  cierreEsObjetivo = esObjetivo;
  $("tipeo-titulo").textContent = esObjetivo
    ? "🎯 ¡Objetivo del día! ¿Cómo lo cerramos?"
    : "¿Cómo lo cerramos?";
  $("cierre-eleccion").hidden = false;
  $("tipeo-formulario").hidden = true;
  $("bloques").hidden = true;
  $("ia").hidden = true;
  $("tipeo-logro").hidden = true;
  $("tipeo-meta").scrollTop = 0;
  erroresTipeo = 0;
  cierre = segmentoCierre();
  $("btn-modo-tipeo").disabled = false;
  $("btn-modo-bloques").disabled = false;
  $("cierre-aviso").textContent = esObjetivo
    ? "Objetivo hecho. Ciérralo en clásica, bloques o IA, tú escoges."
    : "La clásica te enseña a escribirlo. La IA te enseña a revisarlo.";
  abrirPopup($("popup-tipeo"));
}

// Cierra nivel u objetivo
function completarNivel(modo, errores) {
  if (cierreEsObjetivo) {
    cierreEsObjetivo = false;
    $("tipeo-titulo").textContent = "🎯 ¡Objetivo cerrado!";
    $("cierre-eleccion").hidden = true;
    $("tipeo-formulario").hidden = true;
    $("bloques").hidden = true;
    $("ia").hidden = true;
    $("tipeo-logro").hidden = false;
    pintarVista(orden.join("\n"), $("tipeo-pagina"));
    $("tipeo-fichas").textContent =
      "🁢 +5 fichas del objetivo. Mañana hay otro, no faltes.";
    $("btn-tipeo-siguiente").textContent = "Seguir jugando →";
    leo("feliz", modo === "ia"
      ? "Objetivo cerrado y revisado. A seguir con la partida."
      : modo === "bloques"
        ? "Objetivo cerrado bloque por bloque. A seguir con la partida."
        : "Objetivo cerrado con tus deditos. A seguir con la partida.");
    dibujar();
    return;
  }
  const esEntrevista = entrevistaActual &&
    nivelActual === 100 + entrevistaActual.n;
  const ganadas = Math.max(1, 6 - cafes - errores);
  progreso.fichas += ganadas;
  if (esEntrevista) {
    marcarEntrevista(entrevistaActual.n, "clasica");
  } else if (!progreso.completados.includes(nivelActual)) {
    progreso.completados.push(nivelActual);
  }
  guardar();
  $("tipeo-titulo").textContent = esEntrevista
    ? "🎤✅ Entrevista clásica pasada" : "¡Mira lo que hiciste!";
  $("cierre-eleccion").hidden = true;
  $("tipeo-formulario").hidden = true;
  $("bloques").hidden = true;
  $("ia").hidden = true;
  $("tipeo-logro").hidden = false;
  pintarVista(orden.join("\n"), $("tipeo-pagina"));
  $("tipeo-fichas").textContent =
    "🁢 +" + ganadas + " fichas" +
    (cafes === 0 && errores === 0 ? ", limpio, sin café y sin errores. Así me gusta." : ".");
  $("btn-tipeo-siguiente").textContent = esEntrevista
    ? "Volver a entrevistas 🎤"
    : NIVELES[nivelActual + 1]
      ? "Siguiente nivel →" : "Volver al mapa 🗺";
  leo("feliz", esEntrevista
    ? "Eso es entregar un trabajo. Completa, sin ayudas."
    : nivelActual === 0
    ? "¡Eso! Tutorial completo. Ahí está tu página, mírala bien."
    : modo === "ia"
      ? "¿Ves? La IA propone y tú dispones. Esa página quedó bien porque la revisaste."
      : modo === "bloques"
        ? "¿Ves? Bloque por bloque y quedó. Así se escribe, en orden."
        : "¿Ves? Sí podías. Esa página la hiciste tú.");
  if (cafes <= 1) registrarObjetivo("sin-cafe");
  if (!errores) registrarObjetivo("tipeo");
  if (modo === "ia" && !errores) registrarObjetivo("ia-perfecto");
  $("btn-siguiente").hidden = false;
  pintarCasa();
  dibujar();
}
// Botón tras cerrar nivel
$("btn-tipeo-siguiente").onclick = () => {
  const seguir = $("btn-tipeo-siguiente").textContent.startsWith("Seguir");
  cerrarPopup($("popup-tipeo"));
  if (seguir) return;
  if (NIVELES[nivelActual + 1]) {
    cargarNivel(nivelActual + 1);
  } else {
    document.getElementById("mapa").scrollIntoView({ behavior: "smooth" });
  }
};
// ---------- Modo Clásica: tipeo ----------
// Pinta meta completa scrolleable.
// En entrevista no hay meta: se ve el encargo del cliente.
$("btn-modo-tipeo").onclick = () => {
  const esEntrevista = entrevistaActual &&
    nivelActual === 100 + entrevistaActual.n;
  $("tipeo-titulo").textContent = esEntrevista
    ? "🎤 Entrégala completa" : "Ahora tú, sin copiar";
  $("cierre-eleccion").hidden = true;
  $("tipeo-formulario").hidden = false;
  const meta = $("tipeo-meta");
  meta.innerHTML = "";
  if (esEntrevista) {
    meta.textContent = "📋 " + ENTREVISTAS[entrevistaActual.n].encargo;
  } else {
    const esBloque = c => ABRE_PAQUETE.test(c) || c === "<title>";
    const esEstructura = c =>
      ["<!DOCTYPE html>", "<html>", "<head>", "</head>", "<body>",
       "</body>", "</html>", "<br>", "<hr>", "</blockquote>",
       "</figure>", "</ul>", "</ol>", "</table>", "</form>",
       "</div>", "</script>"].includes(c) ||
      /^<(img|input|meta|link)[\s>]/.test(c);
    let renglon = [];
    const soltarRenglon = () => {
      if (!renglon.length) return;
      renglon.forEach(({ carta, hecha }) => {
        const span = document.createElement("span");
        span.className = "meta-carta" + (hecha ? " hecha" : "");
        span.textContent = carta;
        meta.append(span);
      });
      meta.append("\n");
      renglon = [];
    };
    const pintarCartas = (cartas, hecha) => {
      cartas.forEach(carta => {
        if (esBloque(carta) || esEstructura(carta)) soltarRenglon();
        renglon.push({ carta, hecha });
        if (esEstructura(carta) ||
            /^<\/(title|h1|h2|h3|p|li|td|th|label|button|option|figcaption|textarea|span|div|script)>$/.test(carta)) soltarRenglon();
      });
      soltarRenglon();
    };
    pintarCartas(cierre.antes, true);
    pintarCartas(cierre.cartas, false);
    pintarCartas(cierre.despues, true);
    const primera = meta.querySelector(".meta-carta:not(.hecha)");
    if (primera) primera.scrollIntoView({ block: "center" });
  }
  $("tipeo-input").value = "";
  tipeoAnterior = "";
  $("tipeo-resultado").textContent = "";
  pintarVistaCierre("", $("tipeo-vista"));
  $("tipeo-input").focus({ preventScroll: true });
};

// Normaliza carta pa comparar
function normalizarCarta(carta) {
  const limpia = carta.replace(/\s+/g, " ").trim();
  return limpia.startsWith("<") ? limpia.toLowerCase() : limpia;
}

let tipeoAnterior = "";
const tipeoInput = $("tipeo-input");
// Regaña si intentas copiar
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
  pintarVistaCierre(tipeoInput.value, $("tipeo-vista"));
});
$("tipeo-meta").addEventListener("copy", e => e.preventDefault());
$("tipeo-meta").addEventListener("contextmenu", e => e.preventDefault());

// Junta textos seguidos en uno
function fusionarTextos(cartas) {
  const fusionadas = [];
  cartas.forEach((carta, i) => {
    const anterior = fusionadas[fusionadas.length - 1];
    if (anterior && !carta.startsWith("<") &&
        !anterior.texto.startsWith("<")) {
      anterior.texto += " " + carta;
    } else {
      fusionadas.push({ texto: carta, indice: i });
    }
  });
  return fusionadas;
}

// Revisa lo tipeado contra meta.
// En entrevista no dice en qué carta: nomás que no coincide.
$("btn-revisar").onclick = () => {
  const escritas = fusionarTextos(
    ($("tipeo-input").value.match(/<[^>]+>|[^<]+/g) || [])
      .map(c => c.trim()).filter(c => c));
  const meta = fusionarTextos(cierre.cartas);
  let cual = -1;
  for (let i = 0; i < Math.max(escritas.length, meta.length); i++) {
    if (normalizarCarta(escritas[i]?.texto || "") !==
        normalizarCarta(meta[i]?.texto || "")) {
      cual = i;
      break;
    }
  }
  if (cual === -1) {
    completarNivel("clasica", erroresTipeo);
    return;
  }
  erroresTipeo++;
  const esEntrevista = entrevistaActual &&
    nivelActual === 100 + entrevistaActual.n;
  if (esEntrevista) {
    leo("pensando", "Todavía no es lo que pidió el cliente. " +
      "Relee el encargo y revisa tu página.");
    $("tipeo-resultado").textContent =
      "Todavía no. Algo no coincide con el encargo.";
    return;
  }
  const indiceMeta = meta[cual] ? meta[cual].indice : cierre.cartas.length - 1;
  const donde = cual === 0 ? "La primera carta"
    : cual === meta.length - 1 ? "La última carta"
    : "La carta " + (indiceMeta + 1);
  leo("pensando", "Casi. " + donde + ", fíjate bien cómo va. Todo lo que abre, cierra.");
  $("tipeo-resultado").textContent =
    "Todavía no. " + donde + " quedó distinta a la meta.";
  document.querySelectorAll(".meta-carta:not(.hecha)").forEach((span, i) => {
    span.classList.toggle("error", i === indiceMeta);
    if (i === indiceMeta) span.scrollIntoView({ block: "center", behavior: "smooth" });
  });
};
// ---------- Modo Clásica: bloques ----------
let bloquesPuestos = [], bloquesCharola = [], bloqueError = -1;

$("btn-modo-bloques").onclick = () => {
  $("tipeo-titulo").textContent = "🧱 Ármalo con bloques";
  $("cierre-eleccion").hidden = true;
  $("bloques").hidden = false;
  bloquesPuestos = [];
  bloqueError = -1;
  bloquesCharola = barajar(orden.map((carta, i) => i));
  $("bloques-resultado").textContent = "";
  pintarBloques();
};
function pintarBloques() {
  const puestos = $("bloques-puestos");
  puestos.innerHTML = "";
  bloquesPuestos.forEach((indice, pos) => {
    const btn = document.createElement("button");
    btn.className = "bloque palo-" + paloDe(orden[indice]) +
      (pos === bloqueError ? " error" : "");
    btn.textContent = orden[indice];
    btn.onclick = () => {
      bloquesPuestos.splice(pos, 1);
      bloquesCharola.push(indice);
      bloqueError = -1;
      pintarBloques();
    };
    puestos.append(btn);
  });

  const charola = $("bloques-charola");
  charola.innerHTML = "";
  bloquesCharola.forEach(indice => {
    const btn = document.createElement("button");
    btn.className = "bloque palo-" + paloDe(orden[indice]);
    btn.textContent = orden[indice];
    btn.onclick = () => {
      bloquesCharola = bloquesCharola.filter(i => i !== indice);
      bloquesPuestos.push(indice);
      bloqueError = -1;
      pintarBloques();
    };
    charola.append(btn);
  });

  pintarVista(bloquesPuestos.map(i => orden[i]).join("\n"),
    $("bloques-vista"));
}

$("btn-bloques-revisar").onclick = () => {
  if (bloquesPuestos.length < orden.length) {
    $("bloques-resultado").textContent =
      "Todavía te faltan " + (orden.length - bloquesPuestos.length) +
      " bloques en la charola.";
    return;
  }
  const cual = bloquesPuestos.findIndex((indice, pos) =>
    orden[indice] !== orden[pos]);
  if (cual === -1) {
    completarNivel("bloques", erroresTipeo);
    return;
  }
  erroresTipeo++;
  bloqueError = cual;
  leo("pensando", "Casi. El bloque " + (cual + 1) +
    " no va ahí. Pícalo y se regresa a la charola.");
  $("bloques-resultado").textContent =
    "Todavía no. Fíjate en el bloque marcado en amarillo.";
  pintarBloques();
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

// Recorta ventana de diez
function ventanaIA() {
  const cartas = cierre.cartas;
  const inicios = cartas
    .map((carta, i) => i)
    .filter(i => ABRE_PAQUETE.test(cartas[i]) || cartas[i] === "<title>" ||
      ["<!DOCTYPE html>", "<html>", "<head>", "</head>", "<body>",
       "<br>", "<hr>"].includes(cartas[i]));
  const libres = inicios.filter(i => !ia.usadas.has(i));
  const bolsa = libres.length ? libres : inicios;
  const desde = bolsa[Math.floor(Math.random() * bolsa.length)];
  ia.usadas.add(desde);
  const siguiente = inicios.find(i => i > desde);
  const hasta = Math.min(desde + 10, siguiente ?? cartas.length);
  return cartas.slice(desde, hasta);
}

// Arma ronda, mete error
function rondaIA(conError) {
  const cartas = ventanaIA();
  if (!conError) return { cartas, indiceError: -1, correcta: null };
  const candidatas = cartas
    .map((carta, i) => i)
    .filter(i => /^<\/?[a-z]/.test(cartas[i]));
  const i = candidatas[Math.floor(Math.random() * candidatas.length)];
  const original = cartas[i];
  let mala;
  if (original.startsWith("</")) mala = "<" + original.slice(2);
  else if (original.startsWith("<")) mala = "</" + original.slice(1);
  if (mala === original || cartas.filter(c => c === mala).length > 1) {
    const otras = [...new Set(cierre.cartas)].filter(c => c !== original);
    mala = otras[Math.floor(Math.random() * otras.length)];
  }
  cartas[i] = mala;
  return { cartas, indiceError: i, correcta: original };
}

// Arranca modo IA
$("btn-modo-ia").onclick = () => {
  $("tipeo-titulo").textContent = "🤖 Revisa a la IA";
  $("cierre-eleccion").hidden = true;
  $("ia").hidden = false;
  ia = { ronda: 0, errores: 0, usadas: new Set(),
    plan: barajar(Array.from({ length: cierre.rondasIA },
      (_, i) => i % 3 !== 2)) };
  siguienteRondaIA();
};

// Prepara la siguiente ronda
function siguienteRondaIA() {
  const { cartas, indiceError, correcta } = rondaIA(ia.plan[ia.ronda]);
  ia.cartas = cartas;
  ia.indiceError = indiceError;
  ia.correcta = correcta;
  ia.fase = "juzgar";
  $("ia-ronda").textContent =
    "Ronda " + (ia.ronda + 1) + " de " + ia.plan.length;
  $("ia-frase").textContent = cierre.desde
    ? "La IA dice que esta parte ya quedó. ¿Está bien o algo está mal?"
    : "La IA dice que ya quedó. ¿Está bien o algo está mal?";
  $("ia-resultado").textContent = "";
  $("ia-botones").hidden = false;
  $("ia-correcciones").hidden = true;
  pintarCartasIA();
}

// Dibuja cartas de ronda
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

// Avanza o termina juego
function pasarRondaIA(mensaje) {
  $("ia-resultado").textContent = mensaje;
  $("ia-botones").hidden = true;
  $("ia-correcciones").hidden = true;
  ia.fase = "pausa";
  setTimeout(() => {
    ia.ronda++;
    ia.corregida = -1;
    if (ia.ronda >= ia.plan.length) completarNivel("ia", ia.errores);
    else siguienteRondaIA();
  }, 1400);
}

// Jugador dice: está bien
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

// Jugador dice: está mal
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

// Toca carta, ofrece corrección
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
  const correcta = ia.correcta;
  const distractores =
    barajar([...new Set(cierre.cartas)].filter(c => c !== correcta))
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

// Pinta catálogo y botones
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
        progreso.tienda.palos === item.id;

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
          progreso.tienda.palos = item.id;
        }
        guardar();
        pintarTienda();
        dibujar();
      };
      fila.append(nombre, btn);
      zona.append(fila);
    });
  };

  pintar($("tienda-palos"), CATALOGO.palos, "palos");
  pintar($("tienda-reintentos"), CATALOGO.reintentos, "reintentos");
}

// Abre tienda al picar
$("fichas").onclick = () => {
  $("tienda-frase").textContent =
    "Pásale, pásale. Este es mi Centro Electrónico, aquí empezó todo. ¿Qué andas buscando?";
  pintarTienda();
  abrirPopup($("popup-tienda"));
};
// ---------- Objetivo del día ----------
// La diaria es un mini proyecto acorde a tu avance: un nivel
// de tus últimos 5 y una carta meta de ese nivel, como el
// "sube el 6 de trébol" del FreeCell. Nunca pide una carta
// de un nivel al que no has llegado.
function fechaDe(d) {
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function fechaHoy() {
  return fechaDe(new Date());
}
function semillaHoy() {
  const h = new Date();
  return h.getFullYear() * 372 + (h.getMonth() + 1) * 31 + h.getDate();
}
// Tu techo: el nivel que sigue al último que completaste.
function techoDiaria() {
  const hechos = progreso.completados.filter(n => n >= 1);
  const techo = hechos.length ? Math.max(...hechos) + 1 : 1;
  const ultimo = Math.max(...Object.keys(NIVELES).map(Number));
  return Math.min(techo, ultimo);
}
function objetivoDeHoy() {
  const semilla = semillaHoy();
  const techo = techoDiaria();
  // Tus últimos 5 niveles, del techo para atrás.
  const niveles = [];
  for (let n = techo; n >= Math.max(1, techo - 4); n--) {
    if (NIVELES[n]) niveles.push(n);
  }
  const nivel = niveles[semilla % niveles.length];
  // La carta meta sale del orden de ese nivel, sin el
  // esqueleto de siempre: nada de DOCTYPE ni </body>.
  const esqueleto = ["<!DOCTYPE html>", "<html>", "<head>", "<title>",
    "</title>", "</head>", "<body>", "</body>", "</html>"];
  const candidatas = NIVELES[nivel].orden.filter(c =>
    c.startsWith("<") && !esqueleto.includes(c));
  const carta = candidatas.length
    ? candidatas[Math.floor(semilla / 7) % candidatas.length]
    : NIVELES[nivel].orden[Math.floor(NIVELES[nivel].orden.length / 2)];
  const corta = carta.length > 30 ? carta.slice(0, 27) + "…" : carta;
  return {
    nivel, carta, semilla,
    texto: "Sube la carta " + corta + " · Nivel " + nivel
  };
}

// Objetivo del día en encabezado
function pintarObjetivo() {
  const o = progreso.objetivo;
  const deHoy = o && o.fecha === fechaHoy() && o.carta;
  $("btn-partida-dia").textContent =
    deHoy && o.hecho ? "✅ Partida hecha" : "📅 Partida del Día";
  // El encabezado ya no dice la semana: dice el objetivo.
  $("titulo-nivel").textContent = !deHoy
    ? NIVELES[nivelActual].semana
    : o.hecho ? "✅ Objetivo del día realizado"
    : "🎯 Objetivo del día: " + o.texto +
      (progreso.racha > 1 ? " · 🔥 " + progreso.racha + " días" : "");
  $("objetivo-mini").textContent = "";
}
// ¿Subió la carta meta?
function revisarCartaMeta(colocada) {
  const o = progreso.objetivo;
  if (!o || o.hecho || o.fecha !== fechaHoy()) return;
  if (nivelActual !== o.nivel || semillaActual !== o.semilla) return;
  if (colocada !== o.carta) return;
  o.hecho = true;
  progreso.fichas += 5;
  const fechaAyer = fechaDe(new Date(Date.now() - 86400000));
  progreso.racha = progreso.ultimoDia === fechaAyer
    ? progreso.racha + 1 : 1;
  progreso.ultimoDia = fechaHoy();
  guardar();
  pintarObjetivo();
  $("fichas-saldo").textContent = "🁢 " + progreso.fichas;
  leo("feliz", "¡Esa era! Objetivo del día hecho, +5 fichas. Ahora ciérralo como quieras.");
  if (!$("popup-tipeo").open) abrirTipeo(true);
}

// Llamadas viejas, inertes
function registrarObjetivo() {}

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

let entrevistaActual = null;
let iaEntrevista = null;

// ¿Ya desbloqueó esta entrevista?
function entrevistaDesbloqueada(n) {
  return progreso.completados.includes(ENTREVISTAS[n].desbloquea);
}

// ¿Ya pasó este modo?
function entrevistaPasada(n, modo) {
  return !!(progreso.entrevistas && progreso.entrevistas[n] &&
    progreso.entrevistas[n][modo]);
}

// Marca modo como pasado
function marcarEntrevista(n, modo) {
  progreso.entrevistas = progreso.entrevistas || {};
  progreso.entrevistas[n] = progreso.entrevistas[n] || {};
  progreso.entrevistas[n][modo] = true;
  guardar();
}

// Pinta botón de entrevistas
function pintarEntrevista() {
  const btn = $("btn-entrevista");
  const alguna = [1, 2, 3, 4, 5].some(entrevistaDesbloqueada);
  btn.disabled = !alguna;
  btn.textContent = alguna ? "🎤 Entrevistas" : "🔒 🎤 Entrevistas";
}

$("btn-entrevista").onclick = () => {
  leo("normal", "Siéntate derecho. Escoge entrevista y modo. " +
    "La clásica la construyes tú, la IA la revisas.");
  abrirMenuEntrevistas();
};

// Abre menú de entrevistas
function abrirMenuEntrevistas() {
  $("cafe").hidden = false;
  $("entrevistas-titulo").textContent = "🎤 Entrevistas";
  $("entrevistas-menu").hidden = false;
  $("entrevista-ia").hidden = true;
  const lista = $("entrevistas-lista");
  lista.innerHTML = "";
  [1, 2, 3, 4, 5].forEach(n => {
    const e = ENTREVISTAS[n], libre = entrevistaDesbloqueada(n);
    const fila = document.createElement("div");
    fila.className = "entrevista-fila";
    const nombre = document.createElement("strong");
    nombre.textContent = (libre ? "" : "🔒 ") + e.nombre +
      (libre ? "" : " · " + e.letrero);
    fila.append(nombre);
    [["clasica", "🎤 Clásica"], ["ia", "🤖 IA"]].forEach(([modo, txt]) => {
      const b = document.createElement("button");
      b.textContent = txt + (entrevistaPasada(n, modo) ? " ✅" : "");
      b.disabled = !libre || !e.orden;
      b.onclick = () => modo === "clasica"
        ? jugarEntrevistaClasica(n) : jugarEntrevistaIA(n);
      fila.append(b);
    });
    lista.append(fila);
  });
  abrirPopup($("popup-entrevistas"));
}
// Entra clásica sin ayudas
function jugarEntrevistaClasica(n) {
  const e = ENTREVISTAS[n];
  entrevistaActual = { n, modo: "clasica" };
  NIVELES[100 + n] = { semana: e.nombre, nombre: "🎤 Clásica",
    frase: e.encargo, orden: e.orden };
  cerrarPopup($("popup-entrevistas"));
  cargarNivel(100 + n);
  $("estructura").textContent = "";
  $("cafe").hidden = true;
}

// Empieza entrevista modo IA
function jugarEntrevistaIA(n) {
  entrevistaActual = { n, modo: "ia" };
  iaEntrevista = { n, i: 0, errores: 0 };
  leo("normal", "Le pedí tu encargo a la IA. Revisa bloque por " +
    "bloque: si está bien déjalo, si no, corrígelo tú.");
  pintarBloqueIA();
}

// Pinta bloque IA actual
function pintarBloqueIA() {
  const { n, i } = iaEntrevista;
  const bloques = ENTREVISTAS[n].bloquesIA;
  if (i >= bloques.length) {
    marcarEntrevista(n, "ia");
    entrevistaActual = null;
    leo("feliz", "¿Ves? La IA propone y tú dispones.");
    abrirMenuEntrevistas();
    return;
  }
  const b = bloques[i];
  $("entrevistas-titulo").textContent =
    ENTREVISTAS[n].nombre + " · 🤖 IA";
  $("entrevistas-menu").hidden = true;
  $("entrevista-ia").hidden = false;
  $("entrevista-ia-ronda").textContent =
    "Bloque " + (i + 1) + " de " + bloques.length;
  $("entrevista-ia-bloque").textContent = b.texto;
  $("entrevista-ia-correccion").hidden = true;
  $("entrevista-ia-input").value = "";
  $("entrevista-ia-resultado").textContent = "";
  $("btn-entrevista-bien").onclick = () => {
    if (!b.bien) {
      iaEntrevista.errores++;
      leo("pensando", "Ese traía error y se te fue. Siguiente.");
    }
    iaEntrevista.i++;
    pintarBloqueIA();
  };
  $("btn-entrevista-mal").onclick = () => {
    if (b.bien) {
      iaEntrevista.errores++;
      leo("pensando", "Ese estaba bien. No corrijas lo que no está mal.");
      iaEntrevista.i++;
      pintarBloqueIA();
      return;
    }
    $("entrevista-ia-correccion").hidden = false;
    $("entrevista-ia-input").focus({ preventScroll: true });
  };
  $("btn-entrevista-revisar").onclick = () => {
    const norm = s => s.replace(/\s+/g, " ").trim();
    if (norm($("entrevista-ia-input").value) === norm(b.corregido)) {
      iaEntrevista.i++;
      pintarBloqueIA();
    } else {
      iaEntrevista.errores++;
      $("entrevista-ia-resultado").textContent =
        "Todavía no. Revísalo con calma.";
    }
  };
}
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
    progreso.completados.filter(n => n >= 1 && n <= 42).length / 6);
  const etapas = [
    "Cimientos por poner",
    "Cimientos puestos",
    "Muros levantados",
    "Puerta puesta",
    "Ventanas puestas",
    "Techo puesto",
    "Luz conectada, nomás falta el sello",
    "La casa está completa, con luz en la ventana y sello del quetzal"
  ];
  const etapa = Math.min(semanasHechas, 7);
  const foto = document.createElement("img");
  foto.src = "img/casa-" + etapa + "-ancho.jpeg";
  foto.alt = "La casa: " + etapas[etapa].toLowerCase();
  $("casa-dibujo").replaceChildren(foto);
  $("casa-texto").textContent = etapas[etapa];
}

// ---------- Controles ----------
// Botones del mapa cargan nivel
document.querySelectorAll("[data-nivel]").forEach(btn => {
  btn.onclick = () => cargarNivel(Number(btn.dataset.nivel));
});
// Reinicia misma mano sembrada
$("btn-reiniciar").onclick = () => cargarNivel(nivelActual, semillaActual);
// Avanza al siguiente nivel
$("btn-siguiente").onclick = () => cargarNivel(nivelActual + 1);
// Baja hasta el mapa
$("btn-mapa").onclick = () =>
  document.getElementById("mapa").scrollIntoView({ behavior: "smooth" });
// Abre el tutorial guiado
$("btn-tutorial").onclick = () => cargarNivel(0);
// Sigue donde ibas pendiente
$("btn-historia").onclick = () => {
  const todos = Array.from({ length: 43 }, (_, i) => i);
  const siguiente = todos.find(n => !progreso.completados.includes(n)) ?? 1;
  cargarNivel(siguiente);
};
// Carga diaria según avance
$("btn-partida-dia").onclick = () => {
  if (!progreso.objetivo || progreso.objetivo.fecha !== fechaHoy()
      || !progreso.objetivo.carta) {
    const datos = objetivoDeHoy();
    progreso.objetivo = { fecha: fechaHoy(), nivel: datos.nivel,
      carta: datos.carta, texto: datos.texto,
      semilla: datos.semilla, hecho: false };
    guardar();
  }
  const o = progreso.objetivo;
  if (o.hecho) {
    pintarObjetivo();
    leo("normal", "La partida de hoy ya la hiciste, campeón. Vuelve mañana y hay otra. Si quieres seguir jugando, ahí está Historia.");
    document.getElementById("juego").scrollIntoView({ behavior: "smooth" });
    return;
  }
  cargarNivel(o.nivel, o.semilla);
  pintarObjetivo();
  leo("normal", "Hoy nomás te pido esto: " + o.texto.toLowerCase() +
    ". No tienes que terminar la partida.");
};
// ---------- Arranque ----------
pintarCasa();
cargarNivel(progreso.completados.length ? 1 : 0);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
