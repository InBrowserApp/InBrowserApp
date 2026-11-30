## Comparar dos versiones de un modelo 3D

Abre o suelta el **Modelo original** y el **Modelo revisado** en sus zonas correspondientes. Usa archivos STL, OBJ, GLB o 3MF. Un GLB autónomo incluye todos los datos necesarios en un solo archivo. Para OBJ, la comparación utiliza la geometría del archivo seleccionado. Pulsa **Probar un ejemplo** para comparar dos placas de montaje con distintas anchuras y disposiciones de orificios.

## Inspeccionar ambos modelos a la misma escala

Arrastra en cualquiera de las vistas para girar los dos modelos a la vez. Usa la rueda o el gesto de pinza para ajustar el zoom. Pulsa **Encuadrar ambos modelos** para volver a verlos completos. Cada modelo se centra en su propia vista. Las dos vistas comparten el ángulo de cámara y la escala, de modo que la pieza más grande se sigue viendo más grande. Para comparar las formas directamente, usa versiones exportadas con la misma orientación.

## Consultar dimensiones y estadísticas de malla

Las dimensiones indican la extensión total en milímetros a lo largo de los ejes X, Y y Z del visor. El eje Y apunta hacia arriba. GLB y 3MF guardan información de escala en el archivo. Si usas STL u OBJ, selecciona la unidad de exportación original en **Unidades de origen**. En **Eje vertical de origen**, elige el eje que apuntaba hacia arriba al exportar. Se usan milímetros de forma predeterminada.

El **Número de triángulos** indica lo fina que es la triangulación de cada malla. El **Tamaño del archivo** incluye todo lo que se almacena en él, como las texturas si las hay. Para medir el volumen o comprobar si una malla tiene agujeros o caras con orientación incoherente, abre el [Comprobador de volumen y topología de mallas](../mesh-inspector/).
