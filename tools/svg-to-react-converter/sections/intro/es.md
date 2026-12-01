## Convierte código SVG en un componente React

Pega código SVG de una herramienta de diseño o abre un archivo `.svg`. Prueba el ejemplo para ver cómo quedan en React un degradado y un trazado con contorno. El conversor conserva el `viewBox`, las formas y las definiciones del SVG, como degradados, máscaras y trazados de recorte. Usa los nombres de atributos de React, como `className`, `strokeWidth` y `fillRule`, y convierte las declaraciones CSS en línea en un objeto `style`.

## Elige JSX o TSX y usa el componente

Ponle un nombre al componente, por ejemplo `ArrowIcon`. Elige JSX para JavaScript o TSX para TypeScript con props SVG tipadas. Copia el código o descárgalo como archivo `.jsx` o `.tsx`. El componente es la exportación predeterminada. Impórtalo en tu proyecto React y pasa props como `className`, `width`, `height` o `aria-label` al SVG raíz. El código usa la transformación moderna de JSX.

## Revisa los estilos y las referencias del SVG

La conversión se realiza en tu navegador. La vista previa muestra el SVG como imagen, por lo que puede omitir fuentes e imágenes externas. El componente excluye los scripts, los manejadores de eventos en línea, los metadatos del editor y el HTML incrustado en `foreignObject`. Los identificadores locales y los selectores CSS se conservan tal como están. Si varios SVG de una página comparten identificadores o selectores, o si renderizas varias instancias de un componente con identificadores, usa nombres únicos para evitar conflictos.
