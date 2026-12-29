# MSJ Systems

Sitio corporativo estático en español. Abre [index.html](index.html) en la raíz con doble clic. Conserva dist junto a los dos HTML de la raíz. La compilación genera esas entradas y [dist/index.html](dist/index.html) desde src/index.html, que es una plantilla. Para compartir sin instalar nada, ejecuta `python empaquetar.py` después de compilar y envía MSJ-Systems.zip. Para desarrollo se recomienda servirlo por HTTP local.

## Ejecución en Windows

Desde esta carpeta, con Node.js 24 y npm, Python 3 para el servidor de vista previa y Chrome instalado para las pruebas, ejecutar en PowerShell

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Abrir http://127.0.0.1:4173/ y detener con Ctrl+C. Tras modificar fuentes, repetir la compilación y actualizar el navegador. En otra terminal, `npm.cmd test` recompila, inicia un servidor temporal, ejecuta las pruebas y guarda capturas en qa/. En otros sistemas usar npm y comprobar que Python 3 esté disponible como python.

## Cambios rápidos

Con las dependencias instaladas ejecuta `npm.cmd run editar` en otra terminal. Abre [contenido.json](src/contenido.json), cambia los valores entre comillas y guarda en UTF-8. El proceso recompila automáticamente. Actualiza el navegador cuando aparezca «Sitio generado». Si hay un error, revisa comas y comillas antes de compartir la versión. Ctrl+C detiene el proceso.

| Cambio | Campo |
| --- | --- |
| Titular y segunda parte en azul | textos.titular y textos.destacado |
| Mensaje principal, botones | textos.presentacion, textos.principal y textos.secundaria |
| Facebook y datos SEO | empresa.facebook, empresa.titulo, empresa.descripcion |
| Servicios | Duplica o reordena objetos en soluciones. Usa sistema, web o procesos como icono. El selector del formulario se actualiza solo. |
| Proceso | Edita nombre y detalle en pasos. La numeración se calcula sola. |
| Animación automática | En animacion cambia automatica (true o false), armadoMs, reposoMs, desarmadoMs y pausaCaosMs. Cada tiempo admite de 300 a 60000 milisegundos. |
| Galerías de proyectos | animacion.galeriaMs establece el intervalo entre capturas en milisegundos. Admite de 3000 a 60000. |
| Pieza interactiva | src/estructura.mjs contiene geometría y colores. src/site.js conecta el control. |

El JSON se incorpora al HTML al compilar. Funciona sin peticiones de datos y sin servidor en la versión local. No edites dist directamente.

## Mantenimiento

- [src/contenido.json](src/contenido.json) concentra empresa, soluciones, pasos y proyectos. Editar solo con información aprobada.
- [src/index.html](src/index.html), [src/site.css](src/site.css) y [src/site.js](src/site.js) contienen plantilla, estilos e interacciones. Mantener los marcadores entre llaves. Usar texto de confianza en la configuración.
- [build.mjs](build.mjs) genera dist con Node, Sharp y wawoff2. El navegador no necesita paquetes ni servicios de terceros.
- MSJ-Systems contiene los originales. Conservar su estructura y la licencia OFL. La portada usa geometría SVG en la plantilla. assets/estructura.png queda archivada fuera del sitio. Los derivados se regeneran en dist/media.
- [test.mjs](test.mjs) usa Playwright Core y axe-core. Las versiones están en package-lock.json.
- [Decisiones, fuentes y pruebas](docs/criterios.md).

## Antes de publicar

1. Confirmar el alcance de automatización de reportes y los cinco pasos propuestos. Si cambia la oferta, ajustar soluciones y pasos.
2. Completar empresa.correo con el buzón comercial autorizado. Mientras esté vacío, se ofrece copiar la solicitud para pegarla en Facebook. Si el navegador impide usar el portapapeles, se muestra texto seleccionable. Confirmar que el perfil permite mensajes antes de publicar. Al configurarlo, aparece la dirección y se prepara un enlace mailto. El visitante necesita una aplicación de correo configurada y debe confirmar el envío. Verificar la recepción desde una cuenta de prueba autorizada. No hay servidor de envío.
3. La URL de Pages confirmada es https://siddhartha501.github.io/msj-systems/. Si cambia el alojamiento, actualizar empresa.url y verificar las rutas públicas de dist/media en build.mjs.
4. Para añadir un caso, duplica el objeto de Gestión de Obras en proyectos. Usa un id único en minúsculas con guiones, una categoría en area y una frase breve en resumen. El generador crea automáticamente la ficha en portada y el caso en [Proyectos](dist/proyectos.html). Cambia nombre, problema, solucion, stack, entrega, restriccion, limites y decisiones. Guarda imágenes revisadas en assets dentro de una carpeta del proyecto y actualiza capturas con archivo relativo a assets, titulo y alt. Usa nombres simples sin espacios. Los archivos de captura permanecen fuera de la portada. El compilador genera WebP sin pérdida. Para retirar un caso del alojamiento, elimina también del servidor sus imágenes obsoletas. Incluir únicamente textos autorizados y sin información confidencial. Un arreglo vacío omite la sección completa.
5. Ejecutar `npm.cmd test` y revisar la salida. La prueba del portapapeles solo se ejecuta sin correo. Revisar manualmente el correo y enlaces del dominio cuando existan.

## Despliegue autorizado

Para el sitio actual en GitHub Pages, conservar index.html, proyectos.html, sitemap.xml y robots.txt en la raíz junto con dist. Verificar que los recursos nuevos de dist se incluyan en la entrega, ya que .gitignore ignora los archivos nuevos de esa carpeta. Para recompilar se requiere el paquete local MSJ-Systems con los originales de marca, excluido de Git. El ZIP se abre directamente y conserva las canónicas de Pages.

El sitemap incluye portada y proyectos. En un sitio de proyecto alojado dentro de /msj-systems/, el robots.txt de esa carpeta no controla el dominio. Ver [notas de QA](docs/qa.md). No se modificó el sitio de la cuenta. No realizar publicaciones ni agregar enlaces de clientes sin autorización de alcance, marca y material visual.

Ejecutar `node medir.mjs` después de compilar para repetir las mediciones locales en Chrome. El informe se guarda en qa/metricas.json. La herramienta de medición no forma parte del sitio público.

## Servicios y simulaciones

Cada tarjeta incluye un nombre, un ejemplo cotidiano (`problema`), una solución breve (`resumen`) y una acción (`cta`). Edita las tarjetas en `soluciones` de `src/contenido.json` y los iconos en `src/iconos.json`. Mantén alineados los entregables de documentación con la propuesta comercial de cada proyecto.

La propiedad opcional `demo` activa el ejemplo de avance (`obra`) o de inventario (`almacen`). Para retirar un ejemplo, elimina esa propiedad y revisa el texto de entrega. La lógica vive en `src/demos.js`. Usa solo datos ficticios y se reinicia al recargar.

Ejecuta `npm run build`, `npm test` y después `python empaquetar.py` para actualizar el sitio local y los dos ZIP con index.html en la raíz.

## Recorrido de la página

El inicio presenta la oferta, agrupa las soluciones por necesidad, muestra los proyectos, explica el proceso y los entregables y cierra con el contacto. La navegación y el pie siguen ese orden. En `src/contenido.json`, usa el mismo valor de `grupo` para reunir servicios. Los grupos se muestran en el orden de su primera aparición. Mantén juntas sus tarjetas para que el formulario siga el mismo orden. Los ejemplos de la metodología ilustran un pedido de inventario y se pueden editar en `pasos`.

## Perfiles y galería vertical

En `src/contenido.json`, cada perfil de `publicos` combina tres fragmentos de texto con dos enlaces. En `primero` y `segundo`, usa `texto` para las palabras visibles y `destino` para el identificador del servicio. Para una galería de celular usa `vertical: true` en la ficha. Las capturas de la invitación en `assets/invitacion` muestran datos de ejemplo. Conserva fuera del sitio los enlaces de acceso individual, nombres reales, pases QR y datos bancarios.

Las fotos ilustrativas se guardan como WebP en `assets/fotos`. El campo `foto` de cada perfil contiene el nombre del archivo sin extensión. La portada usa `portada.webp` y Metodología usa `proceso.webp`. Los degradados y el encuadre se ajustan en `src/site.css`. Las imágenes generadas son ilustrativas y se mantienen separadas de los casos reales.

## Indicadores de trabajo y automatización

En `src/contenido.json`, el bloque opcional `impacto` muestra una comparación y un ejemplo editable. Los campos `base`, `manual` y `actual` indican la cantidad de operaciones y los segundos de atención por operación antes y después. Son supuestos ilustrativos. El cálculo en `src/demos.js` multiplica el volumen por la diferencia en segundos. Si el resultado es negativo, se indica trabajo adicional.

Para medir un ahorro real, registrar volumen y periodo comparables, cronometrar el trabajo activo de preparación, captura, supervisión y revisión de excepciones antes y después, y sumar los tiempos de todas las personas. Separar la espera sin intervención. En Multas se midió el tiempo del proceso en dos lotes locales completados sin errores, 11 consultas en 43,7188 s y 22 en 123,64384 s. El promedio ponderado se obtiene al dividir 167,36264 s entre 33. El máximo manual de un minuto procede del responsable del proyecto. En NEXO se documentó el cambio de procedimiento. No se dispone de tiempos humanos medios ni volúmenes mensuales verificados para ninguno de los dos proyectos.

Las capturas de Multas se prepararon con una vista local del panel sin scripts operativos, marcas institucionales ni datos originales. Los identificadores y el avance visible son ejemplos.

El orden de `proyectos` en `src/contenido.json` determina el orden de las fichas en las dos páginas. Para cambiarlo, mueve los objetos completos y conserva su `serieCapturas`, que mantiene estables las rutas de las imágenes. Para nuevos proyectos omite ese campo y se usará el identificador.
