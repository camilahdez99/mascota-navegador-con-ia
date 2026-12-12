/*
 * Flotar: saca a tu mascota a una ventanita que queda ENCIMA de todas las demás
 * (Document Picture-in-Picture). Así te acompaña mientras trabajas en otra cosa.
 *
 * Funciona en Chrome y Edge 116+ y en Firefox 151+. En Safari no existe: ahí el
 * botón no aparece y la mascota se queda en su pestaña.
 *
 * En la ventanita hay una barrita arriba donde otras funciones ponen sus botones
 * (el pomodoro 🍅 y las notas 📝). Para eso avisa con dos eventos:
 *   "flotar:inicio" → { documento, barra }   la ventanita se abrió
 *   "flotar:fin"                              la ventanita se cerró
 * La pestaña de la mascota tiene que seguir abierta: si la cierras, la ventanita también.
 */
Mascota.agregarFuncion({
  nombre: "flotar",
  iniciar(M) {
    if (!("documentPictureInPicture" in window)) return; // este navegador no puede: sin botón

    const estilo = document.createElement("style");
    estilo.textContent = `
      .barra-flotante { position: fixed; top: 6px; left: 6px; right: 6px; display: flex; gap: 6px; z-index: 5; }
      .barra-flotante button {
        font: inherit; font-size: 0.9rem; min-width: 40px; min-height: 36px; padding: 0.2em 0.6em;
        border-radius: 999px; border: 2px solid var(--borde); background: var(--superficie); color: inherit; cursor: pointer;
      }
      .barra-flotante button:focus-visible { outline: 3px solid var(--acento); outline-offset: 2px; }
    `;
    document.head.append(estilo);

    let ventana = null;
    const lugar = document.createComment("aquí vive la mascota cuando está en la página");
    const boton = M.boton({
      etiqueta: "🪟 Flotar",
      titulo: "Ventanita encima de todo",
      alPulsar: () => (ventana ? ventana.close() : flotar()),
    });

    async function flotar() {
      try {
        // Tiene que llamarse justo después del clic: el navegador lo exige.
        ventana = await documentPictureInPicture.requestWindow({ width: 300, height: 380 });
      } catch (e) {
        M.decir(`No pude flotar: ${e.message}`);
        return;
      }
      const cargas = copiarEstilos(ventana.document);
      ventana.document.title = M.nombre;
      ventana.document.body.classList.add("ventana-flotante");
      // Si hubo que enlazar archivos CSS, se espera a que carguen (máximo 2 s):
      // si no, la mascota se ve un instante sin estilos, gigante, en la ventanita.
      await Promise.race([Promise.all(cargas), new Promise((listo) => setTimeout(listo, 2000))]);
      if (!ventana || ventana.closed) {
        ventana = null; // la cerraron mientras cargaba: la mascota nunca salió
        return;
      }
      M.elemento.before(lugar);
      ventana.document.body.append(M.elemento);
      M.flotando(true);
      M.vigilarActividad(ventana.document);
      boton.textContent = "↩️ Traer de vuelta";

      // La barrita de arriba: cada función pone aquí su botón al oír "flotar:inicio".
      const barra = ventana.document.createElement("nav");
      barra.className = "barra-flotante";
      barra.setAttribute("aria-label", "Acciones en la ventanita");
      ventana.document.body.append(barra);
      M.emitir("flotar:inicio", { documento: ventana.document, barra });

      // Al cerrar la ventanita (con su X o con el botón), la mascota vuelve.
      ventana.addEventListener("pagehide", () => {
        M.emitir("flotar:fin");
        lugar.replaceWith(M.elemento);
        M.flotando(false);
        ventana = null;
        boton.textContent = "🪟 Flotar";
      });
    }

    // La ventanita nace sin estilos: se copian los de esta página. Devuelve las
    // cargas pendientes de los archivos que hubo que enlazar.
    function copiarEstilos(doc) {
      const cargas = [];
      for (const hoja of document.styleSheets) {
        try {
          const estilo = doc.createElement("style");
          estilo.textContent = [...hoja.cssRules].map((r) => r.cssText).join("\n");
          doc.head.append(estilo);
        } catch (e) {
          // Algunos navegadores no dejan leer las reglas de un archivo local:
          // entonces se enlaza el mismo archivo.
          if (hoja.href) {
            const enlace = doc.createElement("link");
            enlace.rel = "stylesheet";
            enlace.href = hoja.href;
            cargas.push(new Promise((listo) => (enlace.onload = enlace.onerror = listo)));
            doc.head.append(enlace);
          }
        }
      }
      return cargas;
    }
  },
});
