## Revisa los archivos de montaje de la PCB antes del pedido

Abre la lista de materiales de la PCB (BOM) y la lista de posicionamiento de componentes (CPL) correspondiente, también llamada archivo pick-and-place o de centroides. El comprobador cruza las referencias de los componentes, como `R1`, `C12` y `U3`. Señala las referencias que aparecen en un solo archivo, detecta duplicados en ambos y verifica que cada fila de posicionamiento tenga coordenadas X e Y numéricas.

Usa archivos exportados de la misma revisión de la placa y del mismo conjunto de componentes que vas a montar. El navegador lee los archivos localmente.

## Interpreta la comparación

- **Falta en la CPL** indica que hay un componente en la BOM sin una fila de posicionamiento. Comprueba si la huella quedó fuera de la exportación de posiciones o si cambió la referencia.
- **Falta en la BOM** indica que una posición carece de su entrada en la lista de materiales. Comprueba que ambos archivos correspondan a la misma revisión del diseño y a la misma variante de montaje.
- **Referencia duplicada** indica que una referencia se repite en un mismo archivo. Usa las filas indicadas para localizar la entrada repetida, incluso dentro de una fila agrupada de la BOM.
- **X/Y sin valor o no válidas** indica que una fila de posicionamiento tiene una coordenada vacía o ilegible. Las coordenadas cero y negativas son válidas si respetan el origen de posicionamiento de tu placa.

Un punto de prueba, una marca fiducial o un componente marcado como DNP (no montar) puede figurar en un solo archivo de forma intencionada. Usa el informe para decidir qué diferencias requieren una corrección. Comprueba la rotación, la cara de montaje y los números de pieza en tu editor de PCB o con tu servicio de montaje.

## Prepara la exportación de la BOM y las posiciones

Elige archivos CSV, TSV o XLSX. Para la CPL también puedes usar un archivo de posiciones de KiCad en formato de texto. Entre los encabezados habituales están `Designator`, `Reference` y `Ref` para las referencias, y `Mid X` / `Mid Y` o `PosX` / `PosY` para las coordenadas. Si abres un archivo XLSX, el comprobador usa la primera hoja que contiene las columnas requeridas.

Una celda de la BOM con `R1, R2, R3` cuenta como tres referencias. Carga la tabla de posicionamiento con una referencia por fila. Prueba los archivos de ejemplo para ver cómo aparecen en el informe una BOM agrupada, una posición repetida y una coordenada incompleta.

[Requisitos de JLCPCB para el archivo pick-and-place](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Documentación de exportación del editor de PCB de KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
