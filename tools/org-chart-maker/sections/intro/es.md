## Cómo crear un organigrama a partir de Excel o de Hojas de cálculo de Google

Organiza los datos en tres columnas, con el **nombre** en la primera, el **superior directo** en la segunda y el **cargo** en la tercera. El cargo es opcional. Copia las celdas sin los encabezados de columna y pégalas sobre el ejemplo. El organigrama se actualiza en tu navegador. También puedes escribir filas con los campos separados por comas. La herramienta procesa los nombres localmente.

Por ejemplo, empieza con `Alex,,Director`. El campo central vacío sitúa a Alex al frente del organigrama. Añade `Sam,Alex,Jefe de ventas` en una línea nueva y luego `Kim,Sam,Gestora de cuentas` en la siguiente. Kim depende de Sam y Sam depende de Alex. Si un campo CSV contiene una coma, enciérralo entre comillas dobles, como en `"Lee, Sam",Alex,Ventas`.

## Cómo indicar de quién depende cada persona

Cada superior necesita una fila propia. Su nombre debe coincidir exactamente en todas las filas, incluidas las mayúsculas y minúsculas. Puedes añadir a los superiores después de sus equipos. Las personas que dependen del mismo superior aparecen en el orden en que las introduces.

Si dos personas tienen el mismo nombre, añade un apellido o un identificador de empleado para distinguirlas. Repite el nombre tal como lo escribiste cada vez que esa persona figure como superior. Deja vacío el campo del superior en una sola fila. El organigrama debe tener una única persona al frente. No puede contener ciclos ni mostrar dos superiores directos para la misma persona.

## Cuándo elegir PNG o SVG

Usa PNG para una diapositiva o un mensaje. El formato SVG conserva la nitidez al ampliar la imagen y es adecuado para imprimir organigramas anchos. Selecciona **Tamaño real** para leer los textos pequeños. Ambos formatos incluyen el organigrama completo, incluso las ramas que quedan fuera de la vista previa.

Usa el [Editor de CSV](/es/tools/csv-editor/) para preparar la lista del equipo. Si necesitas mostrar que una persona depende de varios superiores, usa la [Vista previa de Mermaid](/es/tools/mermaid-previewer/).
