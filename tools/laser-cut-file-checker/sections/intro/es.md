## Revisa el dibujo de corte láser antes de enviarlo

Abre un SVG o un DXF ASCII para comprobar los contornos vectoriales que quieres cortar. La vista previa marca los extremos abiertos y los segmentos de recta duplicados, muestra la anchura y la altura del dibujo y estima la longitud total de corte. Prueba el soporte de ejemplo para ver cómo funcionan las marcas antes de revisar tu dibujo.

## Interpreta las marcas y la longitud de corte

- **Extremos abiertos** señala los puntos finales que no coinciden con ningún otro segmento. Comprueba que los contornos de corte que deben cerrarse, como los de agujeros y ranuras, formen bucles cerrados. Una línea de grabado puede quedar abierta de forma intencionada.
- **Segmentos duplicados** señala los segmentos de recta con los mismos extremos en cualquier dirección. El programa de corte podría pasar varias veces por ese borde. Revisa en tu editor las líneas que se solapan solo en parte.
- **Longitud de corte estimada** suma los segmentos vectoriales dibujados, incluidos los duplicados y los trazados abiertos. Las curvas se miden a partir de su aproximación. Los desplazamientos de la máquina, los tramos de entrada y la compensación del ancho de corte dependen de la configuración de corte.

Es posible que se omitan el texto, las imágenes de mapa de bits, los rellenos y otros objetos no compatibles. Convierte el texto en contornos si forma parte de la geometría de corte. Exporta los contornos de corte por separado de las capas de grabado o construcción si quieres que el informe se limite a los cortes.

## Comprueba la escala del dibujo y las dimensiones de la lámina

La anchura y la altura se calculan a partir de la geometría. Un marco o una línea suelta pueden aumentar esas medidas con respecto a la pieza deseada. Usa **Comparar con el tamaño de la lámina** si conoces las dimensiones disponibles en la orientación del dibujo.

El comprobador lee las unidades del DXF cuando están declaradas. Si el DXF no las indica, selecciona las unidades que usaste en el editor CAD. Las longitudes en SVG siguen las unidades del propio formato, con una equivalencia de 96 píxeles por pulgada. Antes de enviar el archivo, compara la longitud de un borde conocido con las medidas que muestra el comprobador.

[Directrices de SendCutSend para preparar archivos](https://sendcutsend.com/guidelines/)
