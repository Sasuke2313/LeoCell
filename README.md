# 🦎 LeoCell

**Aprende HTML estilo FreeCell, semana a semana.**

Leo es un camaleón que siempre viste de blanco y siempre tiene café.
Siéntate a su mesa: acomoda las cartas-etiqueta en orden, mira cómo
tu página se arma en vivo, y después ciérrala tú, sin copiar.

## Cómo jugarlo

Entra al link y a jugar, no hay que instalar nada:

**[sasuke2313.github.io/LeoCell](https://sasuke2313.github.io/LeoCell/)**

## Android

También hay APK en las releases del repo. Descárgala, instálala
y juegas sin navegador. Tu progreso se guarda en tu aparato
con `localStorage`: sin cuentas, sin anuncios, sin rastreo.

## Cómo se juega

1. Leo te explica en dos frases
2. Acomodas las cartas en orden, estilo FreeCell, con 4 celdas libres
3. Tu página se va armando a un lado, en vivo
4. Al terminar escoges cómo cerrarla: tipeo, bloques o modo IA
5. Ganas fichas de dominó según cuántos cafés pediste

¿Atorado? Pídele a Leo: **"Organízame un café"** ☕

Ojo con la mesa: cada columna tiene tope, y del mundo 2 en adelante
ya no te marcan dónde cae la carta. Ahí decides tú, como en el
FreeCell de verdad, y las celdas libres se vuelven tu estacionamiento.

## Las 7 semanas · 42 niveles

| Semana | Mundo | Aprendes |
| --- | --- | --- |
| 1 | El Puerto | Estructura: `DOCTYPE`, `html`, `head`, `body` |
| 2 | La Cafetería | Texto: títulos, párrafos, énfasis |
| 3 | El Carro Rojo | Enlaces: `a`, `href`, rutas |
| 4 | El Taller del Arquitecto | Imágenes: `img`, `alt`, `figure` |
| 5 | El Dominó | Listas y tablas |
| 6 | El Estadio | Estructura semántica: `header`, `nav`, `main`, `footer` |
| 7 | El Consulado | Formularios y la partida final |

Cada semana que completas, se levanta una parte de la casa junto al mapa.

## Modos

- **Historia**: los 42 niveles en orden, con Leo de guía
- **Mesa Libre**: practica sin misión
- **Partida del Día**: una mano distinta cada fecha, con su carta meta.
  Si la subes, el objetivo queda hecho y lo cierras en tipeo,
  bloques o IA, igual que un nivel

## Estructura del proyecto

| Archivo | Qué trae |
| --- | --- |
| `index.html` | La mesa, los popups y el mapa |
| `style.css` | Cartas, columnas, palos y mundos |
| `script.js` | Niveles, reparto, jugadas, Leo y el cierre |
| `manifest.json` | Nombre, iconos y colores de la app |
| `sw.js` | El service worker pa que jale offline |
