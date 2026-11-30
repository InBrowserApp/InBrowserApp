## Dividir un STL para impresión 3D

Abre o suelta un archivo `.stl` ASCII o binario. En **Cortar**, elige el eje X, Y o Z. El plano es perpendicular al eje elegido. Mueve el control deslizante o introduce una posición en las coordenadas originales del modelo y selecciona **Cortar modelo**. La vista previa separa las dos piezas para que puedas inspeccionar las caras nuevas. Descarga cualquiera de los lados como STL o guarda ambos e impórtalos en tu laminador.

Esto resulta útil si el modelo es demasiado alto para tu impresora, si quieres imprimir piezas con distintas orientaciones o si solo necesitas una sección. El corte añade caras donde el plano atraviesa el sólido. Las piezas exportadas conservan sus posiciones originales. Así puedes volver a juntarlas con un programa que conserve las coordenadas STL al importar.

## Cambiar el tamaño de un STL mediante un porcentaje

En **Escalar**, introduce un porcentaje y compara las dimensiones resultantes en X, Y y Z con el tamaño original. Usa 50 % para reducir todas las dimensiones a la mitad o 200 % para duplicarlas. El escalado mantiene las proporciones del modelo y usa el origen del archivo como referencia. STL guarda coordenadas sin indicar la unidad. Usa la misma unidad de longitud que en tu modelo original o en tu laminador.

## Trabajar con una malla cerrada

El corte con un plano necesita un sólido cerrado con caras orientadas de forma coherente para poder cerrar las superficies nuevas. Si la malla presenta huecos o caras con una orientación inesperada, prueba la [Reparación de mallas STL](/tools/stl-mesh-repair/) y comprueba el resultado antes de volver a cortar. Las mallas de superficie se pueden seguir escalando. Todo el procesamiento se realiza en tu navegador.
