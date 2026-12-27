## Cómo extraer fuentes de un PDF

Elige un PDF para encontrar programas de fuentes incrustados en los recursos de página y formularios anidados. Descarga un archivo o guarda varios juntos en un ZIP. La herramienta lee el PDF localmente sin instalar ni renderizar sus fuentes. Extrae o reutiliza una fuente solo si su licencia y tus permisos lo permiten.

Por ejemplo, dos páginas pueden hacer referencia a la misma fuente incrustada. Obtendrás un archivo para ese flujo compartido. Los flujos separados con el mismo nombre de fuente reciben nombres numerados distintos para que no se sobrescriban en el ZIP.

## ¿Qué significa un prefijo de subconjunto?

Un nombre como `ABCDEF+ExampleSans` indica que puede haber un subconjunto. Es posible que al exportar solo se guardaran los glifos necesarios para mostrar el documento. Extraer esos datos no recupera las letras ausentes ni reconstruye la asignación original de caracteres. Incluso un archivo sin prefijo puede estar incompleto.

- Los archivos **TrueType y OpenType** usan `.ttf` o `.otf`. Un PDF puede omitir tablas necesarias para aplicaciones de escritorio. Examina un archivo de confianza con el [visor de archivos de fuentes](../font-file-viewer/).
- Los programas **CFF y Type 1** se guardan como datos sin procesar `.cff` y `.type1` para herramientas especializadas. No se convierten a OpenType ni se empaquetan como archivos PFB.

## ¿Por qué faltan algunas fuentes?

Un PDF puede hacer referencia a fuentes del dispositivo del lector, dibujar letras como trazados o contener un escaneo. Las fuentes Type 3 definen glifos mediante comandos de dibujo PDF y no tienen un archivo de fuente independiente. Comprueba las referencias de página y la incrustación con el [comprobador de fuentes PDF](../pdf-font-checker/). Para copiar palabras, usa el [extractor de texto PDF](../pdf-text-extractor/).

El extractor admite flujos de fuentes sin comprimir y comprimidos con Flate. Omite codificaciones no compatibles y no abre PDF cifrados. Los límites son 32 MiB por PDF, 2.000 páginas, 200 flujos de fuentes distintos y 64 MiB de datos de fuentes descodificados en total.
