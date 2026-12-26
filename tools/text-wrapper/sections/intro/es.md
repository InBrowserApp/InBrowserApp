## Insertar saltos de línea según el número de caracteres

Pega texto sin formato y elige cuántos caracteres caben en cada línea. Los **saltos de línea fijos** se conservan al copiar o descargar el archivo UTF-8. En pantallas estrechas, la vista previa se desplaza horizontalmente para que cada línea visible coincida con una línea del resultado.

Prueba con 72 caracteres para el cuerpo de un mensaje de commit de Git, 78 para un correo de texto sin formato u 80 para un README. Son valores orientativos. Se cuentan caracteres visibles (grupos de grafemas). Una letra con tilde o un emoji de familia pueden contar como un solo carácter aunque contengan varios puntos de código. Un carácter ancho puede ocupar dos columnas de terminal.

## Cómo se elige el punto de corte

Con un límite de 9 caracteres, `one two three` pasa a dos líneas. La primera contiene `one two` y la segunda `three`. Se da prioridad a los espacios y tabuladores. Se eliminan en los extremos de cada línea y, si hay varios seguidos, se sustituyen por un espacio. Esto puede alterar la sangría, así que evita usarlo con código fuente o tablas alineadas.

Los saltos existentes se mantienen por defecto. Al pegar desde un PDF, puedes unir las líneas de cada párrafo antes de ajustarlas. Cada salto aislado se convierte en un espacio y se conservan las líneas en blanco entre párrafos.

Para mantener una URL o un identificador largo en su propia línea, desactiva la división de palabras. Esa línea puede superar el límite. Para quitar saltos sin insertar otros, usa [Eliminar saltos de línea](../remove-line-breaks/). Para enviar un mensaje largo en varias partes, usa el [divisor de texto](../text-splitter/).
