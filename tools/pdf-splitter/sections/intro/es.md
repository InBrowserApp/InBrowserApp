## Divide un PDF en capítulos o extrae páginas seleccionadas

Abre un PDF y elige **Dividir por marcadores** para convertir un manual, informe o libro con marcadores en archivos de capítulos separados. Para conservar solo algunas páginas, usa **Rangos de páginas** o la cuadrícula de páginas. Ambos métodos se ejecutan localmente en tu navegador.

## Cómo dividir un PDF por marcadores

1. Selecciona **Dividir por marcadores**. Empieza con el nivel 1 para los capítulos principales. Si el PDF tiene marcadores anidados, el nivel 2 incluye los capítulos y sus subsecciones.
2. Comprueba los nombres de archivo y los rangos de páginas. Cada archivo termina justo antes de que comience el siguiente capítulo. Los números al principio de los nombres mantienen los archivos en el orden de las páginas, incluso si se repiten los títulos.
3. Elige **Crear ZIP** y luego **Descargar ZIP** para guardar los PDF separados.

Por ejemplo, si un informe de 20 páginas tiene marcadores de capítulo en las páginas 3, 8 y 15, el ZIP contiene las páginas preliminares 1–2 y tres capítulos en las páginas 3–7, 8–14 y 15–20. Los marcadores en una misma página generan una sola división. Un marcador a mitad de página inicia el capítulo al principio de esa página.

Al copiar las páginas, se eliminan los enlaces directos a páginas fuera de cada archivo resultante. Un índice impreso puede no tener marcadores PDF. Se omiten los enlaces externos y los marcadores sin página de destino. Para definir el inicio de tus capítulos, añade marcadores en el [Editor de marcadores de PDF](../pdf-bookmark-editor/) o introduce los rangos tú mismo.

## Cómo funcionan los rangos de páginas

Usa números de página y rangos inclusivos separados por comas. `1-3,5,8-10`
selecciona las páginas 1, 2, 3, 5, 8, 9 y 10. Una página solo puede aparecer
una vez en la expresión, y los rangos descendentes como `7-4` se rechazan para
que el orden de salida siga siendo claro y predecible.

Para un único PDF de salida, las páginas seleccionadas se copian en un documento
nuevo en el orden mostrado por la expresión de rangos. Para varios PDF de
salida, "un archivo por rango" mantiene unido cada segmento escrito, mientras
que "un archivo por página" crea un PDF separado por cada página seleccionada.

## Notas de privacidad

El PDF se procesa localmente en tu browser y esta herramienta no lo sube. Los
enlaces de descarga generados son URL de objeto temporales que existen solo en
la pestaña actual. Revisa los archivos resultantes antes de compartirlos,
porque las páginas copiadas aún pueden contener metadatos incrustados,
anotaciones, valores de formularios o contenido oculto del documento original.

## Limitaciones

Es posible que los PDF cifrados, protegidos con contraseña o dañados no se abran
en la biblioteca PDF que se ejecuta en el browser. Este divisor copia páginas en
PDF nuevos, pero no es una herramienta visual de supresión de contenido y no
garantiza la eliminación de todos los metadatos del documento. Para supresión
legal de contenido, reparación de accesibilidad u optimización avanzada, usa un
editor de PDF dedicado después de dividirlo.
