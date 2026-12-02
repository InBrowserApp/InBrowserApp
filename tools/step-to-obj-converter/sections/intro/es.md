## Convertir STEP o STP a Wavefront OBJ

Pulsa **Abrir archivo** o suelta un modelo `.step` o `.stp`. Si vas a convertir un ensamblaje, expórtalo primero en un único archivo STEP que incluya todas las piezas. Pulsa **Probar un ejemplo** para convertir un soporte de montaje. Descarga el archivo `.obj` y ábrelo en el [Visor de OBJ](../obj-viewer/) o en tu programa de modelado 3D. El conversor funciona de forma local en tu navegador.

## Conservar la posición de las piezas, la escala y los ejes

El formato OBJ guarda coordenadas sin unidades. Este conversor las expresa en milímetros, así que una arista de 60 mm tiene una longitud de 60 en las coordenadas del OBJ. Elige milímetros al importar el archivo o aplica el factor de escala adecuado si tu proyecto usa metros. La conversión conserva los ejes del modelo STEP y la posición de las piezas. Si el programa de importación te pide que indiques el eje vertical, usa el que corresponda a la orientación del modelo original.

## Qué conserva el OBJ

El conversor triangula las superficies CAD compatibles, crea objetos con nombre para las piezas exportadas e incluye las normales de los vértices cuando están disponibles. Los triángulos aproximan las superficies curvas. Guarda el archivo STEP si quieres editar o medir la geometría CAD original. El archivo `.obj` contiene la geometría. Si quieres conservar los colores compatibles de cuerpos y caras en un solo archivo, usa el [Conversor de STEP a GLB](../step-to-glb-converter/).
