/*
 * fondo.js — el "service worker" de la extensión: corre aparte de las páginas.
 * Es el único que habla con Groq: así la clave nunca entra a las páginas que visitas.
 * La clave vive en chrome.storage.local (la pones en las opciones), nunca en el código.
 */
importScripts("ia.js");

async function leerClave() {
  const { claveGroq } = await chrome.storage.local.get("claveGroq");
  return claveGroq || "";
}

async function conversar(historial, pregunta) {
  const clave = await leerClave();
  if (!IaPepa.claveValida(clave)) return { error: IaPepa.explicarError("sin-clave") };
  let r;
  try {
    r = await fetch(IaPepa.URL_CHAT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${clave.trim()}` },
      body: JSON.stringify({
        model: IaPepa.MODELO,
        messages: IaPepa.construirMensajes(historial, pregunta),
        max_tokens: 300,
        temperature: 0.8,
        // gpt-oss "piensa" antes de responder: poco, y sin mandar lo que pensó.
        reasoning_effort: "low",
        include_reasoning: false,
      }),
    });
  } catch (e) {
    return { error: IaPepa.explicarError("red") };
  }
  if (!r.ok) return { error: IaPepa.explicarError(r.status) };
  const texto = IaPepa.leerRespuesta(await r.json());
  return texto ? { texto } : { error: IaPepa.explicarError("vacía") };
}

async function probar(claveNueva) {
  const clave = (claveNueva || (await leerClave())).trim();
  if (!IaPepa.claveValida(clave)) return { ok: false, mensaje: "Esa no parece una clave de Groq: empieza por gsk_ y no tiene espacios." };
  try {
    const r = await fetch(IaPepa.URL_MODELOS, { headers: { Authorization: `Bearer ${clave}` } });
    if (r.status === 401) return { ok: false, mensaje: "Groq dice que la clave no es válida." };
    if (!r.ok) return { ok: false, mensaje: `Groq respondió con un error ${r.status}.` };
    const { data } = await r.json();
    const tiene = (data || []).some((m) => m.id === IaPepa.MODELO);
    return { ok: true, mensaje: tiene ? "¡Funciona! Pepa ya puede conversar." : `La clave funciona, pero el modelo ${IaPepa.MODELO} no aparece.` };
  } catch (e) {
    return { ok: false, mensaje: "No me pude conectar con Groq. Revisa tu internet." };
  }
}

chrome.runtime.onMessage.addListener((mensaje, _remitente, responder) => {
  if (mensaje && mensaje.tipo === "chat") {
    conversar(mensaje.historial, IaPepa.limpiarPregunta(mensaje.pregunta)).then(responder);
    return true; // la respuesta llega después
  }
  if (mensaje && mensaje.tipo === "probar") {
    probar(mensaje.clave).then(responder);
    return true;
  }
});

// Al tocar el ícono de la extensión, se abren las opciones.
chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());
