## Abrir un archivo de código G para impresión 3D

Pulsa **Abrir archivo de código G** o suelta un archivo `.gcode`, `.gco` o `.bgcode` exportado desde tu laminador. El visor lee el código G en formato de texto estándar y en el formato binario de Prusa de forma local en tu navegador. Pulsa **Probar un ejemplo** para explorar una pieza escalonada y ver cómo cambian las trayectorias de una capa a otra.

## Inspeccionar capas y desplazamientos sin extrusión

Arrastra para girar la vista 3D o pulsa **Vista superior** para comprobar el área que ocupa la pieza en la base de impresión. Mueve el control **Capa de impresión** para ver la impresión hasta la capa seleccionada. Activa **Solo la capa actual** para aislar una sección transversal. Con la vista superior puedes comprobar si los contornos y el relleno de la primera capa son los esperados.

Activa **Mostrar desplazamientos sin extrusión** para ver por dónde se mueve la boquilla sin depositar filamento, por ejemplo entre paredes separadas o entre islas. Oculta estos desplazamientos si quieres centrarte en las trayectorias que depositan filamento. Pulsa **Encuadrar impresión** para volver a ver la pieza completa tras ajustar el zoom o desplazar la vista.

## Código G, BGCODE y archivos de modelos 3D

El laminador genera el código G para una configuración concreta de la impresora. El código registra los movimientos de la herramienta en el orden de impresión. Un archivo BGCODE contiene esas instrucciones en formato binario. La vista previa se centra en las trayectorias de extrusión y te ayuda a inspeccionar el resultado del laminado antes de imprimir.

Para inspeccionar el modelo original antes de laminarlo, usa el [Visor de STL](../stl-viewer/) o el [Visor de 3MF](../3mf-viewer/).
