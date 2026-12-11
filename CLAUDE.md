# Cartografía sonora — contexto para Claude

Web del proyecto ALFA: «Cartografía sonora, escucha situada y transferencia educativa del patrimonio musical y textual de tradición oral en la provincia de Salamanca» (enero–diciembre de 2027). Un mapa para escuchar la música de tradición oral de la provincia, con cada pieza situada en los lugares a los que pertenece.

Este archivo recoge lo que la sesión que empezó el proyecto (10–11 de diciembre de 2026) sabía y el código no dice. Antes de tocar nada, lee también:

- `README.md` — arranque, páginas, modelo de datos, dónde está cada cosa.
- `docs/diseno.md` — la guía de diseño: identidad, colores, tipografía, piezas y cómo hacer una página nueva que encaje.
- `docs/proyecto.md` — qué pide el proyecto, la normativa educativa revisada, las decisiones tomadas sin confirmar y lo que falta.

## Cómo trabajar con el usuario

- **Responde en español.** El código y sus comentarios van en inglés; los textos de la web, las direcciones y los commits, en español.
- **DigiFolk es una referencia de gusto, no una plantilla.** El usuario lo dio como aproximación «al 80 %» de lo que le gusta en frontend (https://digifolk.usal.es, repositorio `juanjo810/digifolk`) y pidió expresamente un diseño propio. No copies su aspecto ni su código; la identidad de esta web está en `docs/diseno.md`.
- **Lo que no existe no se inventa.** Un audio, una partitura, un informante o un apartado de una situación de aprendizaje que falta es `null` en los datos y la web lo enseña como «pendiente» o «por definir». Nunca un valor de relleno que parezca real.
- **Todo el contenido actual es de ejemplo** y lo dice de sí mismo (aviso en todas las páginas, letras que empiezan por «Verso de ejemplo»). Los lugares son reales; sus coordenadas, aproximadas.
- **Las situaciones de aprendizaje no se redactan aquí.** El usuario pidió la estructura con dos partes (alumnado y profesorado), no el contenido: ese lo escribe el equipo del proyecto. Las tareas que hay son de ejemplo.
- **Commits y push, solo cuando el usuario lo pida.** Los cambios van en una rama, no directamente en `main`, salvo que diga otra cosa.
- Si algo del acta o de la normativa no está claro, pregunta o márcalo como abierto; no lo resuelvas por tu cuenta en silencio. Las decisiones ya tomadas sin confirmar están en `docs/proyecto.md`.

## Comandos

```
npm install
npm run dev        # http://localhost:8090 (puerto fijo)
npm test           # coherencia de los datos (vitest)
npm run build      # deja la web en dist/
```

Node 20 o superior. `.claude/launch.json` define la vista previa `cartografia-sonora` para el panel de navegador de la app de Claude.

## Antes de dar algo por terminado

1. `npm test` y `npm run build`, después del último cambio y no antes.
2. Abrir la página en el navegador, en escritorio (1440×900) y en móvil (375×812): sin errores de consola y sin desplazamiento horizontal.
3. Probar lo que se ha tocado como lo usaría una persona: pulsar, buscar, cambiar de modo.
4. Decir qué no se ha podido comprobar. Hoy siguen sin comprobar: la reproducción de audio (no hay grabaciones), la impresión en papel o PDF, la pantalla completa en un proyector, el `npm run preview` de `dist/` y otros navegadores que no sean Chromium.

## Lo esencial del código

- **Vue 3 + Vite + vue-router** con direcciones tras `#` (hash). Sin biblioteca de componentes, a propósito: la página que abre un QR tiene que cargar con poca cobertura.
- **`src/data/index.js` es la única puerta a los datos.** Las páginas no importan `pieces.js` ni `places.js` directamente. Cuando haya servidor, cambia ese archivo y nada más.
- **El modelo es «una pieza, varios lugares»**: cada pieza tiene `anchors` (lugar + relación `collected | mentioned | performed` + certeza + justificación), y exactamente uno es el principal. Está explicado en el README y lo vigilan las pruebas.
- **Dos modos**, visitante y aula (`src/composables/useMode.js`): un conmutador para toda la web, guardado en `localStorage` como `cs-mode`. Un enlace lo fija con `?modo=aula` o `?modo=visitante`.
- **Aula**: `src/data/curriculum.js` es lo que pide la normativa (leído en el texto oficial, con su referencia, citas literales) y `src/data/situations.js` son las seis situaciones. `sheetOf()` y `phasesOf()` en `data/index.js` las preparan para las páginas.
- **Cada sección tiene un color** (`src/utils/sections.js`); `App.vue` lo pone en `--section` según `meta.section` de la ruta.
- **Identificadores que no se pueden cambiar a la ligera**: `places[].id` va impreso en los QR (`#/lugar/<id>`) y `situations[].id` irá en fichas para los centros (`#/aula/<id>`).

## Trampas ya conocidas

- **Leaflet y Vue.** El contenedor del mapa lleva clases que pone Leaflet: no le enlaces `:class`, usa `classList` (así se hace con `cs-map--far`). Los marcadores miden 0×0, y la regla global `svg { max-width: 100% }` dejaba sus marcas invisibles: por eso existe `.cs-pin svg { max-width: none }`.
- **Un mapa creado oculto** (detrás de una pestaña) no puede encuadrar sus puntos ni medir sus etiquetas. `SoundMap` lo rehace la primera vez que su caja tiene tamaño (`fitted`, `stale`). Si añades otro sitio donde el mapa nace oculto, comprueba eso.
- **Mezclar objetos de `SECTIONS`.** Tienen una clave `text` (un color). `{ ...item, ...SECTIONS[key] }` pisa el `text` del elemento con un color: ya pasó en la portada. Copia solo las claves que necesites.
- **Título de la pestaña.** Las páginas sin `meta.title` (pieza, lugar, situación) lo ponen ellas con `watchEffect`. El router no lo repone cuando solo cambia `?query` o `#parte`.
- **Enlaces a una parte de una página**: con `hash` en el `router-link` (`{ name: 'project', hash: '#modelo' }`), no con `href="#modelo"`, que el router leería como una página.
- **Probar el modo aula cambia el modo guardado.** Si abres una dirección con `?modo=aula` en el navegador del usuario, déjalo después como estaba.
- **Panel de navegador de la app de Claude.** En una pestaña en segundo plano no corren las animaciones, las transiciones, el desplazamiento suave ni `ResizeObserver` hasta que se pinta un fotograma. Una captura de pantalla lo fuerza. Para revisar una página: termina las animaciones (`document.getAnimations().forEach(a => a.finish())`), añade `is-in` a los `.cs-reveal` y desplázate con `behavior: 'instant'`. No es un fallo de la web.
- **Windows.** Los heredocs muy largos de Bash se rechazan: los archivos grandes se escriben con la herramienta de escritura. `gh` puede no estar instalado.
- **npm y certificados (visto en el PC de sobremesa).** El `~/.npmrc` del usuario tenía un `cafile` que solo confiaba en la raíz de Avast y rompía `npm install`. Se resolvió pasando `--userconfig <un .npmrc vacío>` en esa orden. No se toca la configuración del usuario ni se desactiva la verificación TLS.

## Estado (11 de diciembre de 2026)

Hecho y revisado en navegador: portada, mapa, cancionero, ficha de pieza, ruta con QR, página de lugar, aula (buscador, seis situaciones con parte del alumnado y parte del profesorado, vista de una pieza para la pantalla de clase) y página del proyecto. 24 pruebas de datos.

Lo que falta está en `docs/proyecto.md` («Qué falta») y, para quien visita la web, en `#/proyecto`.
