// Pruebas de la lógica pura de la mascota (mascota/nucleo.js).
// Corren con Node, sin instalar nada:  node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const N = require("../mascota/nucleo.js");

const MIN = 60 * 1000;

// ── Pomodoro: se calcula desde marcas de tiempo, no contando ticks ──────────
// Una pestaña oculta frena los temporizadores; si contáramos segundos, el reloj
// se atrasaría. Con la hora de fin guardada, el tiempo restante siempre es real.

test("crearPomodoro guarda la hora de fin a partir de ahora", () => {
  const p = N.crearPomodoro(25, 1_000);
  assert.equal(p.fin, 1_000 + 25 * MIN);
  assert.equal(p.minutos, 25);
});

test("crearPomodoro rechaza duraciones sin sentido", () => {
  for (const malo of [0, -5, NaN, Infinity, "25", 500]) {
    assert.equal(N.crearPomodoro(malo, 0), null, `aceptó ${malo}`);
  }
});

test("restanteMs nunca es negativo", () => {
  const p = N.crearPomodoro(1, 0);
  assert.equal(N.restanteMs(p, 30_000), 30_000);
  assert.equal(N.restanteMs(p, 5 * MIN), 0);
});

test("pomodoroTerminado es verdadero justo al llegar a la hora de fin", () => {
  const p = N.crearPomodoro(1, 0);
  assert.equal(N.pomodoroTerminado(p, MIN - 1), false);
  assert.equal(N.pomodoroTerminado(p, MIN), true);
});

test("formatearTiempo redondea hacia arriba: nunca muestra 00:00 antes de terminar", () => {
  assert.equal(N.formatearTiempo(25 * MIN), "25:00");
  assert.equal(N.formatearTiempo(61_000), "01:01");
  assert.equal(N.formatearTiempo(500), "00:01");
  assert.equal(N.formatearTiempo(0), "00:00");
  assert.equal(N.formatearTiempo(-10), "00:00");
});

// ── Sueño ───────────────────────────────────────────────────────────────────
// Dormirse lo decide la falta de actividad; despertar es SIEMPRE un gesto tuyo
// (tocarla, un botón). Un movimiento del mouse no la despierta: en otros
// proyectos la gente se quejaba de mascotas que despiertan con cualquier roce.

test("esDeNoche: de 22:00 a 05:59", () => {
  assert.equal(N.esDeNoche(22), true);
  assert.equal(N.esDeNoche(3), true);
  assert.equal(N.esDeNoche(6), false);
  assert.equal(N.esDeNoche(14), false);
});

test("debeDormir: de día, tras el umbral sin actividad", () => {
  const base = { dormida: false, concentrada: false, hora: 15 };
  assert.equal(N.debeDormir({ ...base, msSinActividad: N.UMBRAL_SUENO_MS - 1 }), false);
  assert.equal(N.debeDormir({ ...base, msSinActividad: N.UMBRAL_SUENO_MS }), true);
});

test("debeDormir: de noche se duerme antes", () => {
  assert.ok(N.UMBRAL_SUENO_NOCHE_MS < N.UMBRAL_SUENO_MS);
  const noche = { dormida: false, concentrada: false, hora: 23, msSinActividad: N.UMBRAL_SUENO_NOCHE_MS };
  assert.equal(N.debeDormir(noche), true);
});

test("debeDormir: no se duerme mientras te concentras (pomodoro activo)", () => {
  assert.equal(N.debeDormir({ dormida: false, concentrada: true, hora: 15, msSinActividad: 60 * MIN }), false);
});

test("debeDormir: si ya duerme, no hay nada que decidir", () => {
  assert.equal(N.debeDormir({ dormida: true, concentrada: false, hora: 15, msSinActividad: 60 * MIN }), false);
});

test("debeDormir: sin una medición válida no decide", () => {
  for (const malo of [undefined, null, NaN, -1, "600000"]) {
    assert.equal(N.debeDormir({ dormida: false, concentrada: false, hora: 15, msSinActividad: malo }), false);
  }
});

// ── Frases ──────────────────────────────────────────────────────────────────

test("elegirFrase nunca repite la última si hay alternativas", () => {
  const lista = ["a", "b"];
  for (let i = 0; i < 50; i++) {
    assert.equal(N.elegirFrase(lista, "a", Math.random), "b");
  }
});

test("elegirFrase con una sola opción la devuelve aunque se repita", () => {
  assert.equal(N.elegirFrase(["hola"], "hola", Math.random), "hola");
});

test("elegirFrase con una lista vacía o inválida devuelve null", () => {
  assert.equal(N.elegirFrase([], null, Math.random), null);
  assert.equal(N.elegirFrase(undefined, null, Math.random), null);
});

// ── Charla espontánea: tú decides cuánto habla ─────────────────────────────

test("esperaCharlaMs: 'nunca' apaga la charla", () => {
  assert.equal(N.esperaCharlaMs("nunca", () => 0.5), null);
});

test("esperaCharlaMs: 'poca' espera entre 8 y 15 minutos; 'normal' entre 3 y 6", () => {
  assert.equal(N.esperaCharlaMs("poca", () => 0), 8 * MIN);
  assert.equal(N.esperaCharlaMs("poca", () => 0.999999), Math.round(8 * MIN + 0.999999 * 7 * MIN));
  assert.equal(N.esperaCharlaMs("normal", () => 0), 3 * MIN);
});

test("esperaCharlaMs: un nivel desconocido se trata como 'poca'", () => {
  assert.equal(N.esperaCharlaMs("muchisima", () => 0), 8 * MIN);
});

// ── Posición: la mascota nunca queda fuera de la pantalla ──────────────────

test("limitarPosicion la mantiene dentro de la vista", () => {
  const tam = { ancho: 100, alto: 100 };
  const vista = { ancho: 800, alto: 600 };
  assert.deepEqual(N.limitarPosicion({ x: -50, y: 9999 }, tam, vista), { x: 0, y: 500 });
  assert.deepEqual(N.limitarPosicion({ x: 300.6, y: 200.2 }, tam, vista), { x: 301, y: 200 });
});

test("limitarPosicion con una vista más chica que la mascota la deja en 0,0", () => {
  assert.deepEqual(N.limitarPosicion({ x: 50, y: 50 }, { ancho: 300, alto: 300 }, { ancho: 200, alto: 200 }), { x: 0, y: 0 });
});

// ── Validación del personaje (la usan las pruebas y diagnostico.html) ─────

const SVG_OK = '<svg viewBox="0 0 10 10"><g class="cuerpo"></g><circle class="ojo"/><circle class="ojo derecho"/><path class="boca"/></svg>';
const FRASES_OK = Object.fromEntries(N.CATEGORIAS_FRASES.map((c) => [c, ["hola"]]));
const personajeOk = () => ({ nombre: "Prueba", frases: { ...FRASES_OK }, dibujo: { svg: SVG_OK } });

test("validarPersonaje acepta un personaje completo", () => {
  assert.deepEqual(N.validarPersonaje(personajeOk()).errores, []);
});

test("validarPersonaje exige nombre", () => {
  const p = personajeOk();
  p.nombre = "  ";
  assert.match(N.validarPersonaje(p).errores.join("\n"), /nombre/);
});

test("validarPersonaje exige cada categoría de frases con al menos una frase", () => {
  const p = personajeOk();
  delete p.frases.toque;
  p.frases.ocio = [];
  const errores = N.validarPersonaje(p).errores.join("\n");
  assert.match(errores, /toque/);
  assert.match(errores, /ocio/);
});

test("validarPersonaje exige las partes que se animan: ojo y boca", () => {
  const p = personajeOk();
  p.dibujo.svg = '<svg viewBox="0 0 10 10"><circle class="ojos"/></svg>';
  const errores = N.validarPersonaje(p).errores.join("\n");
  assert.match(errores, /"ojo"/);
  assert.match(errores, /"boca"/);
});

test("validarPersonaje avisa (sin bloquear) si falta la clase cuerpo", () => {
  const p = personajeOk();
  p.dibujo.svg = '<svg viewBox="0 0 10 10"><circle class="ojo"/><path class="boca"/></svg>';
  const r = N.validarPersonaje(p);
  assert.deepEqual(r.errores, []);
  assert.match(r.avisos.join("\n"), /cuerpo/);
});

test("validarPersonaje avisa si el SVG trae código (script u on...): se va a quitar", () => {
  const p = personajeOk();
  p.dibujo.svg = SVG_OK.replace("<svg", '<svg onload="alert(1)"') + "<script>alert(1)</script>";
  assert.match(N.validarPersonaje(p).avisos.join("\n"), /script|on/);
});

test("validarPersonaje acepta imágenes en vez de SVG si hay una 'normal'", () => {
  const p = personajeOk();
  p.dibujo = { imagenes: { normal: "personaje/normal.png" } };
  assert.deepEqual(N.validarPersonaje(p).errores, []);
  p.dibujo = { imagenes: { feliz: "personaje/feliz.png" } };
  assert.match(N.validarPersonaje(p).errores.join("\n"), /normal/);
});

test("validarPersonaje no revienta con basura", () => {
  for (const malo of [undefined, null, 42, "texto", []]) {
    assert.ok(N.validarPersonaje(malo).errores.length > 0);
  }
});

// ── Expresiones: partes del dibujo que dependen del estado ────────────────
// class="si-feliz" se ve sólo feliz; class="no-feliz" se esconde feliz. Un
// nombre mal escrito (si-fliz, si-dormido) no rompe nada: simplemente nunca se
// ve, y por eso el diagnóstico tiene que avisarlo.

test("los estados con expresión son feliz, dormida, concentrada y arrastrada", () => {
  assert.deepEqual(N.ESTADOS_DIBUJO, ["feliz", "dormida", "concentrada", "arrastrada"]);
});

test("estadosDelDibujo dice qué estados tienen dibujo propio, en orden fijo", () => {
  const svg = '<svg><g class="ojo no-feliz"></g><path class="si-arrastrada"/><g class="si-feliz"></g></svg>';
  assert.deepEqual(N.estadosDelDibujo(svg), { usados: ["feliz", "arrastrada"], desconocidos: [] });
});

test("estadosDelDibujo separa los nombres que no son estados", () => {
  const svg = `<svg><g class="si-fliz"></g><path class='boca no-dormido'/><g class="si-feliz"></g></svg>`;
  assert.deepEqual(N.estadosDelDibujo(svg), { usados: ["feliz"], desconocidos: ["si-fliz", "no-dormido"] });
});

test("estadosDelDibujo sin expresiones o con basura devuelve listas vacías", () => {
  for (const svg of [SVG_OK, "", undefined, 42]) {
    assert.deepEqual(N.estadosDelDibujo(svg), { usados: [], desconocidos: [] });
  }
});

test("validarPersonaje acepta expresiones bien escritas sin avisos", () => {
  const p = personajeOk();
  p.dibujo.svg = SVG_OK.replace("</svg>", '<g class="si-feliz"></g><g class="no-concentrada"></g></svg>');
  const r = N.validarPersonaje(p);
  assert.deepEqual(r.errores, []);
  assert.deepEqual(r.avisos, []);
});

test("validarPersonaje avisa (sin bloquear) cada expresión con un estado que no existe", () => {
  const p = personajeOk();
  p.dibujo.svg = SVG_OK.replace("</svg>", '<g class="si-fliz"></g><g class="no-dormido"></g></svg>');
  const r = N.validarPersonaje(p);
  assert.deepEqual(r.errores, []);
  const avisos = r.avisos.join("\n");
  assert.match(avisos, /si-fliz/);
  assert.match(avisos, /no-dormido/);
  assert.match(avisos, /feliz, dormida, concentrada, arrastrada/);
});

// ── Imagen según el momento (dibujo.imagenes) ───────────────────────────────
test("claveImagen: dormida y arrastrada ganan; luego la reacción, el pomodoro y el habla", () => {
  const todas = ["normal", "feliz", "dormida", "arrastrada", "concentrada", "habla", "enojada"];
  assert.equal(N.claveImagen({ dormida: true, arrastrada: true, reaccion: "feliz" }, todas), "dormida");
  assert.equal(N.claveImagen({ arrastrada: true, reaccion: "feliz", concentrada: true }, todas), "arrastrada");
  assert.equal(N.claveImagen({ reaccion: "enojada", concentrada: true, hablando: true }, todas), "enojada");
  assert.equal(N.claveImagen({ concentrada: true, hablando: true }, todas), "concentrada");
  assert.equal(N.claveImagen({ hablando: true }, todas), "habla");
  assert.equal(N.claveImagen({}, todas), "normal");
});

test("claveImagen sólo elige imágenes que existen", () => {
  assert.equal(N.claveImagen({ reaccion: "feliz" }, ["normal"]), "normal");
  assert.equal(N.claveImagen({ dormida: true, reaccion: "feliz" }, ["normal", "feliz"]), "feliz");
  assert.equal(N.claveImagen({ reaccion: "inventada" }, ["normal", "feliz"]), "normal");
  assert.equal(N.claveImagen({ hablando: true }, undefined), "normal");
});
