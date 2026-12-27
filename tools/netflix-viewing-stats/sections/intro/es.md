## Cómo descargar tu actividad de Netflix

Abre tu cuenta de Netflix en un navegador. En Perfiles, elige el perfil que quieres analizar y abre el historial de contenido visto. Desplázate hasta abajo y selecciona Descargar todo. Sigue las [instrucciones de Netflix](https://help.netflix.com/es/node/101917) si los nombres del menú son distintos. Abre aquí el CSV resultante, normalmente `NetflixViewingHistory.csv`. No hace falta conectar la cuenta.

Usa el archivo de un solo perfil con encabezado, título y fecha en ese orden. La exportación de datos de cuenta más amplia llamada `ViewingActivity.csv` tiene otra estructura. Abre un archivo cada vez. El análisis se realiza localmente y borrar el informe lo elimina de la página.

## Explora tu año de visualización

Compara los recuentos anuales o elige un año para ver los meses. Despliega una fecha activa para ver hasta diez entradas de ese día. El resumen incluye hasta cinco fechas con más actividad y, en caso de empate, primero la más reciente. Al copiar el resumen se omiten los títulos.

Si aparecen tres episodios el viernes y una película el sábado, son cuatro entradas, dos días activos y una racha de dos días. Una fila repetida añade una entrada, pero no un título ni un día nuevos. Los títulos se comparan completos tras quitar espacios exteriores. El archivo no contiene duración y no indica horas vistas ni si terminaste una película.

## Fechas y rachas

La racha más larga cuenta días naturales consecutivos con al menos una entrada. Puede cruzar el año nuevo si se seleccionan todos los años. Al elegir un año, la racha se limita a él.

Si `03/04/24` puede significar 4 de marzo o 3 de abril y el resto del archivo no aclara el orden, elige mes o día primero. Los años de dos dígitos se interpretan como 2000–2099. Para exportaciones editadas usa el [convertidor de formato de fecha](/es/tools/date-format-converter/) y el [editor CSV](/es/tools/csv-editor/) para revisar columnas.
