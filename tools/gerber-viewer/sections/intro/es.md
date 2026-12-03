## Revisa los archivos de fabricación de la PCB antes de hacer el pedido

Abre el ZIP que vas a enviar al fabricante o selecciona juntos los archivos Gerber y Excellon. El visor de Gerber en línea superpone los archivos según las coordenadas exportadas. Deja visible el contorno de la placa y activa o desactiva las capas de cobre, máscara de soldadura, serigrafía y taladrado para comprobar su alineación. Pulsa **Ajustar a la vista** para ver el dibujo entero. Después, acércate y arrastra la vista para inspeccionar un pad o un orificio de montaje.

## Interpreta las capas superpuestas

- **Contorno de la placa.** Traza el corte exterior previsto de la PCB. Compara su anchura y altura con el diseño y comprueba si aparecen los recortes interiores.
- **Cobre y máscara de soldadura.** Muestran los elementos de cobre y las aberturas de la máscara. Compara ambas capas del mismo lado para comprobar qué pads quedan expuestos.
- **Serigrafía.** Muestra las referencias de los componentes y las marcas de polaridad, entre otros elementos. Actívala junto con la máscara para detectar marcas sobre los pads expuestos.
- **Archivos de taladrado Excellon.** Indican la posición de los orificios y las ranuras. Comprueba que las vías coincidan con sus pads y que los orificios de montaje queden donde corresponde. Usa **Reflejar vista** para revisar la otra cara con las capas alineadas.

Prueba la placa de ejemplo para ver cómo se superponen el taladrado, el cobre y el contorno antes de abrir tus archivos.

## Exporta los archivos Gerber y de taladrado con un mismo origen

Usa Gerber extendido (RS-274X o X2) para las capas gráficas y Excellon para los datos de taladrado. Al exportar ambos conjuntos desde el editor de PCB, elige el mismo origen. Si el taladrado parece desplazado o a otra escala, revisa el origen de exportación, las unidades y el formato de coordenadas. Luego vuelve a abrir los archivos corregidos. Las coordenadas decimales de Excellon evitan ambigüedades cuando la cabecera de taladrado no indica un formato de ancho fijo.

Usa esta vista previa para inspeccionar las capas exportadas. Ejecuta la comprobación de reglas de diseño en tu editor de PCB y usa las comprobaciones del fabricante para validar sus requisitos de fabricación.

[Flujo de trabajo del visor Gerber de KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Documentación del formato Gerber de Ucamco](https://www.ucamco.com/en/gerber)
