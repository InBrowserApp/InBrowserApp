## ¿Cómo creo un gráfico de violín a partir de una hoja de cálculo?

Pon cada grupo en su propia columna. Por ejemplo, compara los tiempos de entrega de tres rutas, todos en minutos. Las observaciones de una misma fila no tienen que estar emparejadas. En las muestras más cortas, deja vacías las celdas restantes y conserva los separadores. Un cero cuenta como observación.

Pega las columnas y activa la opción de nombres de grupos si has incluido encabezados. Usa el separador decimal del idioma de la página. Para un CSV separado por comas, selecciona «Coma» de forma explícita. Si los números llevan coma decimal, separa las columnas con tabulaciones o puntos y coma.

## ¿Cómo interpreto la forma del violín?

Ambos lados reflejan una estimación suavizada de la densidad. Las zonas más anchas indican una mayor concentración de valores cercanos. Todos los grupos comparten la escala vertical. Cada curva se ajusta por separado a la misma anchura máxima. Para comparar los tamaños de las muestras, consulta los números bajo los grupos.

El punto blanco marca la mediana. La barra oscura va del primer al tercer cuartil. Como en el [generador de diagramas de caja y bigotes](../box-plot-maker/), los cuartiles se calculan por interpolación lineal entre las observaciones ordenadas. Para los valores 1, 2, 3 y 4, la mediana es 2,5 y los cuartiles primero y tercero son 1,75 y 3,25.

## ¿Cuánto suavizado conviene aplicar?

El gráfico usa un núcleo gaussiano para cada observación. Por defecto, se aplica la regla de Scott a cada grupo. El ancho de banda es la desviación estándar muestral de la columna dividida por la raíz quinta del tamaño de esa muestra. Las curvas terminan en el mínimo y el máximo observados.

Reduce el ancho de banda a la mitad para ver detalles más finos o duplícalo para suavizar pequeñas ondulaciones. Un pico que desaparece con un ajuste leve puede deberse al suavizado. En muestras pequeñas, activa la opción de ver las observaciones individuales. Si todos los valores de un grupo son idénticos, solo aparece una marca.
