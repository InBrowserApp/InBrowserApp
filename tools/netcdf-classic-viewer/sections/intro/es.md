## Abrir un archivo NetCDF Classic

Elige **Abrir archivo NetCDF** o arrastra un archivo `.nc` al visor. CDF-1 y CDF-2 son formatos habituales para datos científicos en cuadrícula, como los meteorológicos y oceanográficos. Usa **Probar un ejemplo** para explorar un pequeño conjunto de observaciones oceánicas. El visor lee la cabecera y breves vistas previas de los valores localmente en tu navegador.

## Consultar variables, dimensiones y atributos

En **Variables**, elige una variable para ver su tipo de datos, el orden de sus dimensiones, su forma y sus atributos. Las unidades y las descripciones suelen almacenarse como atributos. En **Dimensiones**, consulta la longitud de cada dimensión e identifica una dimensión sin límite, como un eje temporal que puede crecer al añadir observaciones. Abre **Atributos globales** para consultar información sobre todo el archivo, como su título, fuente y convenciones.

## Interpretar los valores almacenados

**Valores almacenados** muestra una muestra del inicio de una variable, en el orden del archivo. Los valores aparecen tal como están almacenados. En una variable empaquetada, sus atributos pueden describir cómo interpretar los números almacenados mediante `scale_factor`, `add_offset` y `_FillValue`. Este visor lee las codificaciones CDF-1 y CDF-2 de NetCDF Classic. NetCDF-4 y CDF-5 usan codificaciones diferentes.
