# Antes de llegar al taller

Son unos 15 minutos y se hacen **en casa**: el taller dura 3 horas y no queremos gastarlas
instalando. Al final de esta página hay una comprobación: si sale bien, estás listo.

## Lo que necesitas

### 1. Un navegador actualizado (obligatorio)

| Navegador | ¿Sirve? |
|---|---|
| **Chrome o Edge** (versión 116 o más) | Todo, incluida la ventana flotante. **Recomendado.** |
| **Firefox** (versión 151 o más) | Todo, incluida la ventana flotante. |
| **Safari** | Todo, menos la ventana flotante (Safari no la tiene). |

Para ver tu versión: menú del navegador → Ayuda → Acerca de. Si te ofrece actualizar,
hazlo.

### 2. Tu asistente de IA (obligatorio)

Con tu cuenta abierta y funcionando. Sirve cualquiera:

- **En un chat**: ChatGPT, Claude, Gemini, Copilot. Copias y pegas.
- **Dentro de tu editor**: GitHub Copilot, Cursor, Claude Code, Codex, Gemini CLI. Lee y
  edita el proyecto directamente.

Un plan gratuito también sirve. No hace falta ninguna clave de API.

### 3. Un editor de código (obligatorio)

[Visual Studio Code](https://code.visualstudio.com/) es gratuito y funciona en Windows,
macOS y Linux. Si ya usas otro, sirve.

### 4. Git (muy recomendado)

Git guarda **puntos de rescate**: si tu IA rompe algo, vuelves al último que funcionaba en
un segundo.

- **Windows**: instala [Git for Windows](https://git-scm.com/download/win) con las
  opciones que trae por defecto.
- **macOS**: abre Terminal y escribe `git --version`. Si no lo tienes, macOS te ofrece
  instalar las "herramientas de línea de comandos": acepta.
- **Linux**: `sudo apt install git` (Debian, Ubuntu, Mint) o el gestor de tu distribución.

Una sola vez, dile a git quién eres:

```bash
git config --global user.name "Tu nombre"
git config --global user.email "tu@correo.com"
```

¿No quieres instalar git? Descarga el ZIP del proyecto. Para tener puntos de rescate,
copia la carpeta entera antes de cada cambio grande (`mascota-copia-1`, `mascota-copia-2`...).

### 5. Una cuenta de GitHub (recomendada)

Es gratis ([github.com/signup](https://github.com/signup)). Con ella creas tu propia copia
del proyecto y, si quieres, la publicas al final del taller.

## Descarga el proyecto

El proyecto es una plantilla de GitHub: <https://github.com/Fedgutcor/tu-mascota-con-ia>

**Con cuenta de GitHub (recomendado):**

1. En esa página pulsa **Use this template → Create a new repository**.
2. Ponle un nombre (por ejemplo `mi-mascota`). Déjalo **público** si quieres publicar tu
   mascota al final (con una cuenta gratuita, GitHub Pages sólo publica repositorios
   públicos).
3. En tu repositorio nuevo, botón verde **Code** → copia la dirección HTTPS, y clónalo:

   ```bash
   git clone <la dirección de tu repositorio>
   cd <la carpeta que se creó>
   ```

**Sin cuenta de GitHub:** en la página de la plantilla, **Code → Download ZIP**, y
descomprímelo.

## Comprobación final (2 minutos)

1. Abre la carpeta del proyecto en tu editor.
2. Abre **`index.html` con doble clic** (desde el explorador de archivos). Debe aparecer
   Brote, una plantita verde que te saluda (es el ejemplo: en el taller crearás tu propio
   personaje). Tócala; arrástrala.
3. Abre **`diagnostico.html`** con doble clic. Mira que **"Tu personaje"** salga ✅. La fila **"¿Es tu
   personaje?"** sale ⚠️ porque todavía es Brote: es normal, eso lo haces en el taller.
4. Copia el **resumen** del final de esa página: si algo sale ❌, tráelo al taller.
5. Abre **`pruebas.html`** con doble clic: arriba debe decir ✅ y cuántas pruebas pasan.
6. Tu primer punto de rescate:
   - **Si clonaste con git**: ya lo tienes. Tu repositorio empieza con un commit
     ("Initial commit" si lo creaste desde la plantilla). Comprueba que git funciona con
     `git status`: debe decir que no hay nada para hacer commit
     (`nothing to commit, working tree clean`, o en español `nada para hacer commit, el
     árbol de trabajo está limpio`).
   - **Si bajaste el ZIP y tienes git**: abre una terminal en la carpeta del proyecto y
     escribe, uno por línea:

     ```bash
     git init
     git add -A
     git commit -m "arranque"
     ```

   - **Sin git**: copia la carpeta entera y llámala `mascota-copia-1`.

Listo. Nos vemos en el taller.

---

## ¿Hace falta un servidor? Casi nunca

En Chrome, Edge y Firefox **todo funciona con doble clic**, incluida la ventana flotante
(lo medimos en Chrome 158, Chromium 159 y Firefox 159). Sólo si `diagnostico.html` dice
**"contexto seguro: no"**, abre la página con un servidor local, desde la carpeta del
proyecto:

| Si tienes... | Escribe | Y abre |
|---|---|---|
| Python (macOS y Linux suelen traerlo) | `python3 -m http.server 8000` | `http://localhost:8000` |
| Python en Windows | `py -m http.server 8000` | `http://localhost:8000` |
| Node.js | `npx serve` | la dirección que te muestre |

Si el puerto 8000 está ocupado, usa otro número (8001, 8080...).

## Publicar tu mascota (opcional, para compartirla)

Con [GitHub Pages](https://docs.github.com/es/pages) tu mascota queda en internet con una
dirección para compartir:

1. Sube tus cambios a tu repositorio (`git push`). Si creaste el tuyo desde la plantilla,
   ya lo tienes; si no, crea uno **tuyo** en GitHub y súbelo. Con una cuenta gratuita
   tiene que ser **público**, así que revisa que no haya nada privado (la regla 7 de
   `AGENTS.md` ya prohíbe claves en el código).
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**,
   rama `main`, carpeta `/ (root)`. Guarda.
3. La dirección aparece en esa misma página. Según GitHub, cada cambio puede tardar
   **hasta 10 minutos** en publicarse.
