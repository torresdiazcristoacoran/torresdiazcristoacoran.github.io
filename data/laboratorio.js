// LABORATORIO · pruebas de mecánicas
// Para añadir una prueba nueva: copia un bloque { ... }, pégalo al final y cambia los textos.
// El número EXP-xx se pone solo, por orden.
//   nombre    → título corto de la prueba
//   problema  → el problema que querías resolver (1 frase)
//   solucion  → cómo lo resolviste (1 frase)
//   detalle   → explicación algo más larga para la vista ampliada (opcional)
//   motor     → Godot, Unity…
//   lenguaje  → GDScript, C#…
//   gif       → ruta del GIF, por ejemplo "media/lab/dash.gif" (vacío = hueco)
//   enlace    → itch.io, GitHub o vídeo (opcional)
window.LABORATORIO = [
  {
    nombre: "Fractured Loop (mi primer juego)",
    problema: "Un roguelite auto-battler como Loop Hero, pero en el que la armadura que equipas se ve puesta en el personaje.",
    solucion: "Lo conseguí, junto con el combate, las monedas, los mercaderes y un jefe; se quedó a medias por apuntar demasiado alto.",
    detalle: "Mi primer juego, con vista lateral: un chico parpadea y aparece en otro mundo lleno de slimes, duendes y cíclopes, atrapado en un bucle. Lo bueno: el equipo se viste de verdad, las monedas son muy satisfactorias y dibujé todos los enemigos, mi primer pixel art. Los errores: apunté demasiado alto, el inventario acabó en código espagueti, no mantuve el mismo tamaño de píxel y me apoyé demasiado en la IA. Hoy trabajo con un tamaño de sprite fijo, separo el código por responsabilidades, escribo yo el código y empiezo por proyectos pequeños.",
    motor: "Godot", lenguaje: "GDScript", gif: "media/lab/fractured_loop.gif", enlace: "fractured-loop.html"
  },
  {
    nombre: "Cajero futurista",
    problema: "¿Puedo hacer que una escena en pixel art se sienta viva, con luces y una cinta que nunca para?",
    solucion: "Luces animadas por capas que cambian en distintas direcciones y objetos que avanzan suaves por la cinta; la jugabilidad se quedó aparcada.",
    detalle: "Mi segundo proyecto: trabajas en la caja de un supermercado del futuro, clasificando productos bajo la vigilancia de una IA. Dibujé toda la escena en pixel art y la animé por capas para que las luces cambien en distintas direcciones. Los objetos avanzan por la cinta buscando su sitio detrás del anterior. Apunté demasiado alto con el dibujo, el código se complicó y la idea no me motivaba lo suficiente, así que se quedó en una escena animada. Aprendí a dar vida a una imagen y a comprobar que una idea me engancha antes de lanzarme.",
    motor: "Godot", lenguaje: "GDScript", gif: "media/lab/cajero_futurista.gif", enlace: "cajero-futurista.html"
  },
  {
    nombre: "Escuadra de naves",
    problema: "¿Puedo hacer un combate de naves en el que gane quien mejor se coloca, con formaciones y órdenes a cada nave?",
    solucion: "Sí: estrategia en tiempo real con formaciones y posicionamiento, más una base con taller y misiones. Quedó como prototipo.",
    detalle: "Estrategia en tiempo real y vista cenital: eliges la formación de tu escuadra y mandas a cada nave a su posición durante el combate. Empezó como un juego por turnos simultáneos, inspirado en Frozen Synapse, y al probarlo lo cambié a tiempo real. Entre combates eres un cazarrecompensas que acepta contratos y mejora sus naves en su base. Aprendí mucho pixel art dibujando las naves. Los errores: no definí bien la jugabilidad al principio y tuve que rehacerlo, el alcance era grande para un mes y me apoyé demasiado en la IA. Ahora apunto qué quiero desde el principio y pruebo la idea antes de construir encima.",
    motor: "Godot", lenguaje: "GDScript", gif: "media/lab/naves_turnos.gif", enlace: "naves-turnos.html"
  },
  {
    nombre: "Simulador de nave en primera persona",
    problema: "¿Se puede pilotar una nave y disparar a la vez desde la cabina, con una sola mano?",
    solucion: "Mezclé gravedad real con control arcade: sin giros bruscos ni vueltas en vertical, para que se maneje sin marear.",
    detalle: "Prototipo COCKPIT_TEST. Me inspiré en un juego de conducción que se maneja con una mano y en la novela Escuadrón. Con gravedad realista era casi imposible de pilotar, así que la nave no gira 180° de golpe ni da vueltas en vertical, y se vuela cerca de la superficie de un planeta. Ni así bastaba una mano: añadí W para subir la potencia de los motores, S para bajarla y espacio para frenar un poco, con una velocidad que se acumula como en el espacio. Fue mi primer contacto con el 3D por mi cuenta y aprendí a usar partículas en Godot. Se me hizo más largo de lo que esperaba: el 3D da mucho más trabajo. Me apoyé bastante en la IA para el código; lo entendía en un 90 %, pero ahora quiero escribirlo yo. La jugabilidad funciona; se quedó en prototipo, sin sonido ni música.",
    motor: "Godot", lenguaje: "GDScript", gif: "media/lab/simulador.gif", enlace: "simulador.html"
  },
  {
    nombre: "", problema: "", solucion: "", detalle: "",
    motor: "", lenguaje: "", gif: "", enlace: ""
  }
];
