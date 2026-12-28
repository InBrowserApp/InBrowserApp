## Cómo exportar datos de Salud de Apple a CSV

1. En el iPhone, abre Salud, pulsa tu foto de perfil o iniciales y elige **Exportar todos los datos de salud**. Guarda el archivo ZIP.
2. Descomprime el archivo y abre `export.xml` desde la carpeta extraída de Salud de Apple. Deja aparte `export_cda.xml` y los archivos de rutas.
3. Revisa los registros. Elige todos los tipos o uno como `StepCount` o `HeartRate` y descarga el CSV. Para un historial grande, mantén la pestaña abierta mientras el navegador lee el archivo.

## ¿Qué contiene cada fila?

Cada `Record` de nivel superior se convierte en una fila con su tipo HealthKit completo, valor, unidad, fechas de inicio y fin, fecha de creación, nombre y versión de la fuente cuando están disponibles. Las marcas de tiempo originales conservan sus desplazamientos de zona horaria. Por ejemplo, un registro `HKQuantityTypeIdentifierStepCount` con valor `240` y unidad `count` representa 240 pasos en el intervalo registrado. Los valores de categoría, como fases del sueño, pueden ser texto sin unidad.

El CSV agrupa las filas por tipo y conserva su orden original dentro de cada tipo. Omite metadatos anidados, resúmenes de entrenamientos, anillos de actividad, rutas y documentos clínicos. No incluye el perfil personal. Mantén privado el archivo descargado.

## ¿Por qué pueden diferir los pasos de la app Salud?

Un iPhone y un Apple Watch pueden registrar el mismo paseo. Este conversor conserva ambas muestras sin resolver solapamientos ni priorizar fuentes. Filtra por fuente y comprueba los intervalos antes de sumar valores.

El CSV UTF-8 usa comas y protege las celdas que parecen fórmulas con un apóstrofo inicial. Importa las columnas de fecha como texto para conservar los desplazamientos originales. Usa el [editor CSV](/es/tools/csv-editor/) para extractos pequeños o [convierte CSV a Excel](/es/tools/csv-to-xlsx-converter/) para crear un libro.
