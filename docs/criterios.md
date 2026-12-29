# Decisiones y verificación

## Identidad y alcance

Se revisaron LEEME, las tres páginas de la guía, las variantes de marca, los recursos web y la licencia. El paquete separa maestros en capas y EPS, vectores sRGB, PNG de tres tamaños, PDF de impresión, avatares, recursos web y Montserrat. Los archivos de impresión y redes permanecen fuera del sitio. No había repositorio Git ni instrucciones AGENTS.md.

La guía fija una reserva de 50 unidades sobre 250 de altura del monograma. Los SVG mantienen el espacio incluido. El ancho de lienzo móvil de 110 px deja unos 97 px visibles. La firma blanca de 274 px deja unos 241 px visibles. Se conservan curvas y proporciones. La portada sigue la referencia social de MSJ con 14 piezas planas que se ensamblan progresivamente y monograma blanco sobre azul. El logo enlaza al inicio. El azul medianoche, grafito, fondos y colores de lectura proceden de msj.css. Las dos fuentes se comprimen en WOFF2 y conservan su licencia.

Una portada con enlaces internos y una página de proyectos evita repartir contenido breve en páginas redundantes. Los ejemplos describen situaciones posibles. La gestión de información se integra en sistemas y la consultoría en el proceso. Se interpretó la automatización de reportes como una aplicación del desarrollo personalizado descrita en el pedido. Validar esa oferta antes de publicar. El primer caso autorizado es Gestión de Obras. El usuario proporcionó posteriormente un enlace de Facebook.

## Investigación aplicada

- [Nielsen Norman Group, portada](https://www.nngroup.com/articles/homepage-design-principles/) y [jerarquía visual](https://www.nngroup.com/articles/principles-visual-design/) orientaron la secuencia de identidad, oferta y acción. El peso tipográfico distingue la solicitud de la exploración.
- [USWDS](https://designsystem.digital.gov/components/typography/) y [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) guiaron las medidas de lectura, escala fluida y cambios de composición. En tableta los servicios pasan a filas antes de apretar las columnas.
- [W3C, WCAG 2.2](https://www.w3.org/TR/WCAG22/) orientó foco, contraste, teclado y controles. La investigación de [Baymard](https://baymard.com/blog/avoid-multi-column-forms) sobre formularios de compra se aplicó con alcance limitado al orden de lectura en una sola columna.
- [Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) y [web.dev](https://web.dev/articles/vitals) orientaron HTML legible desde la respuesta inicial, título descriptivo, recursos locales, dimensiones reservadas y prioridad de la imagen principal.

## Comparación comercial

| Referencia | Decisión para MSJ |
| --- | --- |
| [Thoughtworks](https://www.thoughtworks.com/clients) combina clientes y relatos de transformación | Explicar problema y solución. Reservar la evidencia de terceros hasta contar con permiso. |
| [Atomic Object](https://www.atomicobject.com/) presenta distintas necesidades de software y explica el trabajo conjunto | Dar prioridad a sistemas y abrir el proceso con una tarea que el cliente reconozca. |
| [Zapier](https://zapier.com/) muestra flujos y aplicaciones concretas | Ilustrar un cierre de reportes. Evitar que una lista de herramientas obligue al visitante a elegir tecnología. |
| [Instrument](https://www.instrument.com/work) sintetiza cada proyecto con una descripción corta y una referencia visual | Usar síntesis en la futura sección de casos y reservar las capturas para proyectos autorizados. |
| [Publicis Sapient](https://www.publicissapient.com/) define el público empresarial desde la portada y ofrece recorridos especializados | Mantener el foco comercial con menos opciones y lenguaje cotidiano para pymes. |

## Pruebas locales

Se ejecutó npm test con Node 24.14.1 y Chrome en Windows, vía HTTP local. Pasaron 320, 360, 390, 768, 1024, 1280 y 1440 px con altura de 900 px. Se generaron capturas de página completa. Se inspeccionaron visualmente escritorio, tableta y móvil. Se ajustaron la ubicación de los triángulos, la alineación de los beneficios y el orden del foco del menú.

Las pruebas revisan ancho de documento, imágenes, anclas, errores HTTP y de consola, Tab y Escape en el menú móvil, apertura de servicios, selección contextual, validación del campo obligatorio, portapapeles simulado con y sin permiso, enlace al perfil, control de la ilustración con teclado y botones, preferencia de movimiento, visibilidad de los cinco pasos de metodología y desplazamiento al contacto. Se probó con movimiento reducido y normal. axe-core no detectó infracciones en el estado inicial de las siete vistas. Esto no certifica WCAG.

La configuración actual de GitHub Pages y los resultados de laboratorio están en [QA](qa.md).


## Revisión de portada interactiva

La captura de Facebook orientó el color y la geometría. El perfil bloqueó la consulta web. Se enlazó la dirección proporcionada sin cargar SDK, píxeles ni componentes externos. No se verificó si admite mensajes. La figura se genera como SVG durante la compilación y funciona desde el archivo local.

- [Work & Co](https://www.work.co/) abre con el problema que resuelve. [Thoughtworks](https://www.thoughtworks.com/) relaciona la tecnología con el funcionamiento del negocio. Aquí el titular explica la adaptación al cliente y el párrafo identifica la oferta.
- [Instrument](https://www.instrument.com/) da protagonismo a su trabajo y [Ramotion](https://www.ramotion.com/) relaciona marca y producto. La interacción demuestra la idea de organización sin atribuir proyectos a clientes.
- [Nielsen Norman Group](https://www.nngroup.com/articles/animation-purpose-ux/), [web.dev](https://web.dev/articles/animations-guide) y [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) orientan la transición breve por transformaciones. Se retiraron el deslizador y sus etiquetas. Se conserva un botón de pausa.


## Movimiento automático

La figura se monta por grupos durante 7,2 segundos, permanece armada 4,8 segundos, se separa en 3,8 segundos y reposa 1,5 segundos antes del siguiente ciclo. El titular y los enlaces se pueden usar desde el primer instante. El control manual detiene el ciclo y el botón de reproducción permite retomarlo. Si el sistema solicita movimiento reducido, la figura aparece completa y estática.

Se aplicaron las pautas de [Carbon](https://carbondesignsystem.com/elements/motion/overview/) para coordinar acciones y las de [W3C sobre pausa](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) para el movimiento continuo. Se suspende la reproducción al salir de pantalla o cambiar de pestaña con IntersectionObserver y [Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API). El navegador ejecuta las transformaciones mediante Web Animations.

Se probó la pausa, reanudación, movimiento reducido, cambio entre las seis capturas, ampliación y cierre con Escape en siete anchos de Chrome. Se revisaron las posiciones de montaje a los 0,1, 1,8 y 7,5 segundos.

## Gestión de Obras

Se ejecutó demostracion.py con historial ficticio, datos aislados y una cuenta de prueba temporal. Se capturaron el resumen, la evolución y la bitácora sin incluir la cabecera de sesión. No se usaron cuentas ni bases de operación. Las cifras de las pantallas son ilustrativas. Los límites de 512 MB de RAM, 0,2 núcleos y 5 GB proceden del responsable del proyecto. No se realizó una prueba de carga.

La guía local GUIA_OBRAS_WEB.md documenta la paginación, la carga bajo demanda, el proceso con dos hilos y la precompresión de recursos. frontend/static/forms.js genera el JPEG de consulta con calidad 0,78 y la miniatura con 0,70 en el navegador. Esa reducción de fotos es distinta de la [compresión HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression).

La [guía de portafolios de Nielsen Norman Group](https://www.nngroup.com/articles/ux-design-portfolios/) orientó la presentación del problema y las decisiones. Se usaron [alternativas textuales informativas de W3C](https://www.w3.org/WAI/tutorials/images/informative/) y [WebP](https://web.dev/articles/serve-images-webp) sin pérdida para preservar la lectura de las capturas.


## Portafolio y NEXO

La portada enlaza a proyectos.html mediante identificadores estables por caso. Las galerías solo aparecen en la página de detalle. Las capturas usan registros ilustrativos y no documentan operaciones de un cliente. Se sustituyeron identificadores de ejemplo y el pie de una foto de Obras en la sesión local.

En NEXO se renderizaron los componentes originales Contratos, Kardex y BitacoraAuditoria en un entorno local aislado sin la cabecera institucional, con datos de muestra y sin logos. No se modificó el paquete fuente. Se consultaron las vistas SQL de precio promedio ponderado, la ruta de ajuste y el flujo de autorización. ModalEFirma simula la validación mediante un temporizador. No anunciar validación de certificados ni firma operativa sin la integración correspondiente.

Se probaron ambas páginas en siete anchos con Chrome, incluida navegación directa desde la ficha de NEXO, ampliación, zoom y cierre de las seis imágenes, regreso al inicio y revisión automatizada con axe-core.


Las galerías avanzan cada 7,5 segundos con un fundido de 1400 ms. Elegir una captura reinicia el intervalo. La pausa explícita y el movimiento reducido se respetan. Los triángulos de los márgenes se animan brevemente al entrar en cada sección.


## Metodología

Los cinco pasos se leen juntos. Se usa una lista ordenada horizontal en escritorio y vertical en pantallas de hasta 1000 px. La geometría se ensambla progresivamente y conserva el orden visual con movimiento reducido. La [guía de procesos de USWDS](https://designsystem.digital.gov/components/process-list/) recomienda distinguir cada fase y [Nielsen Norman Group](https://www.nngroup.com/articles/accordions-complex-content/) advierte del esfuerzo de abrir repetidamente paneles para entender una secuencia.

La portada identifica los dos servicios principales en el H1. El pie permite regresar a las secciones desde ambas páginas. Los HTML raíz se generan desde la misma plantilla que dist. Se comprobó la navegación local y la del ZIP extraído sin conexión.

## Servicios adicionales y referencias

- [Tableros de indicadores](https://www.microsoft.com/es-mx/power-platform/products/power-bi) para comparar avances de obra o movimientos de almacén por periodo. Priorizar por afinidad con los dos casos.
- [Reservas en línea](https://workspace.google.com/intl/es/resources/appointment-scheduling/) para convertir visitas de una página comercial en citas según disponibilidad.
- [Seguimiento comercial](https://www.hubspot.es/products/sales) para asignar consultas y programar el siguiente contacto.

La oferta incluye estos tres servicios. Al cotizar, confirmar el alcance, los costos de licencias y el soporte disponible. La declaración de uso de los dos sistemas procede del responsable del sitio. Mantener separada la condición de prototipo de la firma electrónica.

Los títulos identifican el servicio y permiten recorrer la lista por encabezados, siguiendo la [guía de GOV.UK](https://design-system.service.gov.uk/styles/headings/). Los ejemplos son ilustrativos. La animación de los triángulos se activa una vez por tarjeta y se omite cuando se solicita movimiento reducido según la [guía de W3C sobre animaciones por interacción](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).
