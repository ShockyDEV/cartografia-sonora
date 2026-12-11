# Guía de diseño

Cómo está pensado el aspecto de la web y qué hay que respetar para que una página nueva parezca de la misma mano. Los valores exactos viven en `src/styles/tokens.css`; aquí está el porqué.

## La idea: un mapa que se escucha

El proyecto no digitaliza un cancionero: sitúa cada canción en sus lugares. El diseño dice lo mismo con tres recursos que se repiten en toda la web.

- **Curvas de nivel.** Son a la vez el relieve de un mapa y un sonido que se aleja de un punto. Se dibujan con una fórmula y una semilla (`src/utils/contours.js`), no son imágenes: la misma semilla da siempre el mismo dibujo.
- **Forma de onda.** Bajo los títulos y en el reproductor, las barras de una grabación.
- **Tres marcas de leyenda.** Un círculo, un rombo y un anillo para las tres maneras en que una pieza se une a un lugar. Son las mismas en el mapa, en las listas y en las fichas.

De [DigiFolk](https://digifolk.usal.es) se toma el gusto, no la forma: títulos grandes con una tipografía con carácter, un color por sección, elementos que aparecen al desplazarse. El usuario lo dio como referencia de lo que le gusta «al 80 %» y pidió identidad propia. No se copia su maquetación, su paleta ni sus componentes.

## Principios

1. **El territorio pone los colores.** La paleta sale de la provincia, no de una rueda de color. Ningún componente tiene un color propio.
2. **El color nunca es la única pista.** Cada relación tiene además una forma; cada estado, un texto.
3. **Lo pendiente se ve como pendiente.** Guarda su sitio en la página y dice qué irá allí. Nunca un relleno que parezca real.
4. **Ligera.** Sin biblioteca de componentes ni fuentes de terceros. La página que abre un QR se carga de pie, en la calle, con poca cobertura.
5. **El movimiento acompaña.** Nada que haya que esperar para leer, y nada si la persona ha pedido menos movimiento.

## Color

### Base

| Token | Valor | Para qué |
| --- | --- | --- |
| `--paper` | `#f6f1e6` | Fondo de la web |
| `--surface` | `#fffdf7` | Tarjetas y campos sobre el papel |
| `--soft` | `#ece5d6` | Huecos y cosas apagadas (reproductor sin audio, cajas pendientes) |
| `--ink` | `#211c17` | Texto, filetes fuertes |
| `--muted` | `#675e50` | Texto secundario |
| `--line` | `#d9cfbb` | Bordes y separadores |
| `--deep` | `#15201b` | Bandas oscuras: pie, reproductor, «producto final» |
| `--on-deep`, `--on-deep-muted` | `#f3eee2`, `#aebbad` | Texto sobre `--deep` |

### Territorio: un color por sección

| Sección | Token | Valor | De dónde viene |
| --- | --- | --- | --- |
| Portada | `--holm` | `#2c6a4d` | Las encinas de la dehesa |
| Mapa | `--river` | `#1c6885` | El Tormes |
| Cancionero | `--vitor` | `#a5382a` | El rojo de los vítores |
| Ruta | `--stone` | `#c58f2c` | La piedra dorada de Villamayor |
| Aula | `--heather` | `#764784` | El brezo de la sierra |
| El proyecto | `--slate` | `#434d57` | La pizarra |

Cada uno tiene su tinte claro (`--holm-tint`, `--heather-tint`…) para fondos de bloque.

La sección de una ruta se declara en `meta.section` (`src/router/index.js`). `App.vue` la convierte en cuatro variables que usan la cabecera, los banners y los botones:

- `--section` — el color.
- `--on-section` — lo que se escribe encima. Es papel en todas menos en Ruta: el ocre es demasiado claro para texto claro y lleva tinta.
- `--section-text` — el color cuando es él mismo texto o una línea fina sobre papel. En Ruta es `--stone-deep` (`#8a5f0c`), el mismo ocre oscurecido.
- `--section-tint` — el tinte.

**En una página, usa estas variables y no el color de la sección por su nombre**, salvo cuando el bloque es de otra sección a propósito (la tarjeta «En el aula» de una ficha de pieza es brezo aunque la página sea del cancionero).

### Relaciones

| Relación | Token | Forma |
| --- | --- | --- |
| Lugar de recogida (`collected`) | `--rel-collected` `#b8402e` | Círculo lleno |
| Lugar mencionado en el texto (`mentioned`) | `--rel-mentioned` `#1f7396` | Rombo |
| Lugar de práctica (`performed`) | `--rel-performed` `#c58f2c` | Anillo con punto |

### Contraste

Medido sobre los pares que se usan (WCAG, texto normal pide 4,5):

| Par | Contraste |
| --- | --- |
| Tinta sobre papel | 15,0 |
| Texto secundario sobre papel / sobre `--soft` / sobre tinte de brezo | 5,7 / 5,1 / 5,0 |
| Papel sobre encina, río, vítor, brezo, pizarra | 5,7 / 5,5 / 5,8 / 6,2 / 7,7 |
| Tinta sobre ocre | 5,9 |
| **Papel sobre ocre** | **2,5 — no se usa** |
| Ocre oscuro (`--stone-deep`) sobre papel | 5,0 |
| Brezo sobre papel / sobre su tinte | 6,2 / 5,5 |
| Texto claro sobre `--deep` / secundario / ocre | 14,5 / 8,4 / 5,9 |

Si se añade un par nuevo, se mide antes.

## Tipografía

Tres familias, servidas desde la propia web (paquetes `@fontsource`, importados en `src/main.js`): nadie es rastreado por leer una página.

| Familia | Clase | Uso |
| --- | --- | --- |
| **Newsreader** (serif variable, con tamaño óptico) | `.cs-display` | Títulos, números grandes, la letra de las canciones, citas |
| **Instrument Sans** (variable) | cuerpo | Texto, botones, etiquetas largas. 17 px, interlínea 1,55 |
| **IBM Plex Mono** | `.cs-mono` | Etiquetas cortas en mayúsculas: antetítulos, códigos de pieza, coordenadas, «pendiente». 12 px, espaciado 0,08 em |

Costumbres:

- **Título con una palabra en cursiva.** Los títulos de sección llevan una palabra en `<em>`: cursiva fina y del color de la sección («Una canción para *la clase*»). Una sola por título.
- **Pesos de Newsreader:** 560 por defecto, 540 en títulos de tarjeta, 420 en números grandes y en preguntas en cursiva.
- **Tamaños con `clamp()`**, para que el título llene en un proyector y quepa en un móvil. Referencias: banner `clamp(44px, 6.4vw, 96px)`, título de sección `clamp(34px, 4.2vw, 58px)`, título de tarjeta 28–34 px.
- **Los ríos, en cursiva**, como en la rotulación de un mapa (`.is-water`).
- La letra de una canción acepta `--lyrics-size` desde fuera: así la agranda la vista de clase.

## Motivos

| Pieza | Qué es | Cómo se usa |
| --- | --- | --- |
| `ContourField` | Un trozo de relieve: una o varias colinas de curvas de nivel | `:hills="[{ cx, cy, rings, r0, step, seed, wobble, squash }]"`. Toma el color del texto que lo rodea. Va de fondo, con poca opacidad, nunca sobre texto que haya que leer |
| `WaveRule` | El filete bajo los títulos | `mode="draw"` (se dibuja al entrar en pantalla), `"hover"` (aparece al pasar por un ancestro con `.cs-hover`), `"static"` |
| `RelationMark` | La marca de una relación | Decorativa: el nombre de la relación va escrito al lado, o en `label` |
| `BrandMark` | El distintivo: un punto y el sonido que sale de él | Provisional, como el nombre |

**Semillas.** Cada banner lleva una semilla distinta para que no haya dos relieves iguales. Usadas: 19 (cancionero), 33 (ruta), 52 (aula), 61–66 (situaciones), 88 (proyecto), y `índice + 24` en las fichas de pieza. Para una página nueva, elige otra.

## Maquetación

- **Márgenes:** `--gutter` (`clamp(16px, 4.2vw, 64px)`) a los lados de todo. `.cs-page` es el cuerpo normal de una página.
- **Radios:** `--radius` (18 px) en tarjetas y bloques; `999px` en botones, chips, campos de búsqueda y el reproductor; 14 px en cajas interiores.
- **Banner de página:** `PageHero`, con `title`, `kicker`, `lead`, `seed` y `compact` para las páginas de detalle. Ranuras: `breadcrumb`, `title` y la de por defecto, para chips y pestañas.
- **Cabecera de sección:** dos columnas, a la izquierda el título grande con su cursiva y a la derecha un párrafo corto, alineados por abajo. En móvil, una debajo de otra. (`.head` en Aula, `.section-title` en El proyecto.)
- **Etiqueta de bloque:** una etiqueta en mono del color de la sección seguida de una línea hasta el margen (`.block-label`). Hoy está definida en cada vista que la usa.
- **Listas con filete:** los elementos se separan con una línea de `--line`, y el primero de un grupo importante con una de tinta de 1,5 px.
- **Bandas:** un bloque que cambia de tema ocupa todo el ancho con el tinte de la sección (`.frame` en Aula) o con `--deep`.

Puntos de corte que ya se usan, para no inventar más: alrededor de **1040** (tres columnas pasan a dos), **900–980** (dos columnas pasan a una, los paneles fijos dejan de serlo) y **620–680** (todo en una columna). La página de lugar (`#/lugar/<id>`) se piensa primero en móvil; las demás, primero en escritorio.

## Piezas comunes (clases de `tokens.css`)

| Clase | Qué es |
| --- | --- |
| `.cs-btn` + `--solid` / `--ink` / `--line` / `--small` | Botón. `--solid` toma el color de la sección |
| `.cs-chip` | Etiqueta redondeada pequeña |
| `.cs-card`, `.cs-lift` | Tarjeta; con `.cs-lift` se levanta al pasar |
| `.cs-record` | Ficha de catálogo: pares nombre–valor con filete |
| `.cs-pending` | Un valor que todavía no existe |
| `.cs-lead`, `.cs-prose` | Entradilla; texto corrido con ancho de lectura |
| `.cs-sr` | Solo para lectores de pantalla |
| `.cs-screen` | Solo en pantalla: no se imprime |

**Filtros y pestañas** son botones con `aria-pressed`, redondeados, que al activarse se llenan del color de la sección. Las dos partes de una situación (`PartTabs`) son enlaces con `aria-current`.

## Componentes

| Componente | Para qué |
| --- | --- |
| `SiteHeader`, `SiteFooter`, `SampleNotice` | Marco de la web. El aviso de «versión de trabajo» se quita cuando haya datos reales |
| `ModeSwitch` | Conmutador visitante / aula |
| `PageHero` | Banner de cada página |
| `SoundMap` | El mapa (Leaflet). Solo dibuja lo que recibe y avisa de qué punto se eligió |
| `AudioPlayer` | La grabación. Sin archivo, sigue en su sitio, apagado, y lo dice |
| `AnnotatedText` | La letra con sus topónimos y sus notas. Con `pick`, un topónimo no abre su página: avisa al padre |
| `PlaceTies` | Qué une una pieza a un lugar. Con `full`, también el porqué y la certeza |
| `PendingBox` | El hueco de algo que aún no existe (partitura, fotografía) |
| `QrCode` | El QR de una dirección, generado en el navegador |
| `CountUp` | Una cifra que cuenta desde cero al entrar en pantalla |
| `PartTabs` | Alumnado / profesorado, en el banner de una situación |
| `AppIcon` | Un icono de Material Design Icons por su trazo (`@mdi/js`): solo entra en la web el que se importa |

## Estados

- **Pendiente.** `null` en los datos. Se enseña con `.cs-pending` («Pendiente», en cursiva y gris), con `PendingBox` si ocupa un hueco, o con la marca punteada «Por definir» en la parte del profesorado. Junto a un «por definir» puede ir lo que dice el currículo sobre ese apartado, citado tal cual; nunca un texto escrito para tapar el hueco.
- **De ejemplo.** Chip oscuro «Pieza de ejemplo» / «Situación de ejemplo» y el aviso de cabecera.
- **Sin resultados.** Una frase que dice qué probar («Ninguna pieza coincide. Prueba con otra palabra.»).
- **Modo aula.** No cambia el diseño: añade información (notas de la letra, justificación y certeza de cada lugar, análisis musical).

## Movimiento

- `v-reveal` hace aparecer un elemento al entrar en pantalla. En una fila, se escalona con 50–70 ms por elemento y un tope (`Math.min(i, 5) * 70`), para que el último no llegue tarde.
- El banner entra con `cs-rise`; el relieve, con una ligera escala.
- Al pasar: las tarjetas se levantan, los botones suben 2 px y su flecha se desplaza.
- El punto elegido en el mapa emite un anillo (`cs-ping`): un sonido que sale de un lugar.
- Con `prefers-reduced-motion`, todo queda en su sitio final desde el principio. Ya está resuelto en `tokens.css` y en `v-reveal`; un componente nuevo con animación propia tiene que respetarlo también.

## El mapa

- Teselas de OpenStreetMap pasadas a gris cálido con un filtro: el color lo llevan las piezas, no las carreteras.
- Un pin enseña las marcas de las relaciones que hay en ese lugar y, si es parada de la ruta, su número. De lejos (zoom menor de 10,5) se reduce al número o a la primera marca.
- Al abrir una pieza, líneas discontinuas del color de la relación unen su lugar principal con los demás, y los pines ajenos se apagan.
- El elegido se oscurece, crece y lleva su nombre encima.

## Textos

- En español, frases cortas, sin jerga técnica en lo que lee el público.
- **A quién se habla:** al visitante, de forma impersonal o de tú implícito («Abrir el mapa»); al alumnado, en primera persona del plural («Escuchamos…», «Buscamos…»); al profesorado, con los términos de los decretos.
- **Términos de Castilla y León** que hay que respetar: «situación de aprendizaje» (no «secuencia didáctica»), «contenidos» (no «saberes básicos»), «área» en Primaria y «materia» en ESO, «Música y Danza» en Primaria y «Música» en ESO, «5.º y 6.º de Primaria».
- Las citas de una norma van literales, entre comillas latinas y con su referencia; si se recortan, con «[…]».
- Las direcciones, en español y legibles: van impresas en señales y fichas.

## Accesibilidad

Lo que ya se cumple y hay que mantener:

- Enlace «Saltar al contenido» y un `h1` por página.
- Foco visible en todo lo que se puede pulsar (`:focus-visible` global).
- Conmutadores con `aria-pressed` o `role="radio"`; pestañas de navegación con `aria-current`.
- Los iconos son decorativos (`aria-hidden`) y el texto va al lado; un botón solo con icono lleva `aria-label`.
- Regiones con título (`aria-labelledby`), y `aria-live` donde cambia un recuento.
- Las palabras animadas por separado llevan al lado la frase entera para lectores de pantalla (el `h1` de la portada).

## Papel

La parte del profesorado se imprime. `.cs-screen` oculta lo que solo tiene sentido en pantalla (cabecera, pie, botones, pestañas). `PageHero` pasa a tinta sobre blanco, porque los fondos no se imprimen y el título quedaría en claro sobre blanco. Las reglas están escritas, pero **no se ha visto todavía una página impresa**.

## Una página nueva, paso a paso

1. Ruta en `src/router/index.js`, con `meta.section` (su color) y `meta.title`, o sin `title` si la página lo pone ella.
2. `PageHero` con una semilla que no esté usada.
3. Cuerpo en `.cs-page`; estilos `scoped`, solo con tokens.
4. Los datos, por `src/data/index.js`. Si hace falta leerlos de otra manera, la función nueva va allí, con su prueba.
5. Lo que el proyecto aún no tiene, como pendiente.
6. Comprobarla en 1440×900 y en 375×812, sin errores de consola ni desplazamiento horizontal.

## Qué no hacer

- Añadir un color, una familia tipográfica o una biblioteca de componentes.
- Escribir un color de sección por su nombre donde vale `--section`.
- Poner texto claro sobre ocre.
- Rellenar un dato que falta para que la página «quede mejor».
- Copiar una pantalla de DigiFolk.
- Animar algo que la persona tenga que esperar para leer.
