## Cómo consultar tus estadísticas de Letterboxd

Exporta tus datos desde la [configuración de datos de Letterboxd](https://letterboxd.com/settings/data/). Descomprime el ZIP y elige `diary.csv` en la carpeta principal. El archivo se queda en tu navegador. También puedes probar los gráficos sin cuenta cargando el ejemplo.

Selecciona un año para ver los doce meses, incluso los que no tienen visionados. Copia el resumen en tu diario de cine. Incluye recuentos y notas, sin títulos ni etiquetas.

## ¿Qué cuenta como visionado?

Cada entrada cuenta una vez. Si registras dos películas el sábado, sumas dos visionados en un día. Si el domingo vuelves a ver una de ellas y la registras, tendrás tres visionados en dos días. Solo cuenta como revisionado una fila que tenga `Yes` en `Rewatch`.

Los gráficos usan `Watched Date` en formato `YYYY-MM-DD`. Si una hoja de cálculo cambió las fechas a un formato como `03/04/21`, indica si aparece primero el mes o el día. Los años de dos cifras corresponden a 2000–2099. Si dudas, abre el CSV original del ZIP. Si el 2 de enero registras una película que viste el 31 de diciembre, cuenta para diciembre. `Date` indica la fecha de registro y `Year` el año de estreno. Las entradas sin fecha de visionado válida suman al total de visionados, pero no añaden días.

## Cómo se calcula la nota media

Solo cuentan las notas de media estrella a cinco estrellas, en pasos de media estrella. Con 4 estrellas, 3½ estrellas y un visionado sin nota, la media de las dos valoraciones es 3,75. La distribución muestra cuántas veces diste cada nota.

`watched.csv` y `ratings.csv` no contienen el mismo historial que el diario. Si exportaste tu actividad de Netflix, usa [Estadísticas de visualización de Netflix](../netflix-viewing-stats/).
