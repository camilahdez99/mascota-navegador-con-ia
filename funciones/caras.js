/*
 * Caras: Pepa pone el sticker que va con cada momento.
 *
 * - Al abrir, saluda (sticker 1).
 * - Si la tocas seguido (2.º y 3.er toque en 6 segundos), te advierte (5).
 *   Al 4.º se enoja (6); después, por 15 segundos, cualquier toque vuelve a advertir.
 * - Si la tocas en pleno pomodoro, te regaña (5) con una frase de "distraccion".
 * - Al despertar, pregunta qué se perdió (7).
 * - Al terminar un pomodoro: ¡eso! (15). Cada 4 pomodoros del día, agotada (12)
 *   y te pide la pausa larga.
 * - De vez en cuando, si no estás en un pomodoro: se come una papita (9) o
 *   suelta un dato (4); de noche, se ve cansada (8). Respeta el botón de charla.
 *
 * Las imágenes y sus nombres están en personaje/personaje.js (dibujo.imagenes).
 * Lo demás lo cambia la mascota sola: feliz (2), corre (10), concentrada (3),
 * medita (11), dormida (13) y habla (14).
 */
Mascota.agregarFuncion({
  nombre: "caras",

  reglas: {
    TOQUES_PARA_ADVERTIR: 2,
    TOQUES_PARA_ENOJARSE: 4,
    VENTANA_TOQUES_MS: 6000,
    ENOJO_DURA_MS: 15000,

    // Los toques que siguen contando: los de los últimos 6 segundos.
    toquesRecientes(tiempos, ahora) {
      return (tiempos || []).filter((t) => ahora - t < this.VENTANA_TOQUES_MS);
    },

    // Qué hace al tocarla: null = nada extra (la mascota ya se pone feliz sola).
    reaccionAlToque(cantidadToques, enPomodoro, recienEnojada) {
      if (cantidadToques >= this.TOQUES_PARA_ENOJARSE) return { cara: "enojada", frases: "enojo" };
      if (cantidadToques >= this.TOQUES_PARA_ADVERTIR || recienEnojada) return { cara: "regano", frases: "advertencia" };
      if (enPomodoro) return { cara: "regano", frases: "distraccion" };
      return null;
    },

    // Cuenta los pomodoros del día: al cambiar de día vuelve a empezar.
    sumarPomodoro(guardado, hoy) {
      const n = guardado && guardado.dia === hoy ? guardado.n : 0;
      return { dia: hoy, n: n + 1 };
    },

    // Cada 4 pomodoros toca la pausa larga.
    esPausaLarga(n) {
      return n > 0 && n % 4 === 0;
    },

    // Qué hace cuando está ociosa. De noche (21:00 a 5:59) se ve cansada.
    elegirOcio(hora, azar) {
      if (hora >= 21 || hora < 6) return { cara: "cansada", categoria: "ocio" };
      return azar() < 0.5 ? { cara: "come", categoria: "aburrida" } : { cara: "dato", categoria: "datoCurioso" };
    },

    // Cada cuánto, según el botón de charla. null = nunca.
    esperaOcioMs(charla, azar) {
      if (charla === "nunca") return null;
      const [min, max] = charla === "normal" ? [4, 8] : [8, 14];
      return Math.round((min + azar() * (max - min)) * 60 * 1000);
    },
  },

  iniciar(M, reglas) {
    const enPomodoro = () => M.leer("pomodoro", null) !== null;
    const hoy = () => new Date().toISOString().slice(0, 10);

    // Saludo al abrir (la frase la dice la mascota sola).
    M.reaccionar("saludo", 3500);

    // Toques: advierte si la tocas seguido, se enoja al 4.º y luego vuelve a advertir.
    let toques = [];
    let enojadaHasta = 0;
    M.en("toque", () => {
      const ahora = Date.now();
      toques = reglas.toquesRecientes(toques, ahora);
      toques.push(ahora);
      const r = reglas.reaccionAlToque(toques.length, enPomodoro(), ahora < enojadaHasta);
      if (!r) return;
      if (r.cara === "enojada") {
        toques = [];
        enojadaHasta = ahora + reglas.ENOJO_DURA_MS;
      }
      M.reaccionar(r.cara, r.cara === "enojada" ? 3000 : 2500);
      M.hablar(r.frases);
    });

    M.en("despierta", () => M.reaccionar("curiosa", 2500));

    M.en("pomodoro:fin", () => {
      const cuenta = reglas.sumarPomodoro(M.leer("caras:pomodoros", null), hoy());
      M.guardar("caras:pomodoros", cuenta);
      if (reglas.esPausaLarga(cuenta.n)) {
        M.reaccionar("agotada", 6000);
        M.hablar("pausaLarga", { ms: 9000 });
      } else {
        M.reaccionar("logro", 3500);
      }
    });

    // Ocio: una papita, un dato o cansancio, cada tanto.
    function programarOcio() {
      const ms = reglas.esperaOcioMs(M.leer("charla", "poca"), Math.random);
      if (ms === null) return setTimeout(programarOcio, 60 * 1000); // revisa si cambiaste la charla
      setTimeout(() => {
        if (!document.hidden && !M.estaDormida() && !enPomodoro()) {
          const ocio = reglas.elegirOcio(new Date().getHours(), Math.random);
          M.reaccionar(ocio.cara, 4500);
          M.hablar(ocio.categoria);
        }
        programarOcio();
      }, ms);
    }
    programarOcio();
  },
});
