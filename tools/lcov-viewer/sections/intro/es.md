## Cómo leer un informe lcov.info

Abre el archivo de texto LCOV de una ejecución local o un artefacto de CI. Por ejemplo, un proyecto JavaScript con Istanbul puede escribirlo en `coverage/lcov.info`. El visor lo lee en el navegador sin obtener archivos fuente. Busca una ruta o muestra solo archivos con líneas sin cubrir. Copia los números a un comentario de revisión y abre la revisión correspondiente en tu editor.

## ¿Qué cuenta como línea cubierta?

Un registro `SF:` inicia un archivo fuente. En `DA:5,0`, el primer número es la línea y el segundo el número de ejecuciones. La línea 5 nunca se ejecutó. Un recuento positivo cubre la línea una vez, aunque la prueba la ejecute miles de veces. Un intervalo como `5-6, 9` indica que faltan las líneas 5, 6 y 9.

El ejemplo cubre 3 de 6 líneas, 3 de 4 y 2 de 2 en tres archivos. La cobertura total es 8 ÷ 12 ≈ 66,67%. Cada línea indicada tiene el mismo peso. Promediar los tres porcentajes daría 75% y sobrestimaría la cobertura.

## ¿Por qué puede diferir del CI?

Solo cuentan las líneas de registros `DA:`. Se omiten archivos sin ellos. Las entradas repetidas de la misma ruta y línea cuentan una vez; una ejecución en cualquier prueba la considera cubierta. Las rutas escritas de forma distinta permanecen separadas. Usa una sola revisión del código. Una discrepancia de versión o suma de comprobación detiene el cálculo.

Esta vista excluye cobertura de funciones y ramas. Ejecutar una línea no demuestra que se probaran todas las condiciones ni que las pruebas pasaran. Para revisar fallos y pruebas omitidas abre los resultados en el [visor JUnit XML](/es/tools/junit-xml-viewer/).
