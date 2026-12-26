## Cómo borrar todas las salidas de un cuaderno Jupyter

Elige un archivo `.ipynb` UTF-8 en formato de cuaderno 4. Descarga la copia limpia y ábrela en JupyterLab o VS Code. El archivo original permanece sin cambios. También puedes revisar la copia en el [visor de cuadernos](../notebook-viewer/).

Por ejemplo, si una celda imprime un registro y muestra un gráfico, ambas salidas desaparecen. El código que las produjo permanece. Ejecuta de nuevo la celda en un entorno adecuado para regenerar los resultados. Borrar gráficos incrustados grandes puede reducir el cuaderno y facilitar la revisión de cambios de código en Git.

## ¿Qué cambia en el archivo?

Cada celda de código recibe una lista `outputs` vacía y un `execution_count` nulo. Esto borra resultados guardados, incluidas trazas de error, incluso en celdas contraídas. La herramienta también elimina `metadata.widgets` del cuaderno para que los datos guardados de widgets interactivos no viajen con la copia.

El orden, los ID, el texto fuente, los adjuntos y otros metadatos de las celdas permanecen intactos. Comprueba si contienen secretos o datos personales antes de compartir. Borrar salidas no elimina el historial de Git. Si necesitas un informe con los gráficos visibles, [exporta el cuaderno original a PDF](../ipynb-to-pdf-converter/).
