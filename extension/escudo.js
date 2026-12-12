/*
 * escudo.js — protege el chat de Pepa de las páginas que "se roban" el teclado.
 *
 * Pepa vive en una cajita aislada (Shadow DOM cerrado). Desde afuera, la página sólo
 * ve un <div>, no el campo de texto: WhatsApp, Gmail, YouTube, Discord… creen que
 * nadie está escribiendo en un campo y mandan tus letras a su propio chat o buscador.
 *
 * Este archivo carga ANTES que la página (run_at: document_start), así que sus
 * escuchas van primero en la fila: si el evento viene del chat de Pepa, lo detiene
 * ahí y la página nunca se entera. La letra igual se escribe en el campo de Pepa,
 * porque detener un evento no cancela lo que hace por defecto.
 *
 * pepa.js llena estas piezas cuando arranca.
 */
var EscudoPepa = {
  anfitrion: null, // el <div id="pepa-mascota">
  chatAbierto: () => false,
  dentroDelChat: () => false, // (evento de puntero) → ¿cayó dentro del chat?
  alTeclear: null, // pepa.js recibe aquí las teclas (para Escape, Tab…)
  alTocarFuera: null, // pepa.js cierra el chat cuando tocas la página fuera de ella
  ultimoToqueFuera: 0, // cuándo tocaste la página fuera de Pepa
};

(function () {
  "use strict";
  if (window.top !== window) return;

  const vieneDePepa = (e) => !!EscudoPepa.anfitrion && e.composedPath().includes(EscudoPepa.anfitrion);

  // Teclas escritas en el chat: que la página no las vea.
  for (const tipo of ["keydown", "keypress", "keyup", "beforeinput", "input"]) {
    addEventListener(
      tipo,
      (e) => {
        if (!EscudoPepa.chatAbierto() || !vieneDePepa(e)) return;
        e.stopImmediatePropagation();
        if (tipo === "keydown" && EscudoPepa.alTeclear) EscudoPepa.alTeclear(e);
      },
      true
    );
  }

  // Clics dentro del chat: algunas páginas los atrapan para quedarse con el cursor.
  for (const tipo of ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "dblclick", "focusin"]) {
    addEventListener(
      tipo,
      (e) => {
        if (tipo === "pointerdown" && EscudoPepa.anfitrion && !vieneDePepa(e)) {
          EscudoPepa.ultimoToqueFuera = Date.now();
          if (EscudoPepa.alTocarFuera) EscudoPepa.alTocarFuera();
        }
        if (!EscudoPepa.chatAbierto() || !vieneDePepa(e)) return;
        if (tipo !== "focusin" && !EscudoPepa.dentroDelChat(e)) return; // los botones de Pepa siguen igual
        e.stopImmediatePropagation();
      },
      true
    );
  }
})();
