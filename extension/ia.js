/*
 * ia.js — lo que necesita el chat con IA (Groq), sin pantalla ni red.
 * Lo usan fondo.js y pepa.js, y lo prueba tests/extension.test.js.
 */
var IaPepa = {
  URL_CHAT: "https://api.groq.com/openai/v1/chat/completions",
  URL_MODELOS: "https://api.groq.com/openai/v1/models",
  // Groq retiró los modelos llama-3.x: gpt-oss-120b responde rápido y en español.
  MODELO: "openai/gpt-oss-120b",
  MAX_HISTORIAL: 8, // cuántos mensajes anteriores recuerda (4 idas y vueltas)
  MAX_LETRAS_PREGUNTA: 500,
  MAX_LETRAS_RESPUESTA: 400,

  SISTEMA: [
    "Eres Pepa, una bolsita de papel kraft llena de papitas fritas doradas, con gafas redondas de sabelotodo.",
    "Acompañas a Cami mientras estudia, programa y trabaja.",
    "Tu personalidad: sabelotodo, calmada y regañona con cariño. Hablas como paisa de Medellín y dices \"parce\".",
    "Responde en español, corto: máximo 3 frases.",
    "Si no sabes algo o no estás segura, dilo; nunca inventes datos.",
    "Si Cami se distrae, recuérdale con cariño que vuelva a su tarea.",
  ].join(" "),

  // Una clave de Groq: empieza por gsk_ y no tiene espacios.
  claveValida(clave) {
    return typeof clave === "string" && /^gsk_\S{20,}$/.test(clave.trim());
  },

  limpiarPregunta(texto) {
    return String(texto == null ? "" : texto).trim().slice(0, this.MAX_LETRAS_PREGUNTA);
  },

  // Los mensajes que se mandan: el carácter de Pepa, lo último de la charla y la pregunta.
  construirMensajes(historial, pregunta) {
    const recientes = (Array.isArray(historial) ? historial : []).slice(-this.MAX_HISTORIAL);
    return [{ role: "system", content: this.SISTEMA }, ...recientes, { role: "user", content: pregunta }];
  },

  // El historial después de una respuesta, sin pasarse del máximo.
  agregarAlHistorial(historial, pregunta, respuesta) {
    const nuevo = [...(Array.isArray(historial) ? historial : []), { role: "user", content: pregunta }, { role: "assistant", content: respuesta }];
    return nuevo.slice(-this.MAX_HISTORIAL);
  },

  // Saca el texto de la respuesta de Groq y lo deja de un largo que quepa en la burbuja.
  leerRespuesta(datos) {
    const texto = datos && datos.choices && datos.choices[0] && datos.choices[0].message && datos.choices[0].message.content;
    if (typeof texto !== "string" || !texto.trim()) return null;
    const limpio = texto.trim();
    return limpio.length > this.MAX_LETRAS_RESPUESTA ? limpio.slice(0, this.MAX_LETRAS_RESPUESTA - 1).trimEnd() + "…" : limpio;
  },

  // Parte el texto en trozos normales y en **negrita**, para pintarlos sin innerHTML.
  // También cambia viñetas "* " o "- " al inicio de línea por "• " y quita los "#" de títulos.
  partesDelTexto(texto) {
    const limpio = String(texto == null ? "" : texto)
      .replace(/^[ \t]*[*-][ \t]+/gm, "• ")
      .replace(/^#{1,6}[ \t]+/gm, "");
    const partes = [];
    limpio.split(/\*\*(.+?)\*\*/s).forEach((trozo, i) => {
      if (trozo) partes.push({ texto: trozo, negrita: i % 2 === 1 });
    });
    return partes;
  },

  // El texto sin marcas, para la burbuja.
  sinFormato(texto) {
    return this.partesDelTexto(texto).map((p) => p.texto).join("");
  },

  // Un error de Groq, dicho como lo diría Pepa.
  explicarError(estado) {
    if (estado === "sin-clave") return "Parce, no tengo clave de Groq. Ponla en las opciones de la extensión.";
    if (estado === 401) return "Mi clave de Groq no funciona, parce. Revísala en las opciones.";
    if (estado === 429) return "Me hicieron muchas preguntas seguidas. Dame un minutico.";
    if (estado === 404) return "El modelo que uso ya no existe en Groq. Hay que cambiarlo en ia.js.";
    if (estado === "red") return "No me pude conectar a internet, parce.";
    return `Algo falló hablando con Groq (${estado}).`;
  },
};

if (typeof module !== "undefined") module.exports = IaPepa;
