/*
 * verificar-api.js — revisa que tu clave de Groq funcione, SIN mostrarla.
 *
 *   node herramientas/verificar-api.js
 *
 * Lee secretos/api-key.txt (que git ignora), le pregunta a Groq qué modelos
 * puedes usar y sólo imprime si funcionó. La clave nunca se escribe en pantalla.
 * Pedir la lista de modelos no gasta tokens.
 */
const fs = require("node:fs");
const path = require("node:path");

const archivo = path.join(__dirname, "..", "secretos", "api-key.txt");

function salir(mensaje, codigo) {
  console.log(mensaje);
  process.exit(codigo);
}

if (!fs.existsSync(archivo)) salir("❌ No existe secretos/api-key.txt.", 1);
const clave = fs.readFileSync(archivo, "utf8").trim();

if (!clave) salir("⏳ El archivo secretos/api-key.txt está vacío: pega tu clave de Groq y guarda.", 1);
if (/\s/.test(clave)) salir("❌ La clave tiene espacios o varias líneas: deja sólo la clave, en una línea.", 1);
if (!clave.startsWith("gsk_")) salir(`⚠️  Las claves de Groq empiezan por "gsk_" y ésta no (tiene ${clave.length} caracteres). Revisa que copiaste la correcta.`, 1);

(async () => {
  let r;
  try {
    r = await fetch("https://api.groq.com/openai/v1/models", { headers: { Authorization: `Bearer ${clave}` } });
  } catch (e) {
    salir(`❌ No pude conectarme con Groq (${e.cause ? e.cause.code || e.cause.message : e.message}). Revisa tu internet.`, 2);
  }
  if (r.status === 401) salir("❌ Groq dice que la clave no es válida (401). Crea una nueva en console.groq.com/keys.", 1);
  if (r.status === 429) salir("⚠️  La clave funciona, pero Groq dice que hiciste demasiadas peticiones (429). Espera un momento.", 0);
  if (!r.ok) salir(`❌ Groq respondió con un error ${r.status}.`, 1);
  const datos = await r.json();
  const modelos = (datos.data || []).map((m) => m.id);
  const sugerido = ["llama-3.1-8b-instant", "llama-3.3-70b-versatile"].filter((m) => modelos.includes(m));
  salir(`✅ La clave de Groq funciona. Tienes ${modelos.length} modelos disponibles${sugerido.length ? ` (incluye ${sugerido.join(" y ")})` : ""}.`, 0);
})();
