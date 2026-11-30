## Convertir STEP o STP a GLB

Pulsa **Abrir archivo** o suelta un modelo `.step` o `.stp` en el conversor. La conversión se realiza en tu navegador y el archivo permanece en tu dispositivo. Exporta el ensamblaje con todas sus piezas en un único archivo STEP. Pulsa **Probar un ejemplo** para convertir el soporte de montaje. Después, pulsa **Descargar GLB** y abre el resultado en el [Visor de GLB / glTF](../gltf-viewer/).

## Comprobar la escala y la orientación

Un GLB reúne una escena 3D en un único archivo glTF binario para visores web y otras aplicaciones. GLB usa metros, así que una arista de 60 mm en el modelo STEP mide 0,06 m en el GLB. El conversor asigna el eje Z del modelo STEP al eje Y vertical de glTF. Las piezas conservan su posición relativa.

## Qué conserva el GLB

El conversor transforma las superficies CAD compatibles en mallas triangulares, mantiene cada pieza como una malla independiente y conserva los colores compatibles de los cuerpos y las caras. Las superficies curvas quedan aproximadas mediante la malla. Guarda el archivo STEP para editar o medir las superficies CAD originales.

Para inspeccionar el modelo CAD antes de convertirlo, ábrelo en el [Visor de STEP](../step-viewer/). Si tu laminador admite STL, usa el [Conversor de STEP a STL](../step-to-stl-converter/).
