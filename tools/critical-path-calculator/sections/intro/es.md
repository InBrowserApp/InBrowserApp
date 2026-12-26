## ¿Cómo encuentro la ruta crítica de un proyecto?

Introduce una tarea por línea en el orden **nombre, duración, predecesoras**. Separa los campos con punto y coma o tabulaciones. Por ejemplo, `Desarrollo;3;Diseño,Revisión` indica que Desarrollo dura tres unidades de tiempo y solo puede empezar cuando terminen Diseño y Revisión. Pega las filas de la hoja de cálculo sin encabezado. Los nombres deben coincidir exactamente, pero las filas pueden ir en cualquier orden.

Usa siempre la misma unidad, como horas o días laborables. Asigna una duración de 0 a los hitos. Los tiempos se cuentan desde el inicio del proyecto. Una tarea de dos días que empieza en 0 termina en 2, cuando puede empezar la siguiente. El cálculo supone que hay recursos disponibles y que no hay interrupciones de calendario ni esperas adicionales entre tareas.

En el ejemplo, Planificación dura 2 días, Diseño 4 y Desarrollo 3. El hito Publicación no añade tiempo. Esta ruta dura **9 días**. Redacción y Revisión suman 3 días y se realizan en paralelo a Diseño. Sumar todas las duraciones sobreestimaría la del proyecto.

## ¿Qué diferencia hay entre holgura total y holgura libre?

La holgura total indica cuánto puede retrasarse una tarea sin aplazar el final del proyecto. La holgura libre mide el retraso posible sin mover el inicio temprano de ninguna sucesora directa. Todas las tareas sin sucesoras tienen como fecha límite el final del proyecto.

Redacción termina en 4 y Revisión puede empezar de inmediato. Redacción tiene **1 día de holgura total** y su holgura libre es cero. Un día de retraso desplaza Revisión al día 5 y aún permite iniciar Desarrollo en 6. Redacción y Revisión comparten ese día. Usarlo dos veces retrasaría la publicación.

## ¿Qué ocurre si hay un empate en el método de la ruta crítica (CPM)?

El recorrido hacia delante toma el mayor de los fines tempranos de las predecesoras como inicio temprano y suma la duración. El recorrido hacia atrás toma el menor de los inicios tardíos de las sucesoras como fin tardío y resta la duración. La holgura total es el inicio tardío menos el inicio temprano.

Cambia la duración de Revisión de 1 a 2 días. Ambas ramas terminan en 6 y el proyecto sigue durando 9 días. Usa los botones de navegación para consultar las dos rutas críticas. Acortar una sola rama deja intacta la duración de la otra.
