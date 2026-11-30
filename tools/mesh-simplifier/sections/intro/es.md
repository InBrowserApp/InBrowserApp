## Reducir el número de triángulos de una malla STL u OBJ

Abre o suelta un archivo `.stl` ASCII o binario o un archivo `.obj` con caras poligonales. Ajusta **Triángulos que se conservan** y selecciona **Simplificar malla**. Un objetivo del 20 % pide conservar aproximadamente una quinta parte de los triángulos. Esto puede facilitar que compartas un escaneo denso o que abras un modelo con muchos polígonos en un laminador o editor.

El simplificador contrae aristas dentro de un límite de desviación de forma y conserva los bordes de las superficies abiertas. El objetivo es orientativo. Los detalles finos, las esquinas pronunciadas o los bordes abiertos pueden necesitar más triángulos. Compara los recuentos finales para saber cuánta geometría se eliminó.

## Comparar la forma antes de descargar

Alterna entre **Original** y **Simplificada** para inspeccionar las dos versiones desde la misma vista. Activa **Malla alámbrica** para ver dónde se han reducido los triángulos. Gira el modelo y revisa los detalles importantes para tu uso, como los agujeros pequeños, los bordes y el contorno de una pieza escaneada.

Guarda el resultado como STL u OBJ en el sistema de coordenadas del archivo original. El OBJ exportado contiene la geometría de los triángulos. Se omiten las asignaciones de materiales, las coordenadas UV y las texturas. El modelo se procesa en tu dispositivo. Para buscar agujeros u otros problemas de topología en una malla, abre el [Comprobador de volumen y topología de mallas](/tools/mesh-inspector/).
