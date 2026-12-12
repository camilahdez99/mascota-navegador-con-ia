# Receta 1 · Notas rápidas

**Qué logras:** tu mascota te guarda notas cortas y siguen ahí cuando recargas la página.
**Dificultad:** fácil · **Tiempo:** 15 minutos

## Funciona en

Todos los navegadores. Usa `localStorage`, la memoria del navegador, disponible en todos
desde 2015. En una ventana privada se borra al cerrarla.

## Antes de empezar

Guarda un punto de rescate (dos comandos, uno por línea):

```bash
git add -A
git commit -m "antes de notas"
```

## Pídeselo a tu IA

Copia esto en tu asistente (si trabaja dentro de tu editor, ya puede leer el proyecto; si
es un chat, pégale también `AGENTS.md`, `index.html` y `funciones/pomodoro.js`):

```text
Lee AGENTS.md. Quiero agregarle a mi mascota una función nueva: notas rápidas.
- Crea funciones/notas.js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Un botón "📝 Notas" en la barra abre y cierra un panel (Mascota.panel).
- En el panel: un campo de texto, un botón Guardar y la lista de notas, cada una con
  un botón para borrarla.
- Las notas se guardan con Mascota.guardar y se leen con Mascota.leer, para que sigan
  al recargar.
- Al guardar una nota, la mascota reacciona feliz y dice algo corto.
- Agrega <script src="funciones/notas.js"></script> en index.html, después de las
  otras funciones.
- No cambies personaje/ ni mascota/.
Al terminar, dime qué archivos cambiaste y cómo pruebo que funciona.
```

## Cómo sabes que funciona

- [ ] Aparece el botón **📝 Notas** y abre un panel.
- [ ] Escribes una nota, la guardas (con el botón o con Enter) y aparece en la lista.
- [ ] Recargas la página y la nota sigue ahí.
- [ ] Puedes borrar una nota.
- [ ] Escribe como nota `<b>hola</b>`: debe verse tal cual, con los símbolos. Si se ve
      **hola** en negrita, tu IA usó `innerHTML` con lo que escribes, y eso deja ejecutar
      código ajeno. Pídele que use `textContent`.

## Si se rompe

- `git restore .` deja los archivos que ya existían como estaban en tu último commit.
  Los archivos nuevos que creó tu IA no se borran solos: bórralos a mano (y su línea en
  `index.html`).
- La solución de referencia está en `taller/soluciones/notas.js`: cópiala a `funciones/`
  y agrega su línea en `index.html`.

## Para ir más allá

- Que al tocar la mascota, a veces lea una nota al azar.
- Que las notas tengan fecha ("hace 5 minutos").
