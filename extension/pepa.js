/*
 * pepa.js — pone a Pepa encima de cada página que abres, sin ventana aparte.
 *
 * - Vive dentro de un "Shadow DOM": una cajita aislada, para que los estilos de
 *   la página no la dañen ni ella dañe la página.
 * - El pomodoro se guarda en chrome.storage: si cambias de pestaña o de página,
 *   el tiempo sigue igual en todas.
 * - Usa los 15 stickers: reglas.js dice cuándo sale cada uno.
 * - Arrástrala a donde quieras (corre en espejo según la dirección). Tócala y te
 *   responde: feliz, te regaña en pleno pomodoro o se enoja si la tocas mucho.
 * - Si no usas el computador un rato, se duerme; al tocarla, despierta curiosa.
 * - Cada 1 a 3 minutos hace algo: se sienta y se come una papita de su cabeza,
 *   suelta un dato o una ocurrencia, o toma una siesta corta; de noche se ve cansada.
 * - Se mueve con CSS: tiembla enojada, se sienta a masticar y suelta "z" dormida.
 * - Pasa el mouse por encima para ver sus botones: 💬 conversar, 🍅 pomodoro y ✕ esconderla.
 * - El chat usa Groq a través de fondo.js: la clave nunca entra a esta página.
 */
(function () {
  "use strict";
  if (window.top !== window || document.getElementById("pepa-mascota")) return;

  const R = ReglasPepa;
  const img = (n) => chrome.runtime.getURL(`img/${n}.png`);
  const almacen = chrome.storage.local;
  const TAM = 120;

  // ── La cajita aislada ──────────────────────────────────────────────────────
  const anfitrion = document.createElement("div");
  anfitrion.id = "pepa-mascota";
  const sombra = anfitrion.attachShadow({ mode: "closed" });
  sombra.innerHTML = `
    <style>
      :host { all: initial; }
      .pepa {
        position: fixed; z-index: 2147483647; width: ${TAM}px; touch-action: none;
        user-select: none; cursor: grab; font-family: system-ui, sans-serif;
      }
      .pepa.arrastrando { cursor: grabbing; }
      .pepa > img.foto { display: block; width: 100%; height: auto; pointer-events: none; -webkit-user-drag: none; transform-origin: 50% 100%; }
      /* Gestos: cada uno anima una propiedad distinta (scale, rotate, translate) para que no choquen. */
      .pepa[data-cara="enojada"] > img.foto { animation: pepa-temblar .09s linear 10, pepa-inflarse .35s ease-out; }
      .pepa.sentada > img.foto { animation: pepa-sentarse .4s ease-out forwards, pepa-masticar .45s .45s ease-in-out infinite; }
      .pepa[data-cara="dormida"] > img.foto { animation: pepa-respirar 3s ease-in-out infinite; }
      .pepa[data-cara="feliz"] > img.foto { animation: pepa-saltar .4s ease-out; }
      @keyframes pepa-temblar { 0%, 100% { translate: 0 0; } 25% { translate: -4px 0; } 75% { translate: 4px 0; } }
      @keyframes pepa-inflarse { 50% { scale: 1.1; } }
      @keyframes pepa-sentarse { to { scale: 1.07 .84; } }
      @keyframes pepa-masticar { 0%, 100% { rotate: -2deg; } 50% { rotate: 2deg; } }
      @keyframes pepa-respirar { 0%, 100% { scale: 1 1; } 50% { scale: 1.03 .97; } }
      @keyframes pepa-saltar { 40% { translate: 0 -10px; } }
      .zzz { position: absolute; top: 6px; right: 14px; display: none; color: #3B2416; font: 700 16px system-ui, sans-serif; pointer-events: none; }
      .pepa[data-cara="dormida"] .zzz { display: block; opacity: 0; animation: pepa-zeta 3s ease-in infinite; }
      .pepa[data-cara="dormida"] .zzz:nth-of-type(2) { animation-delay: 1s; right: 6px; }
      .pepa[data-cara="dormida"] .zzz:nth-of-type(3) { animation-delay: 2s; right: 22px; }
      @keyframes pepa-zeta { 0% { opacity: 0; translate: 0 0; scale: .7; } 25% { opacity: 1; } 100% { opacity: 0; translate: 10px -34px; scale: 1.3; } }
      @media (prefers-reduced-motion: reduce) {
        .pepa > img.foto, .pepa .zzz { animation: none !important; }
        .pepa[data-cara="dormida"] .zzz { opacity: 1; }
      }
      .burbuja {
        position: absolute; bottom: calc(100% - 6px); left: 0;
        width: max-content; max-width: 220px; padding: 7px 11px; border-radius: 14px;
        background: #FFF8EC; color: #3B2416; border: 2px solid #3B2416;
        font-size: 13px; line-height: 1.3; display: none;
      }
      .burbuja.visible { display: block; }
      .burbuja.derecha { left: auto; right: 0; } /* cerca del borde derecho, crece hacia la izquierda */
      .reloj {
        position: absolute; left: 50%; bottom: -4px; transform: translateX(-50%);
        padding: 2px 10px; border-radius: 999px; background: #3B2416; color: #FFF8EC;
        font: 600 13px system-ui, sans-serif; font-variant-numeric: tabular-nums;
      }
      .reloj[hidden] { display: none; }
      .acciones {
        position: absolute; top: 0; right: -8px; display: flex; flex-direction: column; gap: 4px;
        opacity: 0; transition: opacity .15s;
      }
      .pepa:hover .acciones, .pepa:focus-within .acciones { opacity: 1; }
      .acciones button {
        width: 32px; height: 32px; border-radius: 999px; border: 2px solid #3B2416;
        background: #FFF8EC; color: #3B2416; font-size: 15px; cursor: pointer; padding: 0;
      }
      .acciones button:focus-visible { outline: 3px solid #D9921F; outline-offset: 2px; }
      /* El chat. Ojo: sus mensajes usan clases "msj-…": la clase "pepa" ya es de Pepa. */
      .chat {
        position: absolute; bottom: calc(100% + 6px); right: 0; width: 310px; box-sizing: border-box;
        border-radius: 18px; background: #FFF8EC; color: #3B2416; border: 2px solid #3B2416;
        box-shadow: 0 10px 28px rgba(59, 36, 22, .22);
        font: 14px/1.45 system-ui, sans-serif; display: none; cursor: auto; overflow: hidden;
      }
      .chat.abierto { display: block; animation: pepa-abrir .16s ease-out; }
      .chat.izquierda { right: auto; left: 0; }   /* Pepa pegada al borde izquierdo */
      .chat.abajo { bottom: auto; top: calc(100% + 6px); } /* Pepa pegada arriba */
      @keyframes pepa-abrir { from { opacity: 0; translate: 0 6px; } }
      .chat-cabeza {
        display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 12px;
        background: #F7C948; border-bottom: 2px solid #3B2416; font-weight: 700;
      }
      .chat-cabeza img { width: 26px; height: 26px; }
      .chat-cabeza span { flex: 1; }
      .chat .cerrar-chat { min-width: 32px; min-height: 32px; border-radius: 999px; background: #FFF8EC; font-size: 14px; }
      .chat ol {
        list-style: none; margin: 0; padding: 12px; max-height: min(300px, 45vh); overflow-y: auto;
        display: flex; flex-direction: column; gap: 10px; overscroll-behavior: contain;
      }
      .chat li { max-width: 88%; overflow-wrap: anywhere; white-space: pre-line; }
      .chat li.msj-yo {
        align-self: flex-end; padding: 8px 12px; border-radius: 16px 16px 4px 16px;
        background: #F7C948; border: 1px solid #D9A92F;
      }
      .chat li.msj-pepa { align-self: flex-start; display: flex; gap: 6px; align-items: flex-end; max-width: 94%; }
      .chat li.msj-pepa img { width: 26px; height: 26px; flex: none; }
      .chat li.msj-pepa .texto {
        padding: 9px 12px; border-radius: 16px 16px 16px 4px; background: #fff;
        border: 1px solid #CFA57A; box-shadow: 0 1px 2px rgba(59, 36, 22, .08);
      }
      .chat li.msj-pepa.error .texto { background: #FFF0E6; border-color: #D97B4A; }
      .chat li.msj-pepa strong { font-weight: 700; color: #7A3E12; }
      .chat li.vacio { align-self: stretch; max-width: none; text-align: center; color: #6B4A33; padding: 6px 0; }
      .chat .puntos span { display: inline-block; animation: pepa-punto 1s infinite; }
      .chat .puntos span:nth-child(2) { animation-delay: .15s; }
      .chat .puntos span:nth-child(3) { animation-delay: .3s; }
      @keyframes pepa-punto { 0%, 60%, 100% { translate: 0 0; opacity: .4; } 30% { translate: 0 -4px; opacity: 1; } }
      .chat form { display: flex; gap: 6px; padding: 10px; border-top: 1px solid #E8D3B5; background: #FFF3DD; }
      .chat input {
        flex: 1; min-width: 0; font: inherit; padding: 8px 12px; border-radius: 999px;
        border: 2px solid #3B2416; background: #fff; color: #3B2416;
      }
      .chat input:disabled { opacity: .6; }
      .chat button { font: inherit; min-width: 44px; min-height: 38px; border-radius: 999px; border: 2px solid #3B2416; background: #F7C948; color: #3B2416; cursor: pointer; padding: 0; }
      .chat input:focus-visible, .chat button:focus-visible { outline: 3px solid #D9921F; outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) { .chat.abierto, .chat .puntos span { animation: none; } }
    </style>
    <div class="pepa" role="img" aria-label="Pepa, tu mascota">
      <div class="burbuja" aria-live="polite"></div>
      <div class="chat" role="dialog" aria-label="Conversar con Pepa">
        <div class="chat-cabeza"><img class="cara-chat" alt=""><span>Pepa</span>
          <button type="button" class="cerrar-chat" aria-label="Cerrar el chat" title="Cerrar (Esc)">✕</button></div>
        <ol aria-live="polite"><li class="vacio">Pregúntame lo que quieras, parce. 🍟</li></ol>
        <form>
          <label for="pepa-pregunta" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Tu mensaje</label>
          <input id="pepa-pregunta" type="text" autocomplete="off" maxlength="500" placeholder="Escríbele a Pepa…">
          <button type="submit" aria-label="Enviar">➤</button>
        </form>
      </div>
      <img class="foto" alt="">
      <span class="zzz" aria-hidden="true">z</span><span class="zzz" aria-hidden="true">z</span><span class="zzz" aria-hidden="true">Z</span>
      <span class="reloj" hidden></span>
      <div class="acciones">
        <button type="button" class="conversar" aria-label="Conversar con Pepa" title="Conversar">💬</button>
        <button type="button" class="pomodoro" aria-label="Empezar pomodoro de 25 minutos" title="Pomodoro 25 min">🍅</button>
        <button type="button" class="esconder" aria-label="Esconder a Pepa en esta página" title="Esconder aquí">✕</button>
      </div>
    </div>`;
  const caja = sombra.querySelector(".pepa");
  const foto = sombra.querySelector("img.foto");
  const burbuja = sombra.querySelector(".burbuja");
  const reloj = sombra.querySelector(".reloj");
  const botonPomodoro = sombra.querySelector(".pomodoro");
  const botonEsconder = sombra.querySelector(".esconder");
  const botonConversar = sombra.querySelector(".conversar");
  const chat = sombra.querySelector(".chat");
  const listaChat = chat.querySelector("ol");
  const formChat = chat.querySelector("form");
  const campoChat = chat.querySelector("input");
  const botonCerrarChat = chat.querySelector(".cerrar-chat");
  chat.querySelector(".cara-chat").src = img("normal");
  document.documentElement.append(anfitrion);

  // ── Estado ────────────────────────────────────────────────────────────────
  let pomodoro = null;
  let pos = null;
  let reaccion = null;
  let marcaReaccion = null;
  let arrastre = null;
  let mirando = "derecha";
  let dormida = false;
  let hablando = false;
  let toques = [];
  let enojadaHasta = 0;
  let ultimaActividad = Date.now();

  function pintar() {
    const clave = R.imagen({ dormida, arrastrada: !!(arrastre && arrastre.movio), reaccion, enPomodoro: !!pomodoro, hablando });
    const ruta = img(clave);
    if (foto.getAttribute("src") !== ruta) foto.src = ruta;
    if (caja.dataset.cara !== clave) caja.dataset.cara = clave; // las animaciones de CSS se fijan en esto
    foto.style.transform = clave === "arrastrada" && mirando === "izquierda" ? "scaleX(-1)" : "";
    botonPomodoro.textContent = pomodoro ? "⏹" : "🍅";
    botonPomodoro.setAttribute("aria-label", pomodoro ? "Detener pomodoro" : "Empezar pomodoro de 25 minutos");
    botonPomodoro.title = pomodoro ? "Detener pomodoro" : "Pomodoro 25 min";
  }

  function reaccionar(nombre, ms) {
    const marca = {};
    reaccion = nombre;
    marcaReaccion = marca;
    pintar();
    setTimeout(() => {
      if (marcaReaccion === marca) reaccion = null;
      pintar();
    }, ms || 1500);
  }

  let temporizadorBurbuja = null;
  let temporizadorHablando = null;
  function decir(texto, ms) {
    burbuja.textContent = texto; // textContent: nunca HTML
    if (!chat.classList.contains("abierto")) burbuja.classList.add("visible"); // con el chat abierto, habla ahí
    clearTimeout(temporizadorBurbuja);
    temporizadorBurbuja = setTimeout(() => burbuja.classList.remove("visible"), ms || Math.min(8000, 2500 + texto.length * 45));
    // Mientras dice algo, pone la cara de hablar (sticker 14) si no hay otra reacción.
    hablando = true;
    pintar();
    clearTimeout(temporizadorHablando);
    temporizadorHablando = setTimeout(() => {
      hablando = false;
      pintar();
    }, 600 + texto.length * 55);
  }
  // Elige una frase al azar sin repetir la última que dijo.
  let ultimaFrase = null;
  function hablar(categoria, ms) {
    const lista = R.FRASES[categoria] || [];
    const opciones = lista.length > 1 ? lista.filter((f) => f !== ultimaFrase) : lista;
    const frase = R.elegir(opciones, Math.random);
    if (!frase) return;
    ultimaFrase = frase;
    decir(frase, ms);
  }

  // ── Posición ──────────────────────────────────────────────────────────────
  function colocar(x, y) {
    pos = R.limitar({ x, y }, { ancho: caja.offsetWidth || TAM, alto: caja.offsetHeight || TAM }, { ancho: innerWidth, alto: innerHeight });
    caja.style.left = pos.x + "px";
    caja.style.top = pos.y + "px";
    burbuja.classList.toggle("derecha", pos.x + TAM / 2 > innerWidth / 2); // que la burbuja no se salga de la pantalla
    chat.classList.toggle("izquierda", pos.x + TAM / 2 <= innerWidth / 2); // y el chat tampoco
    chat.classList.toggle("abajo", pos.y < 360);
  }
  addEventListener("resize", () => pos && colocar(pos.x, pos.y));

  // ── Arrastrar y tocar ─────────────────────────────────────────────────────
  caja.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button") || e.target.closest(".chat")) return;
    const r = caja.getBoundingClientRect();
    arrastre = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY, ultimaX: e.clientX, movio: false };
    caja.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  caja.addEventListener("pointermove", (e) => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    if (!arrastre.movio && Math.hypot(e.clientX - arrastre.x0, e.clientY - arrastre.y0) < 5) return;
    if (!arrastre.movio) {
      arrastre.movio = true;
      caja.classList.add("arrastrando");
    }
    const paso = e.clientX - arrastre.ultimaX;
    if (Math.abs(paso) > 2) {
      arrastre.ultimaX = e.clientX;
      mirando = paso < 0 ? "izquierda" : "derecha";
    }
    colocar(e.clientX - arrastre.dx, e.clientY - arrastre.dy);
    pintar();
  });
  function soltar(e) {
    if (!arrastre || (e && e.pointerId !== arrastre.id)) return;
    const seMovio = arrastre.movio;
    arrastre = null;
    caja.classList.remove("arrastrando");
    pintar();
    if (seMovio) almacen.set({ posicion: pos });
    else tocar();
  }
  caja.addEventListener("pointerup", soltar);
  caja.addEventListener("pointercancel", () => {
    arrastre = null;
    caja.classList.remove("arrastrando");
    pintar();
  });

  function tocar() {
    actividad();
    caja.classList.remove("sentada");
    if (dormida) return despertar();
    const ahora = Date.now();
    toques = R.toquesRecientes(toques, ahora);
    toques.push(ahora);
    const r = R.reaccionAlToque(toques.length, !!pomodoro, ahora < enojadaHasta);
    if (r.cara === "enojada") {
      toques = []; // vuelve a contar: los siguientes toques son advertencias otra vez
      enojadaHasta = ahora + R.ENOJO_DURA_MS;
    }
    reaccionar(r.cara, r.cara === "enojada" ? 3500 : r.cara === "regano" ? 2500 : 1500);
    hablar(r.frases);
  }

  // ── Sueño ─────────────────────────────────────────────────────────────────
  function actividad() {
    ultimaActividad = Date.now();
  }
  for (const ev of ["pointerdown", "keydown", "wheel", "pointermove"]) {
    addEventListener(ev, actividad, { passive: true, capture: true });
  }
  let temporizadorSiesta = null;
  function dormir(categoria) {
    clearTimeout(temporizadorSiesta);
    caja.classList.remove("sentada");
    dormida = true;
    reaccion = null;
    pintar();
    hablar(categoria || "dormir", 4000);
  }
  // Una siesta corta: se duerme sola y se despierta sola (o antes, si la tocas).
  function siesta() {
    dormir("siesta");
    temporizadorSiesta = setTimeout(() => {
      if (!dormida) return;
      dormida = false;
      reaccionar("curiosa", 2500);
      hablar("finSiesta");
    }, R.duracionSiestaMs(Math.random));
  }
  function despertar() {
    clearTimeout(temporizadorSiesta);
    dormida = false;
    actividad();
    reaccionar("curiosa", 2500);
    hablar("despertar");
  }
  setInterval(() => {
    if (document.hidden) return;
    const quiere = R.debeDormir({ dormida, enPomodoro: !!pomodoro, hora: new Date().getHours(), msSinActividad: Date.now() - ultimaActividad });
    if (quiere) dormir();
  }, 15000);

  // ── Ocio: papita, dato, ocurrencia, siesta o cansancio, cada 1 a 3 minutos ──
  function hacerOcio() {
    const ocio = R.elegirOcio(new Date().getHours(), Math.random);
    if (ocio.gesto === "siesta") return siesta();
    if (ocio.gesto === "sentarse") {
      // Se sienta, se come una papita de su cabeza y se vuelve a parar.
      const dura = 6000;
      caja.classList.add("sentada");
      setTimeout(() => caja.classList.remove("sentada"), dura);
      reaccionar(ocio.cara, dura);
      hablar(ocio.frases, dura);
      return;
    }
    reaccionar(ocio.cara, 4500);
    hablar(ocio.frases);
  }
  function programarOcio() {
    setTimeout(() => {
      const ocupada = dormida || pomodoro || reaccion || (arrastre && arrastre.movio) || chat.classList.contains("abierto");
      if (!document.hidden && !ocupada) hacerOcio();
      programarOcio();
    }, R.esperaOcioMs(Math.random));
  }
  programarOcio();

  // ── Pomodoro (compartido entre pestañas) ──────────────────────────────────
  botonPomodoro.addEventListener("click", () => {
    if (pomodoro) {
      almacen.set({ pomodoro: null });
      hablar("detener");
    } else {
      if (dormida) {
        clearTimeout(temporizadorSiesta);
        dormida = false;
      }
      almacen.set({ pomodoro: R.crearPomodoro(R.MINUTOS, Date.now()) });
      hablar("inicio");
    }
  });

  let terminando = false;
  function tic() {
    if (!pomodoro) {
      reloj.hidden = true;
      return;
    }
    const ahora = Date.now();
    if (R.terminado(pomodoro, ahora)) return terminar();
    reloj.textContent = R.formatear(R.restanteMs(pomodoro, ahora));
    reloj.hidden = false;
  }
  function terminar() {
    if (terminando) return;
    terminando = true;
    const fin = pomodoro.fin;
    almacen.get(["pomodoro", "pomodorosHoy"], (g) => {
      terminando = false;
      // Sólo la primera pestaña que llega cuenta el pomodoro; las demás solo celebran.
      if (g.pomodoro && g.pomodoro.fin === fin) {
        const cuenta = R.sumarPomodoro(g.pomodorosHoy, new Date().toISOString().slice(0, 10));
        almacen.set({ pomodoro: null, pomodorosHoy: cuenta, ultimoFin: { cuando: Date.now(), pausaLarga: R.esPausaLarga(cuenta.n) } });
      }
    });
  }
  function celebrar(ultimoFin) {
    if (!ultimoFin || Date.now() - ultimoFin.cuando > 60000) return; // ya pasó: no celebrar al abrir otra página
    if (ultimoFin.pausaLarga) {
      reaccionar("agotada", 7000);
      hablar("pausaLarga", 9000);
    } else {
      reaccionar("logro", 4000);
      hablar("fin", 8000);
    }
  }
  setInterval(tic, 1000);

  // Lo que pasa en una pestaña llega a todas.
  chrome.storage.onChanged.addListener((cambios, area) => {
    if (area !== "local") return;
    if ("pomodoro" in cambios) {
      pomodoro = cambios.pomodoro.newValue || null;
      pintar();
      tic();
    }
    if ("ultimoFin" in cambios) celebrar(cambios.ultimoFin.newValue);
  });

  // ── Conversar con IA (Groq, a través de fondo.js) ─────────────────────────
  let historial = [];
  let pensando = false;

  function bajarAlFinal() {
    listaChat.scrollTop = listaChat.scrollHeight;
  }

  // Un mensaje nuevo al final de la charla. Todo con textContent: nunca se vuelve HTML.
  function agregarAlChat(quien, texto, { error = false } = {}) {
    const vacio = listaChat.querySelector(".vacio");
    if (vacio) vacio.remove();
    const li = document.createElement("li");
    if (quien === "yo") {
      li.className = "msj-yo";
      li.textContent = texto;
    } else {
      li.className = "msj-pepa" + (error ? " error" : "");
      const cara = document.createElement("img");
      cara.alt = "";
      cara.src = img(error ? "curiosa" : "habla");
      const globo = document.createElement("div");
      globo.className = "texto";
      // Las respuestas de la IA traen **negritas**: se pintan como <strong>, sin innerHTML.
      for (const parte of IaPepa.partesDelTexto(texto)) {
        if (parte.negrita) {
          const b = document.createElement("strong");
          b.textContent = parte.texto;
          globo.append(b);
        } else globo.append(parte.texto);
      }
      li.append(cara, globo);
    }
    listaChat.append(li);
    bajarAlFinal();
    return li;
  }

  // "Pepa está pensando…" con puntitos, mientras llega la respuesta.
  function mostrarPensando() {
    const li = agregarAlChat("pepa", "");
    li.classList.add("pensando");
    li.querySelector(".texto").innerHTML = '<span class="puntos" aria-label="Pepa está pensando"><span>•</span><span>•</span><span>•</span></span>'; // texto fijo nuestro
    return li;
  }

  function abrirChat() {
    chat.classList.add("abierto");
    burbuja.classList.remove("visible");
    if (dormida) despertar();
    bajarAlFinal();
    // Después del clic, por si la página intenta quedarse con el cursor.
    setTimeout(() => campoChat.focus(), 0);
  }
  function cerrarChat(devolverFoco) {
    if (!chat.classList.contains("abierto")) return;
    chat.classList.remove("abierto");
    if (devolverFoco) botonConversar.focus();
  }

  botonConversar.addEventListener("click", () => (chat.classList.contains("abierto") ? cerrarChat(false) : abrirChat()));
  botonCerrarChat.addEventListener("click", () => cerrarChat(true));

  // ── Escudo: que la página no se robe lo que escribes (mira escudo.js) ──────
  // escudo.js carga antes que la página y detiene las teclas y clics del chat antes
  // de que la página los vea; aquí le decimos qué es Pepa y qué hacer con las teclas.
  let ultimaTab = 0;
  let devoluciones = [];
  EscudoPepa.anfitrion = anfitrion;
  EscudoPepa.chatAbierto = () => chat.classList.contains("abierto");
  EscudoPepa.dentroDelChat = (e) => chat.contains(sombra.elementFromPoint(e.clientX, e.clientY));
  EscudoPepa.alTeclear = (e) => {
    actividad();
    if (e.key === "Tab") ultimaTab = Date.now();
    if (e.key === "Escape") cerrarChat(true);
  };
  // Un clic en la página, fuera de Pepa, cierra el chat (la charla se guarda).
  EscudoPepa.alTocarFuera = () => cerrarChat(false);
  // Algunas páginas se roban el cursor apenas lo pones en otro lado. Si el campo de
  // Pepa pierde el cursor sin que tú hayas hecho clic afuera, pulsado Tab o cambiado
  // de ventana (o a la barra de direcciones), se lo devolvemos.
  campoChat.addEventListener("blur", () => {
    setTimeout(() => {
      if (!chat.classList.contains("abierto")) return;
      if (!document.hasFocus()) return; // te fuiste a otra ventana o a la barra del navegador
      if (sombra.activeElement) return; // el cursor sigue dentro de Pepa (p. ej. el botón ➤)
      const ahora = Date.now();
      if (ahora - EscudoPepa.ultimoToqueFuera < 600 || ahora - ultimaTab < 600) return; // fuiste tú
      // Máximo 3 veces cada 2 segundos: si la página insiste, no peleamos para siempre.
      devoluciones = devoluciones.filter((t) => ahora - t < 2000);
      if (devoluciones.length >= 3) return;
      devoluciones.push(ahora);
      campoChat.focus();
    }, 0);
  });

  formChat.addEventListener("submit", (e) => {
    e.preventDefault();
    const pregunta = IaPepa.limpiarPregunta(campoChat.value);
    if (!pregunta || pensando) return;
    actividad();
    campoChat.value = "";
    agregarAlChat("yo", pregunta);
    const pensandoLi = mostrarPensando();
    pensando = true;
    campoChat.disabled = true; // una pregunta a la vez
    reaccionar("dato", 30000); // pensando, con cara de sabelotodo (sticker 4)
    chrome.runtime.sendMessage({ tipo: "chat", historial, pregunta }, (r) => {
      pensando = false;
      campoChat.disabled = false;
      pensandoLi.remove();
      reaccion = null;
      if (chat.classList.contains("abierto")) campoChat.focus();
      if (chrome.runtime.lastError || !r) {
        agregarAlChat("pepa", "Se me fue la señal, parce. Recarga la página e intenta otra vez.", { error: true });
        reaccionar("curiosa", 2500);
        return;
      }
      if (r.error) {
        agregarAlChat("pepa", r.error, { error: true });
        reaccionar("curiosa", 2500);
        return;
      }
      historial = IaPepa.agregarAlHistorial(historial, pregunta, r.texto);
      agregarAlChat("pepa", r.texto);
      // Con el chat abierto la respuesta ya está ahí; si lo cerraste, sale en la burbuja.
      decir(IaPepa.sinFormato(r.texto), 9000);
    });
  });

  // ── Esconder en esta página ───────────────────────────────────────────────
  botonEsconder.addEventListener("click", () => anfitrion.remove());

  // ── Arranque ──────────────────────────────────────────────────────────────
  almacen.get(["pomodoro", "posicion", "ultimoSaludo"], (g) => {
    pomodoro = g.pomodoro || null;
    const p = g.posicion || { x: innerWidth - TAM - 24, y: innerHeight - TAM - 40 };
    pintar();
    colocar(p.x, p.y);
    tic();
    // Saluda en la primera página que abres (y otra vez si pasaron 30 minutos).
    const ahora = Date.now();
    if (!pomodoro && R.debeSaludar(g.ultimoSaludo, ahora)) {
      almacen.set({ ultimoSaludo: ahora });
      reaccionar("saludo", 3500);
      hablar("saludo");
    }
  });
})();
