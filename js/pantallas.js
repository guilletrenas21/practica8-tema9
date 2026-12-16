// Contenido de cada estado del Human Benchmark (comun a JS y jQuery)

var RAYO = '<svg viewBox="0 0 24 24" width="90" height="90" aria-hidden="true"><path fill="#fff" d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';

function pantalla(estado, ms) {
  if (estado === "inicio") {
    return RAYO +
      "<h1>Human Benchmark</h1>" +
      "<p>Prueba de tiempo de reacción</p>" +
      "<p>Cuando la pantalla se ponga roja, pulsa lo más rápido que puedas.</p>" +
      '<span class="empezar">Empezar</span>';
  }
  if (estado === "esperando") {
    return '<div class="puntos"><span></span><span></span><span></span></div>' +
      "<h1>Espera al rojo...</h1>" +
      "<p>No pulses todavía</p>";
  }
  if (estado === "rojo") {
    return "<h1>¡Pulsa!</h1>";
  }
  if (estado === "pronto") {
    return "<h1>¡Demasiado pronto!</h1>" +
      "<p>Has pulsado antes de que la pantalla se pusiera roja.</p>" +
      "<p>Pulsa para intentarlo otra vez</p>";
  }
  // estado "resultado"
  var nota = ms < 250 ? "¡Muy rápido!" : (ms < 350 ? "Buen tiempo" : "Puedes mejorar");
  return RAYO +
    "<h1>" + ms + " ms</h1>" +
    "<p>" + nota + "</p>" +
    "<p>Pulsa para intentarlo otra vez</p>";
}
