## Comprueba el sangrado y el tamaño final de un PDF antes de imprimir

Abre un PDF de impresión y ajusta el sangrado mínimo según las especificaciones de tu imprenta. La herramienta comprueba los cuatro lados de cada página y compara su ancho y alto finales con los de la primera página cuyos cuadros se pueden medir. Activa **Mostrar páginas por revisar** para localizar tamaños distintos, cuadros de impresión sin definir o lados con sangrado insuficiente. Selecciona una página para ver sus medidas y el esquema de sus cuadros. El PDF se procesa en tu navegador.

## Qué significan los cuadros de página del PDF

**TrimBox** delimita el corte previsto y determina el tamaño final. **BleedBox** delimita el borde exterior del sangrado. **MediaBox** abarca la página completa del PDF y puede incluir marcas de corte y espacio más allá del sangrado. **CropBox** define el área que suele mostrar el visor de PDF. Si falta TrimBox o BleedBox, el PDF usa CropBox como valor predeterminado, o MediaBox si también falta CropBox. La herramienta indica cuándo se aplica un valor predeterminado para que puedas distinguir qué cuadros se definieron al exportar.

## Cómo interpretar el sangrado en cada borde

Un TrimBox de tamaño A4 (210 × 297 mm) centrado dentro de un BleedBox de 216 × 303 mm deja 3 mm de sangrado a cada lado. Si desplazas uno de los cuadros, los márgenes de cada lado cambian aunque el tamaño de ambos cuadros siga igual. Compara cada margen con el que pide tu imprenta. El esquema muestra los límites de los cuadros. Abre el PDF para comprobar que los fondos o las imágenes se extienden hasta la zona de sangrado donde el diseño deba llegar al borde del papel.

Si una página requiere cambios, ajusta el tamaño del documento o el sangrado en el archivo de origen. Vuelve a exportarlo con los cuadros de impresión y comprueba el nuevo PDF.

[Herramientas de producción de impresión de Adobe Acrobat](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
