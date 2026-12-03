## Cómo comparar dos carpetas en línea

Elige la copia de seguridad o la entrega anterior como **Carpeta de referencia** y la versión más reciente como **Carpeta actual**. Selecciona **Comparar carpetas** para revisar los archivos de ambas carpetas y sus subcarpetas. La comparación se realiza en el navegador y tus archivos permanecen en tu dispositivo.

## Cómo interpretar y exportar las diferencias

Los archivos **Añadidos** solo aparecen en la carpeta actual, mientras que los **Eliminados** solo aparecen en la de referencia. Los archivos **Modificados** tienen la misma ruta relativa y distinto contenido. Por ejemplo, si actualizas `reports/budget.xlsx`, se marcará como modificado aunque su tamaño siga siendo el mismo.

Filtra por tipo de cambio para revisar una lista más corta. **Descargar todos los cambios en CSV** incluye cada cambio con su ruta relativa y estado, incluso cuando hay un filtro activo. Abre el informe en una hoja de cálculo o adjúntalo a la lista de comprobación de una entrega.

## Qué comprueba la comparación

Las rutas distinguen entre mayúsculas y minúsculas y se calculan desde las carpetas seleccionadas. Por eso, las carpetas principales pueden tener nombres distintos. Los archivos con la misma ruta se comparan byte a byte. Las marcas de tiempo y las subcarpetas vacías no afectan al resultado. Si cambias el nombre de un archivo o lo mueves, aparecerá como eliminado en la ruta anterior y añadido en la nueva. Elige carpetas que contengan archivos. La comparación incluye los archivos a los que da acceso el selector de carpetas del navegador. Algunos navegadores omiten los enlaces simbólicos.
