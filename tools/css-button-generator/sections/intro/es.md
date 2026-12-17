## Diseña un botón para tu página

Elige un estilo inicial y cambia el texto y los colores del botón. El selector de color y los campos hexadecimales de seis dígitos controlan los mismos colores. Ajusta el relleno para añadir espacio dentro del borde. Por ejemplo, 12 px de relleno vertical y 24 px de relleno horizontal dan al texto el doble de espacio a cada lado que arriba y abajo.

Pasa el cursor sobre la vista previa o cambia al estado de cursor sobre el botón en una pantalla táctil. Pulsa Tab para enfocar el botón y ver su indicador de foco. La vista previa no tiene ninguna acción asociada.

## Comprueba ambos colores de fondo

Las dos relaciones comparan el texto con los fondos predeterminado y al pasar el cursor. Cada resultado utiliza el umbral WCAG AA para texto normal, de al menos 4,5 a 1, incluso si aumentas el tamaño de fuente. El blanco sobre #2563eb cumple, pero el blanco sobre #93c5fd no.

Estas comprobaciones solo cubren el texto del botón. Comprueba también el borde y el indicador de foco frente al fondo de tu propia página. Usa el [comprobador de contraste de colores](/es/tools/color-contrast-checker/) para comparar otros pares de colores.

## Usa el HTML y el CSS

Pega el HTML donde quieras colocar el botón y añade el CSS a tu hoja de estilos. Mantén el mismo nombre de clase en ambos. El botón hereda la familia de fuentes de la página, por lo que los saltos de línea pueden variar.

El HTML usa `type="button"` para evitar que se envíe un formulario. Conéctalo a tu propia acción o usa `type="submit"` para enviar un formulario. Para navegar, usa un enlace con un `href` y la misma clase. Conserva la regla `:focus-visible` para que quienes usan el teclado puedan ver dónde están.
