## Preparar una lista de clips para posproducción

Elige una EDL CMX 3600 o un archivo FCPXML de Final Cut Pro. Si usas una EDL, selecciona la velocidad de fotogramas del proyecto desde el que se exportó. Revisa la vista previa y las entradas omitidas y selecciona **Descargar CSV** para compartir la lista de clips con el equipo de corrección de color, sonido o producción. El archivo se procesa en tu navegador.

## Interpretar los puntos de entrada y salida

Los puntos de entrada y salida en el origen indican qué parte del material se utiliza. Los de la línea de tiempo indican dónde aparece en el montaje. El punto de salida está justo después del último fotograma. La duración se mide en la línea de tiempo. El CSV conserva los códigos de tiempo y los nombres de bobina de la EDL. Para FCPXML, muestra los códigos de tiempo por fotograma cuando el tiempo coincide con un límite de fotograma a la velocidad indicada. También conserva los valores de tiempo exactos en segundos en columnas separadas.

## ¿Qué elementos del montaje se incluyen?

Las filas de eventos CMX 3600 conservan sus códigos de edición. Se admiten proyectos de Final Cut Pro con clips vinculados directamente a archivos multimedia, incluidos los clips conectados a clips compatibles o a espacios vacíos. Los clips compuestos, multicámara, sincronizados y con cambios de velocidad aparecen en las entradas omitidas cuando la herramienta no puede determinar sus archivos multimedia o tiempos. Si tienes un paquete FCPXML, abre el archivo XML que contiene. Usa la lista de clips junto con el proyecto original para revisar la entrega.

[Guía de Adobe para exportar una EDL](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Referencia de Apple sobre los atributos de tiempo de FCPXML](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
