// Pruebas de la lógica pura de la extensión de Pepa (extension/reglas.js).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const R = require("../extension/reglas.js");

test("el pomodoro dura 25 minutos y se calcula desde su hora de fin", () => {
  const p = R.crearPomodoro(25, 1000);
  assert.equal(p.fin, 1000 + 25 * 60 * 1000);
  assert.equal(R.restanteMs(p, 1000), 25 * 60 * 1000);
  assert.equal(R.terminado(p, p.fin - 1), false);
  assert.equal(R.terminado(p, p.fin), true);
  assert.equal(R.restanteMs(null, 5), 0);
});

test("el reloj muestra mm:ss y nunca 00:00 antes de terminar", () => {
  assert.equal(R.formatear(90 * 1000), "01:30");
  assert.equal(R.formatear(400), "00:01");
  assert.equal(R.formatear(25 * 60 * 1000), "25:00");
});

test("los pomodoros se cuentan por día y la pausa larga llega cada 4", () => {
  assert.deepEqual(R.sumarPomodoro(null, "2026-12-05"), { dia: "2026-12-05", n: 1 });
  assert.deepEqual(R.sumarPomodoro({ dia: "2026-12-04", n: 3 }, "2026-12-05"), { dia: "2026-12-05", n: 1 });
  assert.equal(R.esPausaLarga(4), true);
  assert.equal(R.esPausaLarga(5), false);
  assert.equal(R.esPausaLarga(0), false);
});

test("la imagen: dormida, arrastrada, reacción, pomodoro, habla y normal, en ese orden", () => {
  assert.equal(R.imagen({ dormida: true, arrastrada: true, reaccion: "feliz" }), "dormida");
  assert.equal(R.imagen({ arrastrada: true, reaccion: "feliz", enPomodoro: true }), "arrastrada");
  assert.equal(R.imagen({ reaccion: "regano", enPomodoro: true, hablando: true }), "regano");
  assert.equal(R.imagen({ enPomodoro: true, hablando: true }), "concentrada");
  assert.equal(R.imagen({ hablando: true }), "habla");
  assert.equal(R.imagen({}), "normal");
});

test("al tocarla: feliz; con 2 toques advierte; al 3.º se enoja y sigue brava si insistes", () => {
  assert.deepEqual(R.reaccionAlToque(1, false, false), { cara: "feliz", frases: "toque" });
  assert.deepEqual(R.reaccionAlToque(1, true, false), { cara: "regano", frases: "regano" });
  assert.deepEqual(R.reaccionAlToque(2, false, false), { cara: "regano", frases: "advertencia" });
  assert.deepEqual(R.reaccionAlToque(3, false, false), { cara: "enojada", frases: "enojo" });
  assert.deepEqual(R.reaccionAlToque(5, false, false), { cara: "enojada", frases: "enojo" });
  assert.deepEqual(R.reaccionAlToque(3, true, false), { cara: "enojada", frases: "enojo" });
  // Recién enojada, el primer toque ya no la pone feliz: sigue enojada.
  assert.deepEqual(R.reaccionAlToque(1, false, true), { cara: "enojada", frases: "enojo" });
  assert.deepEqual(R.toquesRecientes([1000, 5000, 9000], 10000), [5000, 9000]);
});

test("se duerme tras 5 min de día y 2 de noche, nunca en pleno pomodoro", () => {
  const min = 60 * 1000;
  assert.equal(R.debeDormir({ dormida: false, enPomodoro: false, hora: 15, msSinActividad: 4 * min }), false);
  assert.equal(R.debeDormir({ dormida: false, enPomodoro: false, hora: 15, msSinActividad: 5 * min }), true);
  assert.equal(R.debeDormir({ dormida: false, enPomodoro: false, hora: 23, msSinActividad: 2 * min }), true);
  assert.equal(R.debeDormir({ dormida: false, enPomodoro: true, hora: 23, msSinActividad: 60 * min }), false);
  assert.equal(R.debeDormir({ dormida: true, enPomodoro: false, hora: 23, msSinActividad: 60 * min }), false);
});

test("saluda la primera vez y otra vez sólo si pasaron 30 minutos", () => {
  const min = 60 * 1000;
  assert.equal(R.debeSaludar(undefined, 1000), true);
  assert.equal(R.debeSaludar(0, 29 * min), false);
  assert.equal(R.debeSaludar(0, 30 * min), true);
});

test("en ocio, de día: se sienta a comer papita, dice una ocurrencia, un dato o toma siesta", () => {
  assert.deepEqual(R.elegirOcio(15, () => 0.1), { cara: "come", frases: "aburrida", gesto: "sentarse" });
  assert.deepEqual(R.elegirOcio(15, () => 0.4), { cara: "habla", frases: "ocurrencia" });
  assert.deepEqual(R.elegirOcio(15, () => 0.7), { cara: "dato", frases: "datoCurioso" });
  assert.deepEqual(R.elegirOcio(15, () => 0.9), { cara: "dormida", frases: "siesta", gesto: "siesta" });
});

test("en ocio, de noche: cansada, siesta o papita", () => {
  assert.equal(R.elegirOcio(22, () => 0.1).cara, "cansada");
  assert.equal(R.elegirOcio(22, () => 0.5).gesto, "siesta");
  assert.equal(R.elegirOcio(2, () => 0.9).gesto, "sentarse");
});

test("hace algo cada 1 a 3 minutos y la siesta dura de 25 a 50 segundos", () => {
  assert.equal(R.esperaOcioMs(() => 0), 1 * 60 * 1000);
  assert.equal(R.esperaOcioMs(() => 1), 3 * 60 * 1000);
  assert.equal(R.duracionSiestaMs(() => 0), 25000);
  assert.equal(R.duracionSiestaMs(() => 1), 50000);
});

test("Pepa no se sale de la pantalla", () => {
  const tam = { ancho: 120, alto: 120 };
  const vista = { ancho: 800, alto: 600 };
  assert.deepEqual(R.limitar({ x: -50, y: 900 }, tam, vista), { x: 0, y: 480 });
  assert.deepEqual(R.limitar({ x: 100, y: 100 }, tam, vista), { x: 100, y: 100 });
});

test("cada imagen que usa la extensión existe y el manifest es válido", () => {
  const dir = path.join(__dirname, "..", "extension");
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
  assert.equal(manifest.manifest_version, 3);
  for (const cs of manifest.content_scripts) for (const js of cs.js) assert.ok(fs.existsSync(path.join(dir, js)), js);
  // El escudo del chat tiene que cargar antes que la página, o sus escuchas llegan tarde.
  const escudo = manifest.content_scripts.find((cs) => cs.js.includes("escudo.js"));
  assert.ok(escudo, "falta escudo.js en el manifest");
  assert.equal(escudo.run_at, "document_start");
  const codigo = fs.readFileSync(path.join(dir, "pepa.js"), "utf8") + fs.readFileSync(path.join(dir, "reglas.js"), "utf8");
  // Los 15 stickers.
  const nombres = ["saludo", "feliz", "concentrada", "dato", "regano", "enojada", "curiosa", "cansada",
    "come", "arrastrada", "normal", "agotada", "dormida", "habla", "logro"];
  for (const n of nombres) {
    assert.ok(codigo.includes(`"${n}"`), `el código no usa "${n}"`);
    assert.ok(fs.existsSync(path.join(dir, "img", `${n}.png`)), `falta img/${n}.png`);
  }
  for (const f of Object.values(R.FRASES).flat()) assert.ok(f.length <= 80, f);
  // Cada categoría de frases que pide el código existe.
  for (const [, cat] of codigo.matchAll(/hablar\("([a-zA-Z]+)"/g)) assert.ok(R.FRASES[cat], `faltan frases "${cat}"`);
  for (const cat of ["aburrida", "datoCurioso", "cansada", "toque", "regano", "advertencia", "enojo", "siesta", "finSiesta", "ocurrencia"]) assert.ok(R.FRASES[cat], cat);
  // Cada categoría que puede salir en ocio tiene frases.
  for (const a of [0, 0.35, 0.65, 0.95]) for (const h of [3, 15]) assert.ok(R.FRASES[R.elegirOcio(h, () => a).frases]);
});

// ── Chat con IA (extension/ia.js) ───────────────────────────────────────────
const IA = require("../extension/ia.js");

test("reconoce una clave de Groq sin aceptar cualquier cosa", () => {
  assert.equal(IA.claveValida("gsk_" + "a".repeat(40)), true);
  assert.equal(IA.claveValida("  gsk_" + "a".repeat(40) + "  "), true);
  assert.equal(IA.claveValida("sk-" + "a".repeat(40)), false);
  assert.equal(IA.claveValida("gsk_ con espacios por dentro y bastante larga"), false);
  assert.equal(IA.claveValida(""), false);
  assert.equal(IA.claveValida(undefined), false);
});

test("los mensajes llevan el carácter de Pepa, lo último de la charla y la pregunta", () => {
  const historial = Array.from({ length: 12 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: `m${i}` }));
  const m = IA.construirMensajes(historial, "¿qué es un array?");
  assert.equal(m[0].role, "system");
  assert.match(m[0].content, /Pepa/);
  assert.match(m[0].content, /parce/);
  assert.equal(m.length, 1 + IA.MAX_HISTORIAL + 1);
  assert.deepEqual(m[m.length - 1], { role: "user", content: "¿qué es un array?" });
  assert.equal(m[1].content, "m4");
});

test("el historial guarda la pregunta y la respuesta sin pasarse del máximo", () => {
  let h = [];
  for (let i = 0; i < 10; i++) h = IA.agregarAlHistorial(h, `p${i}`, `r${i}`);
  assert.equal(h.length, IA.MAX_HISTORIAL);
  assert.deepEqual(h[h.length - 1], { role: "assistant", content: "r9" });
  assert.deepEqual(h[h.length - 2], { role: "user", content: "p9" });
});

test("lee la respuesta de Groq y la corta si no cabe en la burbuja", () => {
  assert.equal(IA.leerRespuesta({ choices: [{ message: { content: "  Hola, parce.  " } }] }), "Hola, parce.");
  assert.equal(IA.leerRespuesta({ choices: [] }), null);
  assert.equal(IA.leerRespuesta(null), null);
  const larga = IA.leerRespuesta({ choices: [{ message: { content: "a".repeat(1000) } }] });
  assert.equal(larga.length, IA.MAX_LETRAS_RESPUESTA);
  assert.ok(larga.endsWith("…"));
});

test("las respuestas con **negrita** y viñetas se parten en trozos, sin HTML", () => {
  assert.deepEqual(IA.partesDelTexto("Un **array** es una lista."), [
    { texto: "Un ", negrita: false },
    { texto: "array", negrita: true },
    { texto: " es una lista.", negrita: false },
  ]);
  assert.deepEqual(IA.partesDelTexto("* uno\n- dos"), [{ texto: "• uno\n• dos", negrita: false }]);
  assert.deepEqual(IA.partesDelTexto("## Título"), [{ texto: "Título", negrita: false }]);
  assert.deepEqual(IA.partesDelTexto("<b>hola</b>"), [{ texto: "<b>hola</b>", negrita: false }]); // se muestra tal cual, nunca como HTML
  assert.deepEqual(IA.partesDelTexto(""), []);
  assert.equal(IA.sinFormato("Hola **parce**"), "Hola parce");
});

test("los mensajes del chat no usan la clase \"pepa\" (es la de Pepa y los volvía flotantes)", () => {
  const codigo = fs.readFileSync(path.join(__dirname, "..", "extension", "pepa.js"), "utf8");
  assert.ok(!/li\.className\s*=\s*["'`]pepa/.test(codigo));
  assert.ok(!/\.chat li\.pepa\b/.test(codigo));
});

test("los errores de Groq se explican con palabras de Pepa", () => {
  assert.match(IA.explicarError("sin-clave"), /opciones/);
  assert.match(IA.explicarError(401), /clave/);
  assert.match(IA.explicarError(429), /minutico/);
  assert.match(IA.explicarError(503), /503/);
});

test("ningún archivo de la extensión trae una clave escrita", () => {
  const dir = path.join(__dirname, "..", "extension");
  for (const f of fs.readdirSync(dir).filter((f) => /\.(js|json|html)$/.test(f))) {
    const texto = fs.readFileSync(path.join(dir, f), "utf8");
    assert.ok(!/gsk_[A-Za-z0-9]{20,}/.test(texto), `${f} parece tener una clave de Groq escrita`);
  }
});
