# Prompts del taller · Tu mascota con IA

Copia cada prompt, completa lo que va `[entre corchetes]` y pégaselo a tu IA. En GitHub,
cada bloque tiene un botón para copiarlo, arriba a la derecha. Tu IA construye; **tú
diriges y compruebas**. El paso a paso completo está en [GUIA.md](GUIA.md).

**Tres reglas:**

1. **Punto de rescate antes de cada pedido**, dos comandos, uno por línea:

   ```bash
   git add -A
   git commit -m "funciona: [lo que ya tienes]"
   ```

2. **«Listo» no es prueba.** Comprueba con la lista de cada paso. Si la lista no pasa,
   no está listo.
3. **Si se rompe, vuelve atrás:** `git restore .` y pide de nuevo.

| | |
|---|---|
| [0 · Si tu IA es un chat](#chat) | [1 · Inventa tu personaje](#idea) |
| [2 · Su dibujo](#dibujo) | [3 · Sus frases](#frases) |
| [4 · Júntalo](#juntar) | [5 · Sus caras](#caras) |
| [6 · Dos funciones útiles](#funciones) | [7 · La prueba primero](#prueba) |
| [8 · Su ficha](#ficha) | [9 · Cuando algo sale mal](#rescate) |
| [10 · Muestra y cierre](#cierre) |  |

<a id="chat"></a>

## 0 · Si tu IA es un chat

Si usas ChatGPT, Gemini, Claude o Copilot en el navegador, tu IA no ve el proyecto:
empieza la conversación pegándole las reglas. Si tu IA trabaja dentro de tu editor,
sáltate este paso: ella ya lee `AGENTS.md`.

```text
Vamos a construir juntos una mascota para una página web. Este proyecto tiene reglas
y quiero que las sigas en todo lo que hagamos hoy. Te las pego a continuación:

[pega aquí TODO el contenido de AGENTS.md]

Cuando te pida un cambio, dame cada archivo nuevo completo y, de los que ya existen, sólo
las líneas que cambian, diciéndome en qué archivo y dónde van, salvo que el pedido diga
otra cosa (por ejemplo, «devuélveme el SVG completo»).
```

<a id="idea"></a>

## 1 · Inventa tu personaje

La idea, el nombre y la voz son tuyos. La IA pregunta; tú decides. Al final te deja tres
cosas: el resumen, su descripción visual (la pegas en el paso 2) y el prompt de su hoja de
stickers (lo usas en el paso 2, cuando ya tengas su dibujo).

```text
Quiero inventar la mascota que me va a acompañar mientras [estudio / programo / dibujo / ...].
Mi idea inicial es: [un animal, un objeto, una planta o un ser inventado; lo que se te ocurra].
No la inventes tú: la mascota es mía. Hazme 5 preguntas, una a la vez, para que yo decida
cómo es: su forma, sus colores, su personalidad, una manía suya y cómo habla.
Antes del resumen, pregúntame lo que falte: su nombre y, si no te lo dije, para qué me acompaña.
Al final, resume mis respuestas en 4 líneas: qué es, su nombre, su personalidad en tres
palabras y para qué me acompaña.
Después escribe su descripción visual, para que yo la pegue igual en cada pedido de dibujo.
Usa sólo lo que yo decidí; si falta un dato, pregúntamelo en vez de inventarlo:
- Forma: su cuerpo, sus proporciones y sus partes.
- Colores: el de cada parte y, si cambia de color, cuándo.
- Lo que se mueve: la parte que se mece (cola, antena, oreja, hoja) y qué indica, si indica algo.
- Detalle propio: lo que la hace inconfundible.
- Estilo: simple y tierno, formas redondeadas, colores planos, sin degradados, cuerpo completo.
Por último, escríbeme el prompt de su hoja de stickers, listo para copiar, en este orden:
1. Esta frase, tal cual:
Usa EXACTAMENTE el personaje de la imagen de referencia que adjunto y crea una hoja con
15 stickers distintos de él.
2. «El personaje:» y su descripción visual.
3. 15 stickers numerados, uno por línea, sacados de lo que yo decidí: sus estados, su manía,
   su personalidad y sus caras feliz, concentrada, arrastrada y dormida.
4. Estas reglas, copiadas tal cual:
- Stickers 2D, colores planos, contorno oscuro grueso alrededor de todo el personaje, sin
  degradados ni sombras.
- El personaje es IDÉNTICO en los 15: mismo diseño, proporciones y tamaño. Sólo cambian la
  expresión, la pose y el color cuando un sticker lo pide.
- Imagen horizontal: 5 columnas × 3 filas, en el orden de la lista, de izquierda a derecha
  y de arriba abajo.
- Fondo BLANCO puro (#FFFFFF), liso. Ningún sticker toca a otro ni el borde de la imagen.
- Cada sticker es UNA SOLA PIEZA: lo que lo acompaña (gotas, líneas de movimiento, objetos)
  toca su cuerpo.
- Si el personaje o una parte suya es blanca, píntala blanco hueso para que no se pierda en
  el fondo.
- SIN TEXTO: ni nombres, ni números, ni letras.
- SIN LÍNEAS DE CUADRÍCULA y SIN MARCOS: ni bordes, ni tarjetas, ni contornos de troquel
  alrededor de cada sticker.
Si mi idea se parece a un personaje con dueño (de una serie, un juego, una película, una
marca o una institución), dímelo y ayúdame a volverla original.
```

<details><summary>Así quedaron el resumen y la descripción del ejemplo (Brote)</summary>

```text
Qué es: un brote de planta, verde.
Nombre: Brote.
Personalidad: tranquilo, curioso, paciente.
Me acompaña mientras estudio: crece cuando termino lo que empiezo.

Descripción visual:
- Forma: cuerpo redondo, más ancho abajo, con una panza ovalada; en la cabeza, un tallo
  corto y un poco curvo con dos hojas.
- Colores: cuerpo verde claro, panza verde más pálido, hojas en dos tonos de verde, ojos
  oscuros con un brillo blanco, mejillas rosadas.
- Lo que se mueve: el tallo con sus dos hojas, que se mece.
- Detalle propio: las mejillas rosadas.
- Estilo: simple y tierno, formas redondeadas, colores planos, sin degradados, cuerpo completo.
```

</details>

<a id="dibujo"></a>

## 2 · Su dibujo

En `[qué es, colores, rasgos]` pega la descripción visual del paso 1; si no la tienes,
escribe qué es, sus colores y sus rasgos. Las reglas técnicas no se tocan: el diagnóstico
las revisa una por una.

```text
Necesito el dibujo de mi mascota como SVG para una página web.
Mi mascota es [qué es, colores, rasgos]. Estilo: simple y tierno, formas redondeadas,
colores planos.
Reglas técnicas (son importantes):
- Un solo <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">, sin width ni height.
- De frente, ocupando casi todo el cuadro, con la base cerca de abajo (y ≈ 185).
- Cada ojo dentro de su propio <g class="ojo"> (dos grupos).
- La boca en una forma rellena con class="boca".
- El cuerpo dentro de <g class="cuerpo">. Si tiene algo que se pueda mecer (cola,
  antena, oreja, hoja), ponlo en <g class="mueve">.
- Sin <script>, sin texto, sin imágenes incrustadas y sin <style>: el color va en el
  fill de cada forma.
Devuélveme sólo el código SVG.
```

### Su hoja de stickers (5 × 3)

Cuando tu mascota ya se vea en la página, toma una captura de pantalla de ella: esa es la
imagen de referencia. Abre una IA que genere imágenes (por ejemplo ChatGPT o Gemini),
adjunta la captura y pega el prompt de stickers que te dejó el paso 1. Si no lo tienes,
completa este:

```text
Usa EXACTAMENTE el personaje de la imagen de referencia que adjunto y crea una hoja con
15 stickers distintos de él.
El personaje: [pega la descripción visual del paso 1]
Stickers, en este orden:
[pega los 15 stickers que te dejó el paso 1, o escribe los tuyos: uno por línea, numerados]
Reglas:
- Stickers 2D, colores planos, contorno oscuro grueso alrededor de todo el personaje, sin
  degradados ni sombras.
- El personaje es IDÉNTICO en los 15: mismo diseño, proporciones y tamaño. Sólo cambian la
  expresión, la pose y el color cuando un sticker lo pide.
- Imagen horizontal: 5 columnas × 3 filas, en el orden de la lista, de izquierda a derecha
  y de arriba abajo.
- Fondo BLANCO puro (#FFFFFF), liso. Ningún sticker toca a otro ni el borde de la imagen.
- Cada sticker es UNA SOLA PIEZA: lo que lo acompaña (gotas, líneas de movimiento, objetos)
  toca su cuerpo.
- Si el personaje o una parte suya es blanca, píntala blanco hueso para que no se pierda en
  el fondo.
- SIN TEXTO: ni nombres, ni números, ni letras.
- SIN LÍNEAS DE CUADRÍCULA y SIN MARCOS: ni bordes, ni tarjetas, ni contornos de troquel
  alrededor de cada sticker.
```

Revisa la hoja antes de usarla: 15 stickers separados, el mismo personaje en todos, sin marcos ni texto. Si sale con marcos, texto o piezas sueltas, pídela de nuevo con el mismo prompt.

Ejemplos hechos con este prompt para Guisante, un guisante nerd que cambia de color según cómo va el trabajo:

![Hoja de stickers de Guisante hecha con Gemini](ejemplos/hoja-stickers-gemini.jpg)

**Gemini.** Respetó la cuadrícula, el fondo blanco y el personaje, pero dejó sueltas varias líneas de movimiento y signos: no cumplió «una sola pieza». Al recortar, déjalas fuera o pide la hoja de nuevo.

![Hoja de stickers de Guisante hecha con ChatGPT](ejemplos/hoja-stickers-chatgpt.jpg)

**ChatGPT.** También respetó la cuadrícula, el fondo y el personaje. Dejó sueltos los signos amarillos y varias líneas de movimiento, y en el sticker 10 la cuerda llega hasta el borde de la imagen.

<a id="frases"></a>

## 3 · Sus frases

```text
Mi mascota se llama [nombre]. Es [qué es] y su personalidad es [tres palabras].
Me acompaña mientras [lo que haces].
Escribe sus frases en español, cortas (máximo 80 letras), con su voz.
Devuélvelas como este objeto de JavaScript, con 3 a 5 frases por categoría:
frases: {
  saludo: [],          // cuando abro la página
  toque: [],           // cuando la toco
  ocio: [],            // comentarios espontáneos y útiles (agua, postura, pausas)
  dormir: [],          // cuando se duerme
  despertar: [],       // cuando la despierto
  pomodoroInicio: [],  // al empezar 25 minutos de concentración
  pomodoroFin: [],     // al terminarlos
}
```

<a id="juntar"></a>

## 4 · Júntalo

Si tu IA trabaja en tu editor:

```text
Pon este SVG y estas frases en personaje/personaje.js.
Mantén la estructura del archivo y su última línea.
```

Si usas un chat: reemplaza tú el `nombre`, la `descripcion`, el bloque `frases` y el SVG
que va entre las comillas invertidas de `personaje/personaje.js`. Después abre
`diagnostico.html`: «Tu personaje» y «¿Es tu personaje?» tienen que salir ✅.

<a id="caras"></a>

## 5 · Sus caras

Elige al menos dos estados: `feliz`, `arrastrada`, `concentrada`, `dormida`. Se
escriben exactamente así.

```text
Lee AGENTS.md. Quiero que mi mascota cambie de cara según lo que le pasa. En el SVG de
personaje/personaje.js agrega partes nuevas, sin cambiar las que ya están:
- feliz (cuando la toco): [cómo se ve]
- arrastrada (cuando la muevo): [cómo se ve]
- concentrada (durante el pomodoro): [cómo se ve]
- dormida (cuando duerme): [cómo se ve]
Reglas:
- Una parte que sólo se ve en un estado lleva class="si-<estado>".
- Una parte que se esconde en ese estado lleva además class="no-<estado>"
  (por ejemplo, los ojos normales: class="ojo no-feliz").
- Los estados se escriben exactamente así: feliz, dormida, concentrada, arrastrada.
- Lo que va encima (gafas sobre los ojos) va después en el SVG.
- Sin <style>, sin <script>, sin texto. Devuélveme el SVG completo.
```

Si usas un chat: tu IA no ve tu dibujo. Debajo del prompt pega tu SVG actual completo; si no, te dibuja otra mascota.

¿Se complica? Pide una sola cara: feliz, con los ojos cambiados por dos arcos `^ ^`.

<a id="funciones"></a>

## 6 · Dos funciones útiles

Elige **dos**. Recomendado: Notas o Tareas primero. Después de cada una, revisa su
lista punto por punto: «parece que sí» no vale.

### [Receta 1 · Notas rápidas](recetas/01-notas.md)

tu mascota te guarda notas cortas y siguen ahí cuando recargas la página.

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

**Cómo sabes que funciona**

- [ ] Aparece el botón **📝 Notas** y abre un panel.
- [ ] Escribes una nota, la guardas (con el botón o con Enter) y aparece en la lista.
- [ ] Recargas la página y la nota sigue ahí.
- [ ] Puedes borrar una nota.
- [ ] Escribe como nota `<b>hola</b>`: debe verse tal cual, con los símbolos. Si se ve **hola** en negrita, tu IA usó `innerHTML` con lo que escribes, y eso deja ejecutar código ajeno. Pídele que use `textContent`.

### [Receta 2 · Tareas que celebran](recetas/02-tareas.md)

una lista de pendientes; cada vez que tachas una, tu mascota lo celebra.

Si tu IA trabaja en un chat, pégale también `AGENTS.md`, `index.html` y `funciones/pomodoro.js`.

```text
Lee AGENTS.md. Quiero agregarle a mi mascota una lista de tareas que celebra.
- Crea funciones/tareas.js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Un botón "✅ Tareas" en la barra abre y cierra un panel (Mascota.panel).
- En el panel: un campo para escribir una tarea (se agrega con Enter o con un botón) y la
  lista, cada tarea con una casilla para marcarla como hecha.
- Al marcar una tarea como hecha: se ve tachada, la mascota reacciona feliz, suena
  Mascota.sonar("fin") y dice una frase corta de celebración (varias, al azar).
- Un botón "Quitar las hechas" que sólo aparece si hay alguna hecha.
- Las tareas, con su estado, se guardan con Mascota.guardar y siguen al recargar.
- Agrega <script src="funciones/tareas.js"></script> en index.html, después de las
  otras funciones. No cambies personaje/ ni mascota/.
Al terminar, dime qué archivos cambiaste y cómo pruebo que funciona.
```

**Cómo sabes que funciona**

- [ ] Aparece **✅ Tareas** y abre un panel.
- [ ] Agregas dos tareas; las dos aparecen.
- [ ] Marcas una: se tacha, la mascota salta y dice algo. Si tienes el sonido activado, suena.
- [ ] Recargas: siguen las dos, y la marcada sigue marcada.
- [ ] **Quitar las hechas** borra sólo la marcada.
- [ ] Escribe como tarea `<i>hola</i>`: debe verse con los símbolos, no en cursiva.

### [Receta 3 · Pausas: agua y estirarse](recetas/03-pausas.md)

tu mascota te recuerda tomar agua, estirarte o descansar la vista, sin volverse una alarma molesta.

```text
Lee AGENTS.md. Quiero que mi mascota me recuerde hacer pausas sin molestar.
- Crea funciones/pausas.js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Cada 45 minutos me recuerda algo saludable, al azar: tomar agua, estirar la espalda,
  mirar lejos para descansar la vista, pararme un minuto. Lo dice con Mascota.decir y
  suena Mascota.sonar("aviso").
- Un botón en la barra cambia el intervalo: 45, 30, 60 minutos o apagadas. La etiqueta
  muestra el valor actual y la elección se guarda con Mascota.guardar.
- Reglas para no molestar:
  - Nunca recuerda durante un pomodoro (escucha "pomodoro:inicio" y "pomodoro:fin" con
    Mascota.en). Si le tocaba durante el pomodoro, recuerda poco después de que termine.
  - Si Mascota.estaDormida() es verdadero, no recuerda.
  - Cuando la mascota despierta (evento "despierta"), la cuenta empieza de nuevo.
- Revisa la hora con un setInterval cada 30 segundos, comparando con Date.now(); no uses
  un setTimeout de 45 minutos.
- Modo de prueba: si la dirección trae ?pausas=1, el intervalo es de 1 minuto (sin
  guardarlo), para probar sin esperar.
- Agrega <script src="funciones/pausas.js"></script> en index.html, después de las
  otras funciones. No cambies personaje/ ni mascota/.
Al terminar, dime qué archivos cambiaste y cómo pruebo que funciona sin esperar 45 minutos.
```

**Cómo sabes que funciona**

- [ ] Aparece **💧 Pausas: cada 45 min**. Al pulsarlo cambia a 30, 60, apagadas y otra vez 45.
- [ ] Recargas y recuerda tu elección.
- [ ] Abre `index.html?pausas=1`, mueve el mouse de vez en cuando y espera: en un minuto llega el recordatorio.
- [ ] Con un pomodoro corriendo (`?minutos=2`), no te recuerda nada hasta que termina.
- [ ] Revisa en el código que no hay un `setTimeout` de 45 minutos. ¿Por qué crees que la receta lo pide así? (Pista: ¿qué pasa si cambias el intervalo a la mitad?)

### [Receta 4 · Voz](recetas/04-voz.md)

tu mascota dice en voz alta lo que escribe en su burbuja.

```text
Lee AGENTS.md. Quiero que mi mascota hable en voz alta.
- Crea funciones/voz.js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Si el navegador no tiene speechSynthesis, que la mascota lo diga con Mascota.decir y
  no haga nada más.
- Un botón "🗣️ Voz: no" / "🗣️ Voz: sí" la activa y desactiva. Empieza desactivada y
  la elección se guarda con Mascota.guardar.
- Escucha el evento "dice" con Mascota.en: si la voz está activa y Mascota.silenciada()
  es falso, lee el texto con speechSynthesis. Antes de hablar, cancela lo que estuviera
  diciendo.
- Elige una voz en español si hay (prefiere es-419, es-MX, es-CO o es-US; si no,
  cualquier es-). Quita los emojis del texto antes de leerlo.
- Agrega <script src="funciones/voz.js"></script> en index.html, después de las otras
  funciones. No cambies personaje/ ni mascota/.
Al terminar, dime qué archivos cambiaste y cómo pruebo que funciona.
```

**Cómo sabes que funciona**

- [ ] Aparece **🗣️ Voz: no**. Al pulsarlo cambia a **sí** y la mascota habla.
- [ ] Tocas la mascota: lo que dice la burbuja se escucha.
- [ ] Con **🔕 Sin sonido** no se escucha nada, aunque la voz esté en **sí**.
- [ ] Tocas varias veces seguidas: no se amontonan las frases, se corta la anterior.
- [ ] No lee los emojis en voz alta ("cara sonriente...").

### [Receta 5 · Clima](recetas/05-clima.md)

le dices tu ciudad y tu mascota te cuenta el clima del día y qué llevar.

```text
Lee AGENTS.md. Quiero que mi mascota me cuente el clima de mi ciudad con Open-Meteo
(sin clave).
- Crea funciones/clima.js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Un botón "🌦️ Clima" abre un panel (Mascota.panel) con un campo "Tu ciudad" y un
  botón Ver.
- Paso 1, buscar la ciudad:
  https://geocoding-api.open-meteo.com/v1/search?name=CIUDAD&count=1&language=es
  (results[0] trae latitude, longitude, name y country).
- Paso 2, el pronóstico:
  https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1
- Muestra en el panel la temperatura actual, la mínima y la máxima de hoy y la
  probabilidad de lluvia. La mascota da un consejo con Mascota.decir: paraguas si la
  lluvia es 50 % o más, agua si la máxima pasa de 28 °C, abrigo si la mínima es 10 °C o
  menos.
- Errores: si la ciudad no aparece, dilo; si falla la conexión o tarda más de 8
  segundos (AbortController), la mascota dice que no pudo ver el clima.
- Guarda la última ciudad con Mascota.guardar; al abrir el panel, consulta esa ciudad.
- Muestra abajo del panel "Datos: Open-Meteo.com (CC BY 4.0)" con un enlace a
  https://open-meteo.com/.
- Agrega <script src="funciones/clima.js"></script> en index.html, después de las otras
  funciones. No cambies personaje/ ni mascota/.
Al terminar, dime qué archivos cambiaste y cómo pruebo los casos de error.
```

**Cómo sabes que funciona**

- [ ] Escribes tu ciudad, pulsas **Ver** y aparecen la temperatura y la lluvia.
- [ ] La mascota da un consejo que tiene sentido con esos números.
- [ ] Escribes `Xyzqwe`: te dice que no encontró la ciudad.
- [ ] Apaga el wifi y vuelve a consultar: la mascota dice que no pudo ver el clima (y no se queda en "Buscando…" para siempre).
- [ ] Recargas, abres el panel: ya tiene tu ciudad.
- [ ] Está el crédito a Open-Meteo con su enlace.

### [Receta 6 · ¿Cómo quedaste?](recetas/06-energia.md)

al terminar cada pomodoro, tu mascota te pregunta cuánta energía te queda y lleva la cuenta del día: cuántos hiciste, cuántos minutos y cómo te sentiste.

```text
Lee AGENTS.md. Quiero que mi mascota me pregunte cómo quedé después de cada pomodoro.
- Crea funciones/energia.js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Escucha "pomodoro:fin" con Mascota.en (trae { minutos }). Cuando llega, abre un panel
  (Mascota.panel) que pregunta "¿Cuánta energía te queda?" con cinco botones de cara
  (😫 😕 😐 🙂 🤩), cada uno con un aria-label "Energía N de 5".
- Al elegir, guarda { hora, minutos, energia } en una lista del día con Mascota.guardar,
  usando una clave con la fecha local (por ejemplo "energia:2026-12-03").
- Si la energía es 1 o 2, la mascota sugiere un descanso largo; si no, te anima. Desde
  el cuarto pomodoro del día, celebra la racha.
- Un botón "📊 Hoy" abre el mismo panel con el resumen: cuántos pomodoros, cuántos
  minutos y la energía promedio.
- Agrega <script src="funciones/energia.js"></script> en index.html, después de las otras
  funciones. No cambies personaje/ ni mascota/ ni funciones/pomodoro.js.
Al terminar, dime qué archivos cambiaste y cómo lo pruebo sin esperar 25 minutos.
```

**Cómo sabes que funciona**

- [ ] Abre `index.html?minutos=0.2` (12 segundos), pulsa **🍅** y espera: al terminar se abre la pregunta con las cinco caras.
- [ ] Eliges una cara; el resumen dice "Hoy: 1 pomodoro".
- [ ] Recargas, pulsas **📊 Hoy**: el resumen sigue ahí.
- [ ] Eliges 😫 en otro pomodoro: la mascota te sugiere descansar.
- [ ] Revisa en el código que `funciones/pomodoro.js` no cambió (`git diff funciones/pomodoro.js` debe salir vacío).

### ¿Te sobra tiempo? Inventa tu propia función

Escribe primero tu lista de «cómo sé que funciona»; después pídesela.

```text
Lee AGENTS.md. Quiero agregarle a mi mascota [qué hace, en una frase].
- Crea funciones/[nombre].js con Mascota.agregarFuncion (usa funciones/pomodoro.js de ejemplo).
- Se activa con [un botón "[emoji] [Etiqueta]" en la barra / al tocarla / al terminar el pomodoro].
- Lo que pasa: [paso a paso, como se lo contarías a alguien].
- [Si guarda algo:] Se guarda con Mascota.guardar y sigue ahí al recargar.
- Lo que yo escriba se muestra con textContent, nunca con innerHTML.
- Agrega <script src="funciones/[nombre].js"></script> en index.html, después de las
  otras funciones. No cambies personaje/ ni mascota/.
Así voy a comprobar que funciona:
- [lo primero que voy a probar y qué debe pasar]
- [lo segundo]
- [qué pasa si recargo la página]
Al terminar, dime qué archivos cambiaste y cómo pruebo que funciona.
```

<a id="prueba"></a>

## 7 · La prueba primero

Dos pedidos, en este orden. Después del primero, `pruebas.html` tiene que salir
**rojo**: si sale verde, tu IA se saltó la instrucción o la prueba no prueba nada.
Detalle en la [receta 7](recetas/07-saludo.md).

Si tu IA trabaja en un chat, pégale también `AGENTS.md`, `pruebas.html` y `pruebas/ejemplo.prueba.js`.

**Pedido 1 · sólo la prueba (debe salir ROJO)**

```text
Lee AGENTS.md. Quiero que mi mascota salude según la hora, pero primero quiero la prueba.
- Crea pruebas/saludo.prueba.js con el formato de pruebas/ejemplo.prueba.js.
- La regla se llamará saludoSegunHora(hora) y vivirá en las reglas de la función "saludo":
  úsala con reglasDe("saludo").
- De 5 a 11: "Buenos días". De 12 a 18: "Buenas tardes". De 19 a 4: "Buenas noches".
  Una hora que no existe (24 o -1): "Hola".
- Prueba justo los bordes: 4, 5, 11, 12, 18, 19, 0 y 23, y las dos horas que no existen.
- Agrega <script src="pruebas/saludo.prueba.js"></script> en pruebas.html, al final de
  las pruebas.
- Todavía no escribas funciones/saludo.js.
```

**Pedido 2 · el código (debe salir VERDE)**

```text
Ahora escribe funciones/saludo.js para que pasen las pruebas de pruebas/saludo.prueba.js.
No cambies la prueba.
- Usa Mascota.agregarFuncion({ nombre: "saludo", reglas: { saludoSegunHora(hora) { ... } },
  iniciar(M, reglas) { ... } }).
- Al abrir la página, la mascota dice en una sola burbuja el saludo de la hora, un punto
  y una frase suya de M.frase("saludo"). Por ejemplo: "Buenas tardes. ¡Hola! Aquí estoy".
- Agrega <script src="funciones/saludo.js"></script> en index.html, después de las otras
  funciones, y también en pruebas.html, en la parte de "lo que se prueba" (antes de las
  pruebas).
Al terminar, dime qué archivos cambiaste.
```

**Cómo sabes que funciona**

- [ ] Después del pedido 1, las pruebas del saludo salían rojas.
- [ ] Ahora `pruebas.html` sale toda verde, y en "Archivos de pruebas cargados" aparece `saludo.prueba.js`.
- [ ] La prueba no cambió con el pedido 2: `git diff pruebas/` no muestra nada.
- [ ] Recargas `index.html` y te saluda según la hora de tu computador.
- [ ] **Rómpela a propósito:** en `funciones/saludo.js` cambia el `12` por `13` y recarga `pruebas.html`. Al menos una prueba se pone roja. Si ninguna cambia, a la prueba le falta ese borde. Devuelve el `12`.

<a id="ficha"></a>

## 8 · Su ficha

```text
Lee el proyecto y llena MI-MASCOTA.md siguiendo sus títulos. Usa sólo lo que está en el
código. Si algo no lo puedes saber leyendo los archivos, escribe [pendiente].
No llenes la sección "Lo que mi IA hizo mal".
```

Después revisa cada frase contra tu mascota: ¿hace eso de verdad? Borra lo inventado.
La sección «Lo que mi IA hizo mal» la escribes tú.

<a id="rescate"></a>

## 9 · Cuando algo sale mal

Si el cambio rompió todo, primero vuelve atrás con `git restore .` y empieza de nuevo
desde tu último punto de rescate.

### El diagnóstico sale en rojo (❌)

```text
El diagnóstico dice esto:
[pega la línea del diagnóstico]
Arréglalo sin cambiar nada más y dime exactamente qué cambiaste.
```

### Sale el aviso rojo arriba, o un error en la consola (F12)

```text
Al abrir index.html sale este error en la consola:
[pega el error completo]
Dime qué archivo lo causa y por qué. Arréglalo sin tocar mascota/ ni personaje/.
```

### Tu IA dice «listo»

```text
Antes de darlo por terminado: ¿qué archivos cambiaste y qué tengo que hacer yo,
botón por botón, para comprobar que funciona? Si hay algo que no pudiste probar, dímelo.
```

### Hizo algo que no le pediste

```text
Hiciste algo que no te pedí: [qué hizo].
Explícame por qué. Si no hacía falta, deshazlo y deja sólo lo que te pedí.
```

### Cambió la prueba para que pasara

```text
Cambiaste la prueba para que pasara, y eso no se vale: ya la devolví como estaba.
No toques pruebas/. Cambia sólo el código hasta que la prueba pase.
Si crees que la prueba está mal, dímelo y explícame por qué antes de cambiar nada.
```

### Rehízo tu dibujo al agregarle caras

```text
Rehiciste mi dibujo y ya no es mi mascota. Parte exactamente de este SVG y sólo
AGREGA las partes nuevas, sin cambiar ni borrar las que ya están:
[pega tu SVG]
```

### El dibujo no sale después de dos intentos

```text
Hazme la misma mascota, pero sólo con círculos, elipses y dos colores.
Mantén todas las reglas técnicas que te di antes.
```

### El chat te devolvió un archivo cortado

```text
Tu respuesta llegó cortada. Dame sólo el archivo nuevo de funciones/, completo,
y aparte la única línea que tengo que agregar en index.html.
```

<a id="cierre"></a>

## 10 · Muestra y cierre

Muéstrale tu mascota a dos personas: sus caras, una función y `pruebas.html` en verde.
Responde en una frase:

1. ¿Qué hizo bien tu IA a la primera?
2. ¿Qué rompió o inventó?
3. ¿Cómo te diste cuenta? ¿Qué te hizo dudar de lo que te dijo?
