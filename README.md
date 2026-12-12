# Tu mascota con IA

Una mascota que vive en tu navegador y te acompaña mientras trabajas: te saluda, se
duerme cuando no estás, te cuida 25 minutos de concentración y puede flotar encima de
tus otras ventanas. Tú le das el personaje y las funciones; tu asistente de IA te ayuda
a construirlas.

Es HTML, CSS y JavaScript, sin instalar nada: **abre `index.html` con doble clic.**

## Empezar en un minuto

Este repositorio es una **plantilla**. Con tu cuenta de GitHub pulsa **Use this template →
Create a new repository**: tendrás tu propia copia, que después puedes publicar. Clónala:

```bash
git clone <la dirección de tu repositorio>
```

Sin cuenta de GitHub: **Code → Download ZIP**. Después:

1. Abre `index.html` con doble clic: aparece Brote, la mascota de ejemplo. En el taller
   la reemplazas por una inventada por ti.
2. Abre `diagnostico.html`: te dice qué puede hacer tu navegador.
3. Sigue la guía del taller: [`taller/GUIA.md`](taller/GUIA.md). Los prompts, listos para
   copiar: [`taller/PROMPTS.md`](taller/PROMPTS.md).

¿Te falta algo por instalar? [`taller/INSTALACION.md`](taller/INSTALACION.md).

## Qué trae

| | |
|---|---|
| **Personaje** | dibujo SVG que parpadea, respira, habla y duerme; frases propias |
| **Caras** | partes del dibujo que se ven sólo feliz, arrastrada, concentrada o dormida |
| **Sueño** | se duerme tras 10 minutos sin actividad (2 de noche); la despiertas tocándola |
| **Pomodoro** | 25 minutos con cuenta en el título de la pestaña; sobrevive a recargar |
| **Flotar** | ventanita encima de todo (Chrome, Edge y Firefox recientes) |
| **Control** | silencio, cuánto habla sola, posición recordada, teclado, menos movimiento si tu sistema lo pide |

Las funciones nuevas se agregan como archivos en `funciones/`. Ideas con su receta en
[`taller/recetas/`](taller/recetas/). La ficha de tu mascota va en
[`MI-MASCOTA.md`](MI-MASCOTA.md).

## Para tu asistente de IA

Las reglas del proyecto están en [`AGENTS.md`](AGENTS.md). Los asistentes que trabajan
dentro de tu editor lo leen solos; si usas un chat, pégaselo al empezar.

## Pruebas

**Sin instalar nada:** abre `pruebas.html` con doble clic. Corre las pruebas de
`pruebas/` y dice en verde lo que se cumple y en rojo qué esperaba y qué obtuvo. Nunca da
verde sin haber probado algo.

Si tienes Node.js:

```bash
node --test
```

Corre las mismas pruebas de `pruebas.html` y además revisa la lógica (tiempo del
pomodoro, cuándo dormir), que tu personaje esté completo y que cada archivo esté cargado
donde debe.

## Licencia

MIT. Brote, el personaje de ejemplo, está para que lo reemplaces por uno tuyo.
