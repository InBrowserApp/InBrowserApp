## ¿Cuánto almacenamiento tendrá mi NAS?

Introduce el número de unidades activas y la capacidad indicada en cada una. Por ejemplo, cuatro unidades de 8 TB ofrecen **32 TB** de capacidad bruta. RAID 5 deja **24 TB** utilizables (unos **21,83 TiB**) y tolera el fallo de una unidad. RAID 6 y RAID 10 dejan **16 TB** cada uno, pero de estos dos niveles solo RAID 6 garantiza la supervivencia al fallo de dos unidades cualesquiera.

## Cómo utilizan la capacidad los niveles RAID

Para **N** unidades iguales de tamaño **S**, la eficiencia de almacenamiento es la capacidad utilizable dividida entre el total bruto **N × S**.

- **RAID 0** distribuye los datos entre las unidades. Se pueden usar los **N × S** completos, pero perder una unidad puede destruir el conjunto.
- **RAID 1** guarda los mismos datos en cada unidad. Esta calculadora supone un espejo múltiple: obtienes **S** y puedes perder hasta **N − 1** unidades. Algunas controladoras solo admiten espejos de dos unidades.
- **RAID 5** usa paridad distribuida equivalente a una unidad y deja **(N − 1) × S**. **RAID 6** usa doble paridad y deja **(N − 2) × S**.
- **RAID 10** distribuye los datos entre parejas en espejo y deja **N × S ÷ 2**. Perder ambas unidades de una pareja puede destruir el conjunto.

## ¿Por qué mi sistema muestra menos espacio?

Los fabricantes cuentan **1 TB** como un billón de bytes. Un **TiB** contiene **1.099.511.627.776 bytes**. Por eso, el mismo espacio se expresa con un número menor en TiB. Los metadatos del sistema de archivos, las particiones del sistema y las instantáneas pueden reducir aún más el espacio disponible.

Antes de comprar unidades, comprueba las configuraciones compatibles con tu dispositivo. Las unidades de distinto tamaño y los conjuntos híbridos propios de cada fabricante pueden dar otros resultados. RAID no sustituye una copia de seguridad independiente frente a borrados o ransomware. Usa la [calculadora de tiempo de transferencia](/tools/download-time-calculator/) para estimar cuánto tardaría una copia por red.
