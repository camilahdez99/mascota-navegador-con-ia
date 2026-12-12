/*
 * Notas rápidas: Pepa te guarda notas cortas y siguen ahí cuando recargas.
 *
 * - Botón "📝 Notas" en la barra: abre y cierra el panel.
 * - Escribes, pulsas Guardar (o Enter) y la nota queda en la lista, con su
 *   "hace cuánto". Cada nota tiene su botón para borrarla.
 * - Se guardan con M.guardar / M.leer (la memoria del navegador).
 * - Cuando Pepa flota, el panel viaja con ella a la ventanita (botón 📝 de arriba).
 * - Lo que escribes se muestra con textContent, nunca como HTML.
 */
Mascota.agregarFuncion({
  nombre: "notas",

  reglas: {
    LARGO_MAXIMO: 280,

    // Quita espacios de los bordes y corta lo que pase del largo máximo.
    limpiar(texto) {
      return String(texto == null ? "" : texto).trim().slice(0, this.LARGO_MAXIMO);
    },

    // Devuelve una lista NUEVA con la nota al final. Si el texto queda vacío, no agrega nada.
    agregar(lista, texto, ahora) {
      const limpio = this.limpiar(texto);
      const actual = Array.isArray(lista) ? lista : [];
      if (!limpio) return actual;
      return [...actual, { id: `${ahora}-${actual.length}`, texto: limpio, fecha: ahora }];
    },

    // Devuelve una lista NUEVA sin la nota de ese id.
    quitar(lista, id) {
      return (Array.isArray(lista) ? lista : []).filter((n) => n.id !== id);
    },

    // "hace un momento", "hace 5 min", "hace 2 h", "hace 3 días".
    haceCuanto(ms) {
      const min = Math.floor(Math.max(0, ms) / 60000);
      if (min < 1) return "hace un momento";
      if (min < 60) return `hace ${min} min`;
      const horas = Math.floor(min / 60);
      if (horas < 24) return `hace ${horas} h`;
      const dias = Math.floor(horas / 24);
      return dias === 1 ? "hace 1 día" : `hace ${dias} días`;
    },
  },

  iniciar(M, reglas) {
    const estilo = document.createElement("style");
    estilo.textContent = `
      .notas form { display: flex; gap: 6px; margin: 10px 0 8px; }
      .notas input { flex: 1; min-width: 0; font: inherit; padding: 0.45em 0.7em; border-radius: 10px; border: 2px solid var(--borde); }
      .notas ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; max-height: 50vh; overflow: auto; }
      .notas li { display: flex; align-items: flex-start; gap: 8px; padding: 6px 8px; border-radius: 10px; background: var(--fondo); }
      .notas li .texto { flex: 1; overflow-wrap: anywhere; }
      .notas li small { display: block; opacity: 0.7; font-size: 0.8em; }
      .notas li button { padding: 0.1em 0.55em; }
      .notas .vacio { opacity: 0.7; margin: 4px 0 0; }
      body.ventana-flotante .panel.notas { position: fixed; inset: 50px 6px 6px; overflow: auto; z-index: 4; }
      body.ventana-flotante .notas ul { max-height: none; }
    `;
    document.head.append(estilo);

    const DICHOS = ["Anotado, parce.", "Listo, yo me acuerdo.", "Guardado. Para eso estoy.", "Nota guardada. De nada."];
    let notas = M.leer("notas", []);

    const p = M.panel("📝 Notas");
    p.elemento.classList.add("notas");

    const formulario = document.createElement("form");
    const etiqueta = document.createElement("label");
    etiqueta.textContent = "Nueva nota";
    etiqueta.className = "sr-only";
    etiqueta.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
    const campo = document.createElement("input");
    campo.type = "text";
    campo.id = "nota-nueva";
    campo.maxLength = reglas.LARGO_MAXIMO;
    campo.placeholder = "Escribe una nota…";
    etiqueta.htmlFor = campo.id;
    const guardarB = document.createElement("button");
    guardarB.type = "submit";
    guardarB.textContent = "Guardar";
    formulario.append(etiqueta, campo, guardarB);

    const lista = document.createElement("ul");
    const vacio = document.createElement("p");
    vacio.className = "vacio";
    vacio.textContent = "Todavía no hay notas.";
    p.cuerpo.append(formulario, lista, vacio);

    function pintar() {
      lista.replaceChildren();
      const ahora = Date.now();
      for (const nota of notas.slice().reverse()) {
        const li = lista.ownerDocument.createElement("li");
        const texto = lista.ownerDocument.createElement("span");
        texto.className = "texto";
        texto.textContent = nota.texto; // textContent: lo que escribes nunca se vuelve HTML
        const cuando = lista.ownerDocument.createElement("small");
        cuando.textContent = reglas.haceCuanto(ahora - nota.fecha);
        texto.append(cuando);
        const borrar = lista.ownerDocument.createElement("button");
        borrar.type = "button";
        borrar.textContent = "✕";
        borrar.setAttribute("aria-label", `Borrar nota: ${nota.texto}`);
        borrar.addEventListener("click", () => {
          notas = reglas.quitar(notas, nota.id);
          M.guardar("notas", notas);
          pintar();
        });
        li.append(texto, borrar);
        lista.append(li);
      }
      vacio.hidden = notas.length > 0;
    }

    formulario.addEventListener("submit", (e) => {
      e.preventDefault();
      const antes = notas.length;
      notas = reglas.agregar(notas, campo.value, Date.now());
      if (notas.length === antes) return;
      M.guardar("notas", notas);
      campo.value = "";
      pintar();
      M.reaccionar("feliz");
      M.decir(DICHOS[Math.floor(Math.random() * DICHOS.length)]);
    });

    M.boton({ etiqueta: "📝 Notas", alPulsar: () => { p.alternar(); if (!p.elemento.hidden) campo.focus(); } });

    // Cuando Pepa flota, el panel se va con ella y vuelve al cerrar la ventanita.
    let lugar = null;
    M.en("flotar:inicio", ({ documento, barra }) => {
      lugar = document.createComment("aquí vive el panel de notas");
      p.elemento.before(lugar);
      documento.body.append(p.elemento);
      const b = documento.createElement("button");
      b.type = "button";
      b.textContent = "📝";
      b.title = "Notas";
      b.setAttribute("aria-label", "Notas");
      b.addEventListener("click", () => { p.alternar(); if (!p.elemento.hidden) campo.focus(); });
      barra.append(b);
    });
    M.en("flotar:fin", () => {
      if (lugar) lugar.replaceWith(p.elemento);
      lugar = null;
    });

    pintar();
    setInterval(() => !p.elemento.hidden && pintar(), 60000); // refresca el "hace cuánto"
  },
});
