## Cómo calcular la desviación estándar y los percentiles

Pega una lista de observaciones en **Conjunto de datos**. Si copias una columna de una hoja de cálculo, usa un valor por línea para conservar los separadores de miles. Si los números no llevan separadores de miles, sepáralos con espacios o puntos y coma. Conserva el signo menos de los valores negativos. Elige **Muestra** o **Población** e introduce un percentil entre 0 y 100.

Por ejemplo, introduce los cinco valores `2`, `4`, `6`, `8` y `10`. La media y la mediana son `6`. La varianza muestral es `10` y la desviación estándar muestral es aproximadamente `3,1623`. Si seleccionas **Población**, la varianza es `8` y la desviación estándar es aproximadamente `2,8284`. En ambos casos, el percentil 90 es `9,2`.

## Desviación estándar muestral y poblacional

La desviación estándar mide la dispersión en torno a la media en las mismas unidades que los datos originales. La varianza es el cuadrado de la desviación estándar. Para obtener la varianza poblacional, divide la suma de los cuadrados de las desviaciones respecto a la media por el número de valores, `n`. Para estimar la varianza poblacional a partir de una muestra, divide por `n − 1`. La desviación estándar es la raíz cuadrada de la varianza. Con una sola observación, la desviación estándar poblacional es cero. La muestral requiere al menos dos observaciones.

## Cómo se calcula el percentil

La calculadora ordena los valores y obtiene la posición `(n − 1) × p/100`, contando desde cero, donde `p` es el percentil solicitado. Si la posición cae entre dos valores, aplica una interpolación lineal. En el ejemplo, el percentil 90 ocupa la posición `3,6`, al 60 % del trayecto de `8` a `10`. El resultado es `9,2`. El mínimo, la mediana y el máximo corresponden a los percentiles 0, 50 y 100. Otros métodos pueden dar resultados distintos, sobre todo con pocos datos.
