# Revisión de entrega

Dos páginas HTML estáticas. Se comprobaron respuestas HTTP 200 de portada, proyectos, dist/media/social.png y dist/media/MSJ-Monograma-Color.svg en el sitio existente. En los archivos compilados se validaron canónicas, Open Graph, JSON-LD de organización y servicios y las dos URLs del sitemap. No se hizo despliegue.

## Laboratorio

Una ejecución por combinación con Chrome 159.0.8154.113 sin interfaz, servidor local, altura 900 px, sin limitar CPU ni red. Se usó web-vitals 6.2.3 mediante Chrome DevTools Protocol. El ancho de 390 px representa una ventana estrecha, no un teléfono físico. La portada incluye selección de servicio, escritura y apertura del aviso. En Proyectos se cambia y amplía la captura y se cierra con Escape.

| Página | Ancho | LCP | INP | CLS |
| --- | ---: | ---: | ---: | ---: |
| Inicio | 390 | 688 ms | 64 ms | 0,01937 |
| Inicio | 1440 | 156 ms | 48 ms | 0,00177 |
| Proyectos | 390 | 112 ms | 48 ms | 0,00008 |
| Proyectos | 1440 | 116 ms | 48 ms | 0,00295 |

Valores de laboratorio dependientes del equipo y de las interacciones elegidas. No se habilitó analítica ni se obtuvieron datos de campo. Si se autoriza medición real, contrastar cada indicador por dispositivo y página con su percentil 75.

## Accesibilidad y flujo

Pruebas de Chrome en 320, 360, 390, 768, 1024, 1280 y 1440 px. Sin desbordamiento horizontal ni infracciones automáticas de axe-core en las vistas iniciales. Se revisaron orden de encabezados, salto de contenido, foco visible con Tab y Shift+Tab, menú, Escape, galerías, reducción de movimiento, las tres selecciones de servicio y el aviso. Los controles nativos details y summary comunican su estado. El menú usa aria-expanded y las galerías aria-pressed.

Contraste calculado por luminancia relativa. El texto secundario sobre fondo claro alcanza 5,84 a 1 y sobre blanco 6,33 a 1. El texto claro sobre azul medianoche alcanza 13,06 a 1 y el blanco sobre fondo oscuro 18,51 a 1. El foco azul sobre fondo claro alcanza 4,35 a 1. Pendientes pruebas con lectores de pantalla y dispositivos reales. Esta revisión no certifica conformidad integral.

## Configuración externa

El canal disponible es la página de Facebook indicada por MSJ. No se comprobó la recepción de mensajes. No hay backend ni correo autorizado. La nota de privacidad describe solo el tratamiento local del formulario. Las fichas identifican el alcance comprobado, sin afirmar despliegues productivos.

[Google indica que robots.txt debe residir en la raíz del host](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt). El archivo generado dentro del proyecto no controla siddhartha501.github.io. La ruta prevista del mapa es https://siddhartha501.github.io/msj-systems/sitemap.xml tras publicar. Puede enviarse en Search Console con acceso autorizado. No se cambió la configuración de la cuenta ni se enviaron solicitudes de indexación.
