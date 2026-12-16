// Datos y funciones comunes (JavaScript puro, sin jQuery)

// Lista de comidas: nombre y codigo de la imagen (Twemoji, fondo transparente)
var COMIDAS = [
  { n: "Pizza", c: "1f355" },
  { n: "Hamburguesa", c: "1f354" },
  { n: "Taco", c: "1f32e" },
  { n: "Sushi", c: "1f363" },
  { n: "Donut", c: "1f369" },
  { n: "Helado", c: "1f366" },
  { n: "Fresa", c: "1f353" },
  { n: "Sandia", c: "1f349" },
  { n: "Platano", c: "1f34c" },
  { n: "Manzana", c: "1f34e" },
  { n: "Aguacate", c: "1f951" },
  { n: "Croissant", c: "1f950" },
  { n: "Tarta", c: "1f370" },
  { n: "Patatas", c: "1f35f" },
  { n: "Pina", c: "1f34d" }
];

var COLOR_INICIAL = "#6c5ce7";

function urlComida(i) {
  return "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/" + COMIDAS[i].c + ".svg";
}

// Numero al azar distinto del actual (para que "Cambiar" siempre cambie)
function azar(excepto) {
  var i;
  do {
    i = Math.floor(Math.random() * COMIDAS.length);
  } while (i === excepto);
  return i;
}

// Mezcla un color con negro (dest = 0) o con blanco (dest = 255)
function mezcla(hex, dest, f) {
  var n = parseInt(hex.slice(1), 16);
  var r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function m(c) { return Math.round(c + (dest - c) * f); }
  return "rgb(" + m(r) + "," + m(g) + "," + m(b) + ")";
}

// Extra: 4 tonalidades del color elegido para toda la pagina
function tonos(hex) {
  return {
    "--base": hex,
    "--oscuro": mezcla(hex, 0, 0.45),
    "--claro": mezcla(hex, 255, 0.45),
    "--suave": mezcla(hex, 255, 0.85)
  };
}
