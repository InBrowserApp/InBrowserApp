## Cómo crear un diagrama de Gantt desde una hoja de cálculo

Organiza la hoja en tres columnas con el nombre de la tarea, la fecha de inicio y la fecha de fin. Si registras el avance, añade una cuarta columna con un número entero de 0 a 100. Usa el formato `YYYY-MM-DD` en ambas fechas. Copia las filas sin encabezado y pégalas en **Tareas**. También puedes escribir los datos separados por comas. Si el nombre de una tarea contiene una coma, ponlo entre comillas dobles.

Por ejemplo, `Diseño,2026-05-06,2026-05-12,80` genera una barra de siete días con un avance del 80 %. En el ejemplo, el desarrollo empieza el 9 de mayo, así que coincide con el diseño durante cuatro días. El lanzamiento del 21 de mayo dura un día porque ambas fechas son iguales.

## Cómo leer el cronograma

Cada fila representa una tarea. El tiempo avanza de izquierda a derecha. La barra incluye los días de inicio y fin. El tramo más oscuro indica el trabajo completado. Deja el avance en blanco si lo desconoces. Escribe 0 si la tarea aún no ha empezado.

Las tareas conservan el orden de entrada. El cronograma incluye fines de semana y festivos. Para contar solo los días de trabajo, usa la [calculadora de días hábiles](/tools/business-days-calculator/). Cambiar una fecha solo afecta a esa fila. Para planificar tareas con dependencias, prueba un diagrama de Gantt en la [vista previa de Mermaid](/tools/mermaid-previewer/).

## Cómo compartir el plan del proyecto

Usa el PNG en una presentación o pega la imagen copiada en un informe. El SVG mantiene la nitidez al cambiar de tamaño para imprimir. Ambos formatos incluyen el título, los nombres de las tareas y las fechas. Revisa si hay datos confidenciales antes de compartir la imagen. El diagrama se genera en tu navegador.

Para proyectos grandes, divide el plan en fases de hasta 50 tareas y 366 días naturales cada una. Puedes preparar las filas en el [editor de CSV](/tools/csv-editor/).
