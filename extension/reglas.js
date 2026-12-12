/*
 * reglas.js — la lógica pura de Pepa en la extensión (nada de pantalla).
 * La usa pepa.js y la prueban tests/extension.test.js con `node --test`.
 *
 * Los 15 stickers y cuándo sale cada uno:
 *   1 saludo      al abrir la primera página (cada 30 min como mucho)
 *   2 feliz       cuando la tocas
 *   3 concentrada durante el pomodoro
 *   4 dato        de vez en cuando suelta un dato curioso
 *   5 regano      te advierte si la tocas seguido (o en pleno pomodoro)
 *   6 enojada     al 3.er toque seguido se enoja, y sigue brava si la sigues tocando
 *   7 curiosa     al despertarla
 *   8 cansada     de noche, de vez en cuando
 *   9 come        de vez en cuando se sienta y se come una papita de su cabeza
 *  10 arrastrada  mientras la arrastras (en espejo hacia la izquierda)
 *  11 normal      medita, tranquila
 *  12 agotada     cada 4 pomodoros del día: pausa larga
 *  13 dormida     tras un rato sin que muevas el mouse ni el teclado, o una siesta corta
 *  14 habla       mientras dice algo
 *  15 logro       ¡eso! terminaste un pomodoro
 */
var ReglasPepa = {
  MINUTOS: 25,
  TOQUES_PARA_ADVERTIR: 2,
  TOQUES_PARA_ENOJARSE: 3,
  VENTANA_TOQUES_MS: 6000,
  ENOJO_DURA_MS: 15000, // después de enojarse, un rato sigue brava si la vuelves a tocar
  SIESTA_MIN_MS: 25000,
  SIESTA_MAX_MS: 50000,
  SALUDO_CADA_MS: 30 * 60 * 1000,

  // ── Pomodoro: se guarda la HORA DE FIN, así todas las pestañas muestran lo mismo ──
  crearPomodoro(minutos, ahora) {
    return { minutos, fin: ahora + minutos * 60 * 1000 };
  },
  restanteMs(pomodoro, ahora) {
    return pomodoro ? Math.max(0, pomodoro.fin - ahora) : 0;
  },
  terminado(pomodoro, ahora) {
    return !!pomodoro && ahora >= pomodoro.fin;
  },
  // 90 s → "01:30". Nunca muestra 00:00 antes de terminar.
  formatear(ms) {
    const s = Math.ceil(Math.max(0, ms) / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  },
  // Cuenta los pomodoros del día; al cambiar de día vuelve a empezar.
  sumarPomodoro(guardado, hoy) {
    const n = guardado && guardado.dia === hoy ? guardado.n : 0;
    return { dia: hoy, n: n + 1 };
  },
  esPausaLarga(n) {
    return n > 0 && n % 4 === 0;
  },

  // ── Qué imagen va ─────────────────────────────────────────────────────────
  // Gana, en orden: dormida, arrastrada, la reacción del momento, el pomodoro,
  // que esté hablando y, si no, la normal.
  imagen({ dormida, arrastrada, reaccion, enPomodoro, hablando }) {
    if (dormida) return "dormida";
    if (arrastrada) return "arrastrada";
    if (reaccion) return reaccion;
    if (enPomodoro) return "concentrada";
    if (hablando) return "habla";
    return "normal";
  },

  // ── Toques ────────────────────────────────────────────────────────────────
  toquesRecientes(tiempos, ahora) {
    return (tiempos || []).filter((t) => ahora - t < this.VENTANA_TOQUES_MS);
  },
  // Qué hace al tocarla, según los toques seguidos (últimos 6 s):
  //   1 → feliz (en pleno pomodoro, regaña)
  //   2 → advierte ("a la próxima me enojo")
  //   3 o más → se enoja; y por 15 s, si la vuelves a tocar, sigue enojada
  reaccionAlToque(cantidadToques, enPomodoro, recienEnojada) {
    if (cantidadToques >= this.TOQUES_PARA_ENOJARSE || recienEnojada) return { cara: "enojada", frases: "enojo" };
    if (cantidadToques >= this.TOQUES_PARA_ADVERTIR) return { cara: "regano", frases: "advertencia" };
    if (enPomodoro) return { cara: "regano", frases: "regano" };
    return { cara: "feliz", frases: "toque" };
  },

  // ── Sueño, saludo y ocio ──────────────────────────────────────────────────
  esDeNoche(hora) {
    return hora >= 21 || hora < 6;
  },
  // Se duerme si no la usas: 5 min de día, 2 de noche. Nunca en pleno pomodoro.
  debeDormir({ dormida, enPomodoro, hora, msSinActividad }) {
    if (dormida || enPomodoro) return false;
    return msSinActividad >= (this.esDeNoche(hora) ? 2 : 5) * 60 * 1000;
  },
  debeSaludar(ultimoSaludo, ahora) {
    return typeof ultimoSaludo !== "number" || ahora - ultimoSaludo >= this.SALUDO_CADA_MS;
  },
  // Qué hace cuando está ociosa. `gesto` dice cómo se mueve:
  //   "sentarse" → se sienta y se come una papita;  "siesta" → duerme un ratico sola.
  // De día: 30 % papita, 30 % ocurrencia, 20 % dato, 20 % siesta.
  // De noche: 40 % cansada, 40 % siesta, 20 % papita.
  elegirOcio(hora, azar) {
    const a = azar();
    const papita = { cara: "come", frases: "aburrida", gesto: "sentarse" };
    const siesta = { cara: "dormida", frases: "siesta", gesto: "siesta" };
    if (this.esDeNoche(hora)) {
      if (a < 0.4) return { cara: "cansada", frases: "cansada" };
      return a < 0.8 ? siesta : papita;
    }
    if (a < 0.3) return papita;
    if (a < 0.6) return { cara: "habla", frases: "ocurrencia" };
    if (a < 0.8) return { cara: "dato", frases: "datoCurioso" };
    return siesta;
  },
  // Cada 1 a 3 minutos.
  esperaOcioMs(azar) {
    return Math.round((1 + azar() * 2) * 60 * 1000);
  },
  // Cuánto dura una siesta: entre 25 y 50 segundos.
  duracionSiestaMs(azar) {
    return Math.round(this.SIESTA_MIN_MS + azar() * (this.SIESTA_MAX_MS - this.SIESTA_MIN_MS));
  },

  // ── Utilidades ────────────────────────────────────────────────────────────
  limitar(pos, tam, vista) {
    const x = Math.min(Math.max(0, pos.x), Math.max(0, vista.ancho - tam.ancho));
    const y = Math.min(Math.max(0, pos.y), Math.max(0, vista.alto - tam.alto));
    return { x, y };
  },
  elegir(lista, azar) {
    return lista[Math.floor(azar() * lista.length)];
  },

  FRASES: {
    saludo: ["¡Hola, Cami! Llegaste justo a tiempo, parce.", "Buenas, Cami. ¿Arrancamos?", "Hola, parce. Respira, siéntate derecha y vamos."],
    toque: ["¡Ey! Cuidado con las papitas, parce.", "Sí, sí, aquí estoy. Siempre estoy.", "Parce, eso hace cosquillas. Vuelve a lo tuyo."],
    advertencia: ["Ya, parce… a la próxima me enojo.", "Ojo, Cami, que me estás cansando.", "Una más y me pongo brava, ¿oíste?", "Parce, deja de tocarme tanto."],
    enojo: ["¡OYE! Ya, parce, deja de tocarme.", "¡OYE! Las papitas no son juguete.", "¡Que no, parce! ¡Me vas a desordenar las papitas!", "Grrr… estoy echando humo, ¿no ves?", "¡Ya! Me voy a quejar con Recursos Humanos.", "Toca otra vez y te cobro cada toque, parce."],
    regano: ["¡Ojito! Estamos en pomodoro, parce.", "Ojito, ojito… vuelve a lo tuyo.", "No me distraigas, que te estoy cuidando."],
    inicio: ["¡A trabajar, parce! 25 minutos sin celular.", "Arrancamos. Una sola tarea.", "Enfócate, Cami. Yo vigilo."],
    fin: ["¡Eso, mamona! Te ganaste 5 minutitos.", "¡Te ganaste 5 minutitos, parce!", "Bien hecho, Cami. Lo sabía."],
    pausaLarga: ["¡Ven pues! Cuatro pomodoros: 15 minutos de descanso.", "Pausa larga, parce. Párate y come algo."],
    detener: ["Listo, lo dejamos aquí."],
    dormir: ["z z z… papitas… z z z", "Me voy a descansar un ratico, parce."],
    despertar: ["¡Hola de nuevo! No me dormí, estaba meditando.", "Uy, ¿qué me perdí?", "Ya volví, parce. ¿Avanzaste?"],
    aburrida: ["Mmm… mientras tanto me como una papita.", "Crunch, crunch… ¿qué? Es mía.", "Me aburrí, parce. Esta papita me entiende.", "Me siento un momentico… ñam, de mi propia cabeza.", "¿Es raro comerme mis papitas? Igual están deliciosas.", "Crunch. Perdón, ¿decías algo?"],
    siesta: ["Una siestica de 5 minuticos… z z z", "Cierro los ojos un momento, no me estoy durmiendo…", "Modo ahorro de energía, parce. z z z"],
    finSiesta: ["¡Ay! Me quedé dormida. ¿Qué me perdí?", "Siesta terminada. Como nueva, parce.", "Uy, soñé que era un paquete de chitos."],
    ocurrencia: [
      "¿Sabías que soy 100 % papa y 0 % paciencia?",
      "Si el código funciona a la primera, desconfía, parce.",
      "Yo no tengo estrés, tengo sal.",
      "Mis gafas no son de adorno: veo tus pestañas abiertas.",
      "Commit chiquito, alegría grande.",
      "Un vaso de agua, Cami. Yo no puedo, me ablando.",
      "Dicen que soy crocante por fuera y sabia por dentro.",
      "¿Otra pestaña? Ya van más que mis papitas.",
      "Respira, parce. Hasta el wifi se cae a veces.",
      "Si te aburres, mírame. Soy entretenida, ¿cierto?",
    ],
    datoCurioso: [
      "Dato: la papa viene de los Andes. Somos de acá, parce.",
      "El método Pomodoro se llama así por un reloj de cocina con forma de tomate.",
      "El primer 'bug' fue una polilla real atrapada en un computador, en 1947.",
      "JavaScript se creó en unos 10 días, en 1995. Por eso a veces es raro.",
    ],
    cansada: ["Ya es tarde, parce. No te acuestes tan tarde.", "Qué sueño… ¿y si dejamos algo para mañana?"],
  },
};

if (typeof module !== "undefined") module.exports = ReglasPepa;
