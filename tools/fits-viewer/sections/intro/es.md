## Abrir una imagen FITS

Selecciona **Abrir archivo FITS** o arrastra un archivo `.fits`, `.fit` o `.fts` al visor. FITS es un formato estándar para almacenar observaciones astronómicas. Un archivo puede contener varias unidades de cabecera y datos (HDU), como una imagen científica, una imagen de incertidumbre o una tabla. Selecciona **Probar un ejemplo** para abrir una observación del telescopio espacial Hubble. Tu propio archivo permanece en el navegador. [Ejemplo Hubble NICMOS de la NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Ajustar el rango de grises

**Rango automático** estima los puntos negro y blanco a partir de los percentiles 1 y 99 de los píxeles mostrados. Para un rango más amplio, selecciona **Rango completo**. Introduce tus propios valores de **Punto negro** y **Punto blanco** para destacar detalles en un rango más estrecho. Estos valores usan la escala de píxeles definida por `BSCALE` y `BZERO`, cuando están presentes. Con **Lineal**, cambios iguales en el valor de píxel producen pasos iguales de brillo. **Asinh** da más espacio a las estructuras débiles y comprime los valores más brillantes.

## Examinar una cabecera FITS o un cubo de imágenes

Elige una **HDU** para alternar entre los datos primarios y las extensiones. Abre **Cabecera FITS** para buscar detalles de la observación y metadatos como `OBJECT`, `EXPTIME`, `BUNIT` o palabras clave WCS. Usa **Plano de imagen** para recorrer un cubo tridimensional. La vista previa admite datos de imagen FITS sin comprimir de dos y tres dimensiones. Las imágenes grandes se muestrean para la vista previa. Las tablas y las HDU comprimidas por mosaicos se pueden examinar a través de sus cabeceras. [Estándar del formato FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
