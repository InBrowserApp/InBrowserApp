## Comparar dos versiones de un dibujo DXF

Abre o suelta el DXF ASCII anterior en **Dibujo original** y el archivo más reciente en **Dibujo revisado**. La comparación empieza al seleccionar ambos archivos. Prueba el par de ejemplo para ver la revisión de una placa de montaje en la que se ha desplazado un orificio y se ha añadido una ranura. Ambos dibujos se procesan en tu dispositivo.

## Interpretar la superposición de diferencias

La geometría añadida se muestra en verde, la eliminada aparece en rojo discontinuo y la que coincide se muestra en gris. Oculta grupos para distinguir mejor los cambios que se solapan. Acerca la vista y arrastra para examinar un detalle, o pulsa **Ajustar el dibujo a la vista** para volver a ver la superposición completa. Consulta **Cambios por capa** para localizar las modificaciones. Los recuentos se refieren a las formas y los segmentos de línea que se muestran. Un solo objeto CAD puede aportar varios segmentos.

## Mantener alineadas las versiones

La superposición usa el origen del espacio modelo y las coordenadas del dibujo. Si ambos archivos especifican sus unidades, el comparador tiene en cuenta la escala de cada unidad. Si alguno carece de unidades, las coordenadas se comparan en las mismas unidades de dibujo. Si una pieza se desplaza o gira, su geometría anterior se muestra como eliminada y la nueva como añadida.

La comparación abarca la geometría 2D visible y compatible del espacio modelo, incluidas líneas, curvas, bloques, rellenos y etiquetas convertidas en contornos. Comprueba las presentaciones del espacio papel y las referencias externas en tu programa CAD. Usa el [Visor de DXF](../dxf-viewer/) para revisar un dibujo o convierte un dibujo de AutoCAD con el [Conversor de DWG a DXF](../dwg-to-dxf-converter/) antes de compararlo.
