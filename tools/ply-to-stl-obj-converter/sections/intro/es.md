## Convertir PLY a STL u OBJ

Pulsa **Abrir archivo PLY** o suelta un archivo `.ply` ASCII o binario. Elige STL u OBJ en **Formato de salida** y descarga el archivo convertido. Pulsa **Probar un ejemplo** para convertir una pequeña rampa hecha de caras poligonales. Puedes cambiar de formato de salida con el mismo archivo de origen. La conversión se realiza de forma local en tu navegador.

## Elegir el formato de salida según el modelo

Usa STL para abrir una malla de superficie en un laminador. El conversor triangula las caras poligonales y genera un STL binario. Si tienes una nube de puntos sin caras, usa OBJ para conservar los puntos y abre el archivo en un visor de OBJ compatible con datos de puntos. Si necesitas una malla imprimible a partir de una nube de puntos, utiliza primero una herramienta de reconstrucción de superficies.

## ¿Qué ocurre con la escala, las normales y los colores?

Ambos formatos conservan los ejes y las unidades de las coordenadas originales. Si el PLY usa milímetros, elige milímetros al importar el resultado en la siguiente aplicación. STL usa coordenadas de precisión simple y guarda las caras y sus normales. OBJ conserva la geometría de la superficie y las normales de los vértices que incluya el PLY. Estos archivos exportan la geometría. Para examinar los colores del archivo original, usa el [Visor de PLY](../ply-viewer/).
