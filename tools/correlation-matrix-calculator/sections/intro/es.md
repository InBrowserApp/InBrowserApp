## Cómo calcular una matriz de correlación

Copia las columnas de una hoja de cálculo con los nombres en la primera fila. Cada fila debe corresponder a una observación, como las ventas y el tiempo del mismo día. Excluye fechas, identificadores y etiquetas. Si no hay encabezados, desactiva la opción de la primera fila para usar A, B, C, etc. Si usas coma decimal, separa las columnas con tabulaciones o puntos y coma.

Busca la celda donde se cruzan dos variables. En los seis días del ejemplo, la correlación de Pearson de la temperatura con las ventas de bebidas frías es de aproximadamente **0,951** y con las de bebidas calientes, de **−0,922**. La matriz es simétrica y la diagonal compara cada columna consigo misma.

## ¿Pearson o Spearman?

La **r de Pearson** mide la asociación lineal. Divide la suma de los productos de las desviaciones emparejadas respecto a sus medias entre la raíz cuadrada del producto de las dos sumas de desviaciones al cuadrado. Un solo valor atípico puede alterar mucho el resultado. Examina el diagrama de dispersión de un par en la [calculadora de regresión lineal](../linear-regression-calculator/).

La **ρ de Spearman** mide en qué medida una variable sube o baja de forma sistemática al aumentar la otra. Aplica la fórmula de Pearson a los rangos y asigna a los empates el rango medio. Al comparar con las ventas de bebidas frías, los dos días de 22 grados comparten el rango 4,5.

## ¿Qué indican los colores y los tamaños de muestra?

Un valor cercano a +1 indica una relación positiva fuerte y uno cercano a −1, una negativa fuerte. El cero puede ocultar una relación curva. La correlación por sí sola no demuestra causalidad.

Cada celda usa solo las filas con ambos valores y recalcula los rangos en esas filas. Falta un dato de visitantes, por lo que los pares con esa variable tienen cinco observaciones. Con solo dos observaciones y variación en ambas variables, el coeficiente siempre es +1 o −1. Comprueba **n** antes de sacar conclusiones. La correlación con una columna constante no está definida.

Copia los coeficientes en una hoja de cálculo o descarga un CSV. Se incluyen los encabezados y los valores indefinidos quedan en blanco. Compara la dispersión de las variables con el [generador de diagramas de caja y bigotes](../box-plot-maker/).
