# AR Edu — Explora en 3D (estilo Merge EDU)

Página web de **realidad aumentada**: apuntas la cámara a un marcador (o a un cubo
de 6 caras) y aparece un modelo 3D con su explicación en español. Incluye tres temas:

- 🪐 **Sistema Solar** — el Sol y los 8 planetas en órbita (toca cada uno).
- 🧍 **Cuerpo Humano** — por capas: piel, órganos (tocables) y esqueleto.
- ⚙️ **Máquinas** — máquinas simples animadas: engranajes, palanca, polea y plano inclinado.

Funciona en el navegador del móvil, sin instalar nada.

---

## ⚠️ Sobre el cubo de Merge (léelo primero)

El **Merge Cube físico** usa un sistema de seguimiento **propietario**: su patrón de
superficie no son los marcadores con borde que las librerías de AR web saben leer.
De hecho Merge sacó su propia versión web ("Merge 3D") justamente porque el cubo
necesita *su* software. **Con librerías libres no se puede rastrear de forma fiable
el cubo de Merge tal cual.**

La solución que usa este proyecto logra **la misma experiencia** con marcadores que
sí son rastreables en la web:

1. **Marcador plano** (recomendado para empezar) → página `index.html`.
2. **Cubo casero de 6 caras** que armas tú (estilo Merge) → página `cubo.html`.

Las dos muestran exactamente el mismo contenido 3D.

---

## Archivos

```
index.html        App principal. Usa un marcador plano ("Hiro").
cubo.html         Variante con cubo de 6 caras (marcadores de código de barras).
marcadores.html   Marcadores para IMPRIMIR: el plano y el desarrollo del cubo.
css/style.css     Estilos de la interfaz que va sobre la cámara.
js/content.js     Textos y datos educativos (aquí editas/añades contenido).
js/scenes.js      Construye los modelos 3D (sistema solar, cuerpo, máquinas).
js/app.js         Lógica de la interfaz (cambiar de tema, explicaciones, etc.).
```

---

## Cómo probarlo

La cámara en el navegador **solo funciona sobre HTTPS** (o en `localhost`). Tienes dos vías:

### A) En el ordenador (rápido, para ver que funciona)
```bash
cd este-proyecto
python3 -m http.server 8000
```
Abre `http://localhost:8000/index.html` en Chrome/Firefox, permite la cámara y
apunta al marcador. Puedes mostrar el marcador en la pantalla de otro dispositivo
(ver `marcadores.html`) o imprimirlo.

### B) En el móvil (uso real) → necesitas HTTPS
Publica la carpeta en cualquier hosting estático con HTTPS, por ejemplo
**GitHub Pages**, Netlify o Vercel. Luego abre la URL en el móvil, permite la
cámara y apunta al marcador o al cubo.

> 💡 Dime y te lo **despliego en GitHub Pages** para que tengas una URL lista para el móvil.

---

## Cómo usarlo

1. Abre `index.html` (marcador plano) o `cubo.html` (cubo de 6 caras).
2. Permite el acceso a la **cámara**.
3. Apunta al marcador → aparece el modelo 3D.
4. Abajo cambias de **tema**; los **chips** seleccionan planetas / capas / mecanismos.
5. También puedes **tocar** los objetos 3D para leer su explicación.

Marcadores para imprimir o mostrar en pantalla: abre **`marcadores.html`**.

---

## Cómo añadir o cambiar contenido

- **Textos** (nombres y explicaciones): edita `js/content.js`.
- **Modelos 3D**: edita `js/scenes.js`. Están hechos con primitivas (esferas, cilindros…),
  pero puedes cargar modelos reales en formato **glTF/GLB** con la etiqueta
  `<a-entity gltf-model="url.glb">` de A-Frame si quieres más detalle.
- Para un **tema nuevo**: añade su bloque en `content.js`, crea su componente en
  `scenes.js` y un botón en `index.html` / `cubo.html`.

---

## Tecnología

- [A-Frame](https://aframe.io) 1.3.0 — escena 3D declarativa (sobre three.js).
- [AR.js](https://github.com/AR-js-org/AR.js) 3.4.5 — seguimiento de marcadores en el navegador.
- Marcadores de código de barras imprimibles:
  [artoolkit-barcode-markers-collection](https://github.com/nicolocarpignoli/artoolkit-barcode-markers-collection).

El contenido educativo 3D es **original** (inspirado en el concepto de Merge EDU,
sin usar sus modelos ni recursos).

> Nota: contenido redactado y adaptado para cumplir con las licencias de las fuentes citadas.
