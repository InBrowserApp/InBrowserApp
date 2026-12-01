## Cómo ver un parche de Git

Pega la salida de `git diff --no-color` o `git show --format=`, o selecciona **Abrir archivo** para leer un archivo local `.patch` o `.diff`. Selecciona **Ver parche** y elige un archivo para ver sus cambios. **Usar ejemplo** muestra cómo un parche puede incluir tanto cambios de texto como cambios en archivos que no afectan al texto. El visor lee el parche en tu navegador.

## Lee las diferencias en formato unificado

El formato unificado agrupa los cambios cercanos en fragmentos. Un encabezado como `@@ -4,3 +4,4 @@` indica la línea inicial y el número de líneas antes y después del cambio. Las líneas que empiezan por `-` se eliminaron y las que empiezan por `+` se añadieron. Un espacio inicial marca una línea de contexto que aparece en ambas versiones. Las columnas anterior y nueva indican la posición de cada línea en las dos versiones. El aviso de que falta un salto de línea se refiere a la línea inmediatamente anterior.

## Identifica cambios de nombre, permisos y archivos binarios

Un parche de Git puede registrar un cambio de nombre, una copia o un cambio de modo sin modificar ninguna línea de texto. Por ejemplo, cambiar el modo de `100644` a `100755` hace que un archivo normal sea ejecutable. El visor identifica cambios binarios para que puedas encontrarlos en la lista de archivos. También lee los adjuntos de texto estándar producidos por `git format-patch`.

## Consulta los cambios de un commit de fusión

Las diferencias combinadas de una fusión usan varias columnas de líneas anteriores en el mismo fragmento. Para ver un parche unificado por cada commit padre, ejecuta `git show -m --format= HEAD` en el commit de fusión actual. El visor muestra los cambios de un parche. Para comparar dos versiones completas de un texto, usa el Comparador de textos. [Formato de parches de Git](https://git-scm.com/docs/diff-generate-patch.html)
