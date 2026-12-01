## Crea un diseño con CSS Grid

Empieza con un diseño de página, una cuadrícula de tarjetas o una cuadrícula vacía. Indica el número de columnas y filas y ajusta la separación entre ellas. En **Tamaños de las pistas**, asigna a cada pista su propio ancho o alto. Por ejemplo, si colocas una barra lateral de `12rem` junto a una columna de contenido de `1fr`, la columna ocupará el espacio restante.

## Coloca elementos en áreas de cuadrícula con nombre

Selecciona una celda vacía y, después, la esquina opuesta del rectángulo. Selecciona la misma celda dos veces para usar solo esa celda. Selecciona un área existente para cambiarle el nombre o eliminarla. El CSS generado utiliza `grid-template-areas` en el contenedor y `grid-area` en cada elemento. Cada nombre debe ocupar un rectángulo y cada área nueva necesita sus propias celdas.

## Copia el CSS y el HTML a tu proyecto

Copia el CSS a tu hoja de estilos y el HTML a tu página o componente. Los nombres de clase generados vinculan los elementos con sus áreas. Sustituye el texto de ejemplo por tu propio contenido. Usa unidades como `fr`, `rem` y `%`, o un tamaño de pista como `minmax(8rem, 1fr)`, para que el diseño se adapte a su contenedor.

## Entiende las pistas y las separaciones

Una pista es el espacio que ocupa una fila o columna. Una pista con `fr` recibe una parte del espacio restante, mientras que `auto` permite que el tamaño se ajuste al contenido. La separación añade espacio entre pistas contiguas. Si necesitas espacio alrededor de toda la cuadrícula, añade relleno al contenedor.
