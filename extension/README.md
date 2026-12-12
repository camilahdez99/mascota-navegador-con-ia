# Pepa (extensión de Chrome)

Pepa flota encima de las páginas que abres, sin ventana aparte, y te acompaña con un pomodoro de 25 minutos.

## Instalarla (una sola vez)

1. Abre `chrome://extensions` (en Edge: `edge://extensions`).
2. Activa el **Modo de desarrollador** (arriba a la derecha).
3. Pulsa **Cargar descomprimida** y elige esta carpeta `extension`.
4. Abre o recarga cualquier página: Pepa aparece abajo a la derecha.

Si cambias algo de esta carpeta, pulsa el botón de recargar (↻) de la extensión en `chrome://extensions` y recarga la página.

## Usarla

- **Arrástrala** a donde quieras: corre mirando hacia donde la llevas.
- **Pasa el mouse por encima** para ver sus botones: 🍅 empieza o detiene el pomodoro, ✕ la esconde en esa página.
- El pomodoro es el mismo en todas las pestañas.

## Conversar con Pepa (IA con Groq)

1. Crea una clave gratis en console.groq.com/keys (empieza por `gsk_`).
2. Toca el ícono de Pepa en la barra de extensiones de Chrome: se abren sus opciones.
3. Pega la clave y pulsa **Guardar y probar**.
4. En cualquier página, pasa el mouse sobre Pepa y pulsa 💬.

La clave se guarda sólo en tu navegador (`chrome.storage.local`). La usa `fondo.js`, que corre
aparte de las páginas, así que ninguna página que visites puede verla. Nunca va en el código.

## Sus 15 caras

Cuando no hay pomodoro, cada 1 a 3 minutos hace algo por su cuenta: come papita, suelta un dato o una ocurrencia, o toma una siesta.

| Sticker | Cuándo sale |
|---|---|
| 1 Saludo | en la primera página que abres (y otra vez si pasaron 30 minutos) |
| 2 Feliz | cuando la tocas |
| 3 Concentrada | durante el pomodoro |
| 4 Dato | de vez en cuando suelta un dato curioso (o una ocurrencia) |
| 5 Regaño | si la tocas en pleno pomodoro |
| 6 Enojada | si la tocas 3 veces en 6 segundos: tiembla y echa humo (y sigue brava si insistes) |
| 7 Curiosa | al despertarla |
| 8 Cansada | de noche, de vez en cuando |
| 9 Come papita | de vez en cuando se sienta y se come una papita de su cabeza |
| 10 Corre | mientras la arrastras |
| 11 Medita | su cara normal |
| 12 Agotada | cada 4 pomodoros del día: pausa larga |
| 13 Dormida | tras 5 minutos sin usar el computador (2 de noche), o una siesta corta de 25 a 50 s; nunca en pomodoro |
| 14 Habla | mientras dice algo |
| 15 ¡Eso! | al terminar un pomodoro |

## Dónde no aparece

Chrome no deja que las extensiones entren a sus propias páginas (`chrome://…`, la tienda de extensiones) ni al visor de PDF. Tampoco aparece encima de otros programas: sólo sobre las páginas del navegador.
