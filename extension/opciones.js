// opciones.js — guarda la clave de Groq en este navegador y la prueba.
const campo = document.getElementById("clave");
const estado = document.getElementById("estado");

chrome.storage.local.get("claveGroq", ({ claveGroq }) => {
  if (claveGroq) estado.textContent = "✅ Ya hay una clave guardada. Escribe otra para cambiarla.";
});

document.getElementById("guardar").addEventListener("click", async () => {
  const clave = campo.value.trim();
  if (!clave) {
    estado.textContent = "Pega primero tu clave.";
    return;
  }
  estado.textContent = "Probando…";
  const r = await chrome.runtime.sendMessage({ tipo: "probar", clave });
  if (r && r.ok) {
    await chrome.storage.local.set({ claveGroq: clave });
    campo.value = "";
    estado.textContent = "✅ " + r.mensaje;
  } else {
    estado.textContent = "❌ " + ((r && r.mensaje) || "No pude probarla.");
  }
});

document.getElementById("borrar").addEventListener("click", async () => {
  await chrome.storage.local.remove("claveGroq");
  estado.textContent = "Clave borrada.";
});
