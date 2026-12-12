/*
 * Pomodoro: 25 minutos de concentración con tu mascota.
 *
 * - Guarda la HORA DE FIN (no cuenta segundos): si la pestaña queda oculta y el
 *   navegador frena los temporizadores, el tiempo sigue siendo el real.
 * - El título de la pestaña muestra el tiempo restante: lo ves aunque estés en otra.
 * - Si recargas la página, el pomodoro sigue donde iba.
 * - Prueba rápida sin esperar 25 minutos: abre index.html?minutos=0.2
 */
Mascota.agregarFuncion({
  nombre: "pomodoro",
  iniciar(M) {
    const pedido = Number(new URLSearchParams(location.search).get("minutos"));
    const MINUTOS = pedido > 0 ? pedido : 25;

    let pomodoro = M.leer("pomodoro", null);
    let intervalo = null;

    const reloj = document.createElement("span");
    reloj.className = "reloj";
    reloj.hidden = true;
    M.elemento.append(reloj);

    const etiquetaEmpezar = `🍅 Concentrarme ${MINUTOS} min`;
    const alternar = () => (pomodoro ? detener() : empezar());
    const boton = M.boton({ etiqueta: etiquetaEmpezar, alPulsar: alternar });

    // Cuando la mascota flota, también hay un botón 🍅 en su ventanita.
    let botonFlotante = null;
    function pintarBotones() {
      boton.textContent = pomodoro ? "⏹ Detener pomodoro" : etiquetaEmpezar;
      if (botonFlotante) {
        botonFlotante.textContent = pomodoro ? "⏹" : "🍅";
        botonFlotante.setAttribute("aria-label", pomodoro ? "Detener pomodoro" : `Concentrarme ${MINUTOS} minutos`);
        botonFlotante.title = botonFlotante.getAttribute("aria-label");
      }
    }
    M.en("flotar:inicio", ({ documento, barra }) => {
      botonFlotante = documento.createElement("button");
      botonFlotante.type = "button";
      botonFlotante.addEventListener("click", alternar);
      barra.append(botonFlotante);
      pintarBotones();
    });
    M.en("flotar:fin", () => (botonFlotante = null));

    function empezar() {
      pomodoro = Nucleo.crearPomodoro(MINUTOS, Date.now());
      if (!pomodoro) return;
      M.guardar("pomodoro", pomodoro);
      M.concentrada(true);
      M.hablar("pomodoroInicio");
      M.emitir("pomodoro:inicio", { minutos: MINUTOS });
      correr();
    }

    function correr() {
      pintarBotones();
      clearInterval(intervalo);
      intervalo = setInterval(tic, 1000);
      tic();
    }

    function limpiar() {
      clearInterval(intervalo);
      pomodoro = null;
      M.guardar("pomodoro", null);
      M.concentrada(false);
      reloj.hidden = true;
      pintarBotones();
    }

    function detener() {
      limpiar();
      document.title = M.nombre;
      M.decir("Listo, lo dejamos aquí.");
    }

    function terminar() {
      const minutos = pomodoro ? pomodoro.minutos : MINUTOS;
      limpiar();
      document.title = `✅ ¡Terminaste! · ${M.nombre}`;
      M.sonar("fin");
      M.reaccionar("feliz", 2000);
      M.hablar("pomodoroFin", { ms: 9000 });
      M.emitir("pomodoro:fin", { minutos });
    }

    function tic() {
      if (!pomodoro) return;
      const ahora = Date.now();
      if (Nucleo.pomodoroTerminado(pomodoro, ahora)) return terminar();
      const texto = Nucleo.formatearTiempo(Nucleo.restanteMs(pomodoro, ahora));
      reloj.textContent = texto;
      reloj.hidden = false;
      document.title = `🍅 ${texto} · ${M.nombre}`;
    }

    // Al volver a la pestaña, revisar en el acto (los temporizadores pudieron ir lentos).
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tic();
    });

    if (pomodoro) {
      M.concentrada(true);
      correr();
    }
  },
});
