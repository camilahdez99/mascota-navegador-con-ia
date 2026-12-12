/*
 * personaje.js — Pepa, la mascota de Cami.
 *
 * Una bolsita de papel kraft llena de papitas doradas, con gafas de sabelotodo.
 * Me acompaña mientras estudio y trabajo.
 *
 * Su dibujo son las 15 ilustraciones de su hoja de stickers (personaje/pepa-*.png).
 * Abajo, en dibujo.imagenes, dice qué sticker va en cada momento.
 */
const PERSONAJE = {
  nombre: "Pepa",
  descripcion: "Una bolsita de papitas sabelotodo, calmada y regañona, que me acompaña mientras estudio y trabajo.",

  frases: {
    // Categorías que pide el proyecto
    saludo: [
      "¡Hola, Cami! Llegaste justo a tiempo, parce.",
      "Buenas, Cami. Ya organicé mentalmente todo lo que vas a hacer hoy.",
      "¡Cami! Te estaba esperando. Yo siempre llego primero, obvio.",
      "Hola, parce. Respira, siéntate derecha y arrancamos.",
    ],
    toque: [
      "¡Ey! Cuidado con las papitas, parce.",
      "¿Qué pasó? Estoy pensando, no me desconcentres.",
      "Sí, sí, aquí estoy. Siempre estoy.",
      "Parce, eso hace cosquillas. Vuelve a lo tuyo.",
      "¿Me tocaste para preguntarme algo? Pregunta, yo sé.",
    ],
    ocio: [
      "Toma awita, parce. El cerebro también se seca.",
      "Ojo con esa espalda. Siéntate bien, Cami.",
      "Mientras tanto me como una papita. Una sola, lo prometo.",
      "Dato: parpadear también es productivo. Hazlo.",
      "Estira esos brazos, parce. Yo espero, soy muy paciente.",
    ],
    dormir: [
      "z z z… papitas… z z z",
      "Me voy a descansar un ratico. No toques nada, parce.",
      "Cerrando los ojitos… pero sigo vigilando, ¿oíste?",
    ],
    despertar: [
      "¡Hola de nuevo! No me dormí, estaba meditando.",
      "Ya volví, parce. ¿Avanzaste o te distrajiste?",
      "Uy, ¿cuánto dormí? Bueno, a lo que vinimos.",
      "De vuelta y con energía. ¿Seguimos, Cami?",
    ],
    pomodoroInicio: [
      "¡A trabajar, parce! 25 minutos sin celular.",
      "Arrancamos. Una sola tarea, nada de saltar entre pestañas.",
      "Enfócate, Cami. Yo vigilo que no te distraigas.",
      "Listo el reloj. Tú puedes, y si no, yo te regaño.",
    ],
    pomodoroFin: [
      "¡Te ganaste 5 minutitos, parce!",
      "Bien hecho, Cami. Lo sabía, nunca me equivoco.",
      "Descanso merecido. Levántate y estira las piernas.",
      "Terminaste. Ahora sí, toma awita y vuelve en 5.",
    ],

    // Categorías extra de Pepa (se usan con M.hablar("categoria") desde una función)
    pausaLarga: [
      "¡Ven pues! Te ganaste una pausa larga, parce.",
      "Cuatro pomodoros seguidos. Ahora sí, 15 minutos de descanso.",
      "Párate, camina, come algo. El código no se va a ir.",
      "Pausa larga. Yo me quedo aquí cuidando, tranquila.",
    ],
    distraccion: [
      "¡Ojito! Eso no parece la tarea, parce.",
      "¿Otra vez el celular? Te estoy viendo, Cami.",
      "Ojito, ojito… vuelve a lo tuyo.",
      "Cerramos esa pestaña y seguimos, ¿cierto?",
    ],
    aburrida: [
      "Mmm… mientras tanto me como una papita.",
      "Crunch, crunch… ¿qué? Es mía, yo me la gané.",
      "Qué silencio. Una papita para pasar el rato.",
      "Me aburrí, parce. Esta papita me entiende.",
    ],
    advertencia: [
      "Ya, parce… a la próxima me enojo.",
      "Ojo, Cami, que me estás cansando.",
      "Una más y me pongo brava, ¿oíste?",
      "Parce, deja de tocarme tanto.",
    ],
    enojo: [
      "¡OYE! Ya, parce, deja de tocarme.",
      "¡OYE! Las papitas no son juguete.",
      "Una vez más y me voy a dormir, ¿oíste?",
      "Ya, ya. Respira, Cami. Yo también.",
    ],
    datoCurioso: [
      "Dato: la papa viene de los Andes. Somos de acá, parce.",
      "El método Pomodoro se llama así por un reloj de cocina con forma de tomate.",
      "El primer 'bug' fue una polilla real atrapada en un computador, en 1947.",
      "JavaScript se creó en unos 10 días, en 1995. Por eso a veces es raro.",
      "Tu cerebro gasta cerca del 20% de tu energía. Aliméntalo, parce.",
    ],
    despedida: [
      "¡Chau, por la sombrita!",
      "Buen trabajo hoy, parce. Descansa.",
      "Nos vemos mañana. Yo guardo las papitas.",
      "Chau, Cami. Y no te acuestes tarde, ¿oíste?",
    ],
    logro: [
      "¡Eso, mamona!",
      "¡Eso, parce! Yo sabía que podías.",
      "Tarea lista. Te lo dije, nunca me equivoco.",
      "¡Eso, mamona! Otra racha más.",
    ],
  },

  dibujo: {
    // Las 15 ilustraciones de su hoja de stickers, cada una para un momento.
    // normal, feliz, dormida, arrastrada, concentrada y habla las cambia la
    // mascota sola; las demás las usa funciones/caras.js con M.reaccionar("nombre").
    imagenes: {
      normal: "personaje/pepa-normal.png",           // 11 · medita, tranquila
      saludo: "personaje/pepa-saludo.png",           // 1  · saluda al abrir
      feliz: "personaje/pepa-feliz.png",             // 2  · salta feliz cuando la tocas
      concentrada: "personaje/pepa-concentrada.png", // 3  · durante el pomodoro
      dato: "personaje/pepa-dato.png",               // 4  · sabelotodo: suelta un dato
      regano: "personaje/pepa-regano.png",           // 5  · te regaña si la tocas en pleno pomodoro
      enojada: "personaje/pepa-enojada.png",         // 6  · la tocaste demasiado
      curiosa: "personaje/pepa-curiosa.png",         // 7  · pregunta al despertar
      cansada: "personaje/pepa-cansada.png",         // 8  · cansada, de noche
      come: "personaje/pepa-come.png",               // 9  · aburrida, se come una papita
      arrastrada: "personaje/pepa-arrastrada.png",   // 10 · corre cuando la mueves (en espejo hacia la izquierda)
      agotada: "personaje/pepa-agotada.png",         // 12 · después de 4 pomodoros: pausa larga
      dormida: "personaje/pepa-dormida.png",         // 13 · dormida
      habla: "personaje/pepa-habla.png",             // 14 · mientras dice algo
      logro: "personaje/pepa-logro.png",             // 15 · ¡eso! terminaste un pomodoro
    },
  },
};

// No borres esta línea: la usan las pruebas (node --test).
if (typeof module !== "undefined") module.exports = PERSONAJE;
