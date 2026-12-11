# El proyecto, las decisiones y lo que falta

Lo que hay que saber para seguir con la web y no está en el código. Tres partes: qué pide el proyecto, qué normativa educativa se revisó para Aula, y qué se decidió sin confirmar.

## 1. Qué pide el proyecto

Fuente: el acta de la primera reunión del proyecto ALFA, de 6 de noviembre de 2026 («1ª REUNIÓN PROYECTO ALFA.docx»). **El acta no está en este repositorio**; la tiene el usuario. Si hace falta un detalle que no aparece aquí, se le pide.

- **Título:** «Cartografía sonora, escucha situada y transferencia educativa del patrimonio musical y textual de tradición oral en la provincia de Salamanca».
- **Duración:** enero a diciembre de 2027.
- **Grupos:** GTFC DIDEROT, que se ocupa de la música, y LEA, que se ocupa del texto.

### Lo que tiene que dejar

1. Una aplicación web con un mapa interactivo y dos modos de uso: visitante y aula.
2. Una ruta piloto de 8 puntos de escucha señalizados con QR.
3. Un cancionero digital abierto de 30 piezas.
4. Seis «secuencias didácticas» para el tercer ciclo de Primaria y la ESO, sobre todo en Música y en Lengua Castellana y Literatura. En la web se llaman situaciones de aprendizaje (ver la parte 2).
5. Un modelo reutilizable de localización múltiple: cada pieza, con su lugar de recogida, los lugares que menciona y el lugar de práctica.
6. Un protocolo y un manual para que otras entidades lo adopten.

### Calendario

| Cuándo | Qué |
| --- | --- |
| Hasta el mes 5 | Anotación musical y capa sonora |
| Mes 7 | La aplicación web, operativa |
| Meses 8 a 11 | Instalación de la ruta y pilotaje en centros educativos |
| Antes del mes 12 | Dos convenios de adopción firmados |

### La ficha de análisis

El acta trae dos bloques de la ficha, que son los que modela el código:

- **E · Cartografía:** topónimos del texto, forma exacta, topónimo normalizado, tipo, referente geográfico, coordenadas, grado de certeza, justificación y relación con la pieza.
- **F · Localización múltiple:** lugar de recogida, lugares mencionados, lugar de práctica, localización principal para el mapa, secundarias y justificación del anclaje.

Quién rellena cada campo está en `src/views/ProjectView.vue` y en `src/data/vocabulary.js`. **Los bloques A a D no aparecen en el acta**: no están modelados.

## 2. Normativa educativa revisada para Aula

El usuario pidió que Aula se ajustara a la normativa real, enfocada como situación de aprendizaje, y con dos partes: lo que se trabaja en clase (alumnado) y la situación completa (profesorado). Pidió la estructura, no el contenido.

### Qué se leyó

Todo en el texto oficial, entre el 10 y el 11 de diciembre de 2026:

| Norma | Dónde |
| --- | --- |
| Ley Orgánica 3/2020 (LOMLOE) | https://www.boe.es/buscar/act.php?id=BOE-A-2020-17264 |
| Real Decreto 157/2022, Primaria | https://www.boe.es/buscar/act.php?id=BOE-A-2022-3296 |
| Real Decreto 217/2022, ESO | https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975 |
| Decreto 38/2022, Primaria en Castilla y León (BOCYL n.º 190, 30-09-2022) | https://www.educa.jcyl.es/es/informacion/sistema-educativo/educacion-primaria/educacion-primaria-ordenacion-curriculo |
| Decreto 39/2022, ESO en Castilla y León (BOCYL n.º 190, 30-09-2022) | https://www.educa.jcyl.es/es/informacion/sistema-educativo/educacion-secundaria-obligatoria/educacion-secundaria-obligatoria-ordenacion-curriculo |

De los dos decretos de Castilla y León se leyeron el articulado, el anexo II.C y los currículos de Música (ESO), Música y Danza (Primaria) y Lengua Castellana y Literatura (las dos etapas). Las dos páginas de la Junta enlazan los anexos como PDF sueltos. Son documentos grandes que las herramientas de lectura web no devuelven bien: lo que funcionó fue descargarlos y pasarlos a texto con `pdftotext -layout` (la salida viene en ISO-8859-1).

### Qué salió

- **El nombre.** Lo que el acta llama «secuencia didáctica» es, con la LOMLOE, una situación de aprendizaje. El anexo II.C de los dos decretos usa «secuencia didáctica o de aprendizaje» para su desarrollo en tres fases. La web dice «situación de aprendizaje» y lo explica en Aula y en El proyecto.
- **Definición y condiciones** (art. 14 de los dos decretos): la situación ha de ser globalizada, estimulante, significativa e inclusiva.
- **Tres fases** (anexo II.C): motivación (¿qué sabemos?), desarrollo (¿qué queremos saber?) y cierre o síntesis (¿qué hemos aprendido?), con el producto final y su difusión.
- **Siete apartados** que debe tener una situación (anexo II.C): título y contextualización; fundamentación curricular; metodología; planificación de actividades y tareas; atención a las diferencias individuales; proceso de evaluación; valoración de la situación.
- **Términos de Castilla y León:** «contenidos», no «saberes básicos»; «área» en Primaria y «materia» en ESO; el área de Primaria es «Música y Danza».
- **Cursos:** el tercer ciclo de Primaria es 5.º y 6.º. En ESO, Música es obligatoria en 2.º, optativa frente a Plástica en 3.º y materia de opción en 4.º; Lengua está en los cuatro cursos.
- **Objetivo de etapa propio** (art. 6.a de los dos decretos): conocer y valorar la cultura y las tradiciones de Castilla y León. Es el apoyo más directo para todo el proyecto.
- **Dónde nombra el currículo la música tradicional o la tradición oral:**
  - Música (ESO): en la descripción de la competencia específica 1, en los contenidos del bloque C de 2.º y 3.º, en los del bloque B de 3.º y en el criterio 1.1 de 2.º.
  - Música y Danza (5.º y 6.º): en los contenidos de los bloques A (instrumentos populares) y B (repertorio tradicional).
  - Lengua (5.º y 6.º): en los contenidos de educación literaria y en el criterio 8.2, que hablan de textos de tradición oral.
  - **Lengua (ESO): no la nombra.** Se buscó en todo el currículo de la materia. Las canciones entran por la educación literaria (competencia 8, la lírica en 2.º) y por las hablas de Castilla y León. Conviene que el equipo lo sepa al repartir las situaciones entre etapas y materias.

Las citas literales, con su referencia, están en `src/data/curriculum.js`. **Si se añade o se cambia una, se comprueba antes en el texto oficial**: esa es la regla de ese archivo.

### Cómo quedó en la web

- `#/aula` — buscador de canciones para la clase, las seis situaciones y el marco normativo.
- `#/aula/<id>` — parte del alumnado: reto, canciones, tareas por fases, producto final.
- `#/aula/<id>/profesorado` — parte del profesorado: los siete apartados. Tres de los 22 campos se leen de la parte del alumnado (reto, descripción, producto); los demás están a `null` y salen como «Por definir», con lo que el currículo ofrece para escribirlos.
- `#/pieza/<código>/clase` — una pieza en la pantalla del aula.

## 3. Decisiones tomadas sin confirmar

Se tomaron para poder avanzar. Ninguna la ha confirmado todavía el usuario ni el equipo; si alguna cambia, mejor pronto.

| Decisión | Por qué | Qué depende de ella |
| --- | --- | --- |
| El nombre «Cartografía sonora» y el distintivo | El proyecto no tiene nombre corto ni logotipo | Cabecera, pie, títulos de pestaña, nombre del repositorio |
| Proyecto independiente, no dentro de DigiFolk | Otra identidad y otro modelo de datos | — |
| Sin biblioteca de componentes | Peso de la página del QR; identidad propia | Todo el CSS es a mano, con tokens |
| Direcciones tras `#` (hash) | Funciona en cualquier alojamiento sin configurar el servidor | **Los QR.** El dominio no está decidido, y los QR definitivos dependen de él |
| Leaflet con teselas de OpenStreetMap | Sirve para desarrollar | Para uso público hay que elegir un proveedor acorde con su política de uso |
| Tres grados de certeza (segura, probable, dudosa) | La ficha pide el grado pero no fija los niveles | `CERTAINTY` en `vocabulary.js` |
| Interfaz y direcciones en español | El público es local | — |
| Tres situaciones para Primaria y tres para ESO | El acta no dice el reparto | `situations.js` |
| La ruta de ejemplo, en la Sierra de Francia | Hacía falta una ruta de puntos cercanos para ver cómo se lee | `route.js`. Los ocho puntos reales están por decidir |
| Logotipos institucionales: ninguno | No se sabe cuáles corresponden ni con qué permiso | Pie de página |

## 4. Qué falta

Del proyecto (lo decide el equipo):

- Las 30 piezas y sus lugares; los ocho puntos de la ruta.
- El modelo completo de ficha (bloques A a D).
- Las seis situaciones de aprendizaje redactadas: curso, fundamentación curricular, metodología, evaluación.
- Derechos y consentimientos de las grabaciones.
- Los dos convenios.
- Nombre, logotipo y dominio.

De la web:

- Cargar los datos reales en `src/data/` y retirar el aviso de «versión de trabajo».
- Audio: el reproductor está hecho, pero no se ha probado con una grabación real.
- Partitura: hoy es un hueco. El visor de DigiFolk (Verovio) se puede traer cuando haya archivos MEI.
- Fotografías de los lugares.
- Servidor y edición de fichas, si se decide que hacen falta. Hoy todo son archivos.
- Proveedor de mapas para uso público.
- Ver una página impresa y ajustar lo que haga falta.
- Publicarla en algún sitio para enseñarla al equipo. `npm run build` deja en `dist/` una web estática con rutas relativas, que funciona desde cualquier carpeta de un servidor.
