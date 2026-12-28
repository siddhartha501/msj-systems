# MSJ Systems

Sitio corporativo estático en español. Abre [index.html](index.html) en la raíz con doble clic. Conserva dist junto a los dos HTML de la raíz. La compilación genera esas entradas y [dist/index.html](dist/index.html) desde src/index.html, que es una plantilla. Para compartir sin instalar nada, ejecuta `python qa/compartir.py` después de compilar y envía MSJ-Systems.zip. Para desarrollo se recomienda servirlo por HTTP local.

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
3. Completar empresa.url con la raíz HTTPS del dominio oficial, con barra final. El generador incluirá la URL canónica, Open Graph absoluto, el logotipo estructurado y sitemap.xml con su referencia en robots.txt.
4. Para añadir un caso, duplica el objeto de Gestión de Obras en proyectos. Usa un id único en minúsculas con guiones, una categoría en area y una frase breve en resumen. El generador crea automáticamente la ficha en portada y el caso en [Proyectos](dist/proyectos.html). Cambia nombre, problema, solucion, limites y decisiones. Guarda imágenes revisadas en assets dentro de una carpeta del proyecto y actualiza capturas con archivo relativo a assets, titulo y alt. Usa nombres simples sin espacios. Los archivos de captura permanecen fuera de la portada. El compilador genera WebP sin pérdida. Para retirar un caso del alojamiento, elimina también del servidor sus imágenes obsoletas. Incluir únicamente textos autorizados y sin información confidencial. Un arreglo vacío omite la sección completa.
5. Ejecutar `npm.cmd test` y revisar la salida. La prueba del portapapeles solo se ejecuta sin correo. Revisar manualmente el correo y enlaces del dominio cuando existan.

## Despliegue autorizado

Copiar únicamente el contenido recién generado de dist a la raíz de un alojamiento estático con HTTPS. Conservar media y el archivo OFL. Configurar index.html como portada y compresión Brotli o gzip para HTML, CSS y JS. Revalidar los archivos al actualizar porque sus nombres son estables. Comprobar en producción portada, favicon, robots.txt, sitemap.xml, contacto, vista móvil y metadatos compartidos. No subir originales, fuentes del proyecto, pruebas ni node_modules. El ZIP entregado es una instantánea previa a configurar correo y dominio. Regenerarlo después de compilar con `Compress-Archive -Path dist/* -DestinationPath msj-web.zip -Force`.
