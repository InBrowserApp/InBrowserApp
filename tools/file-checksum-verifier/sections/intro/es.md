## Cómo verificar la suma de un archivo

Elige el instalador, la imagen ISO, el archivo comprimido o la copia de seguridad que quieras comprobar. Copia la suma de la página de publicación o del archivo de sumas, pégala en **Suma de comprobación publicada** y selecciona **Verificar suma**. La herramienta detecta el algoritmo y compara la suma con los bytes del archivo. Lee el archivo en tu dispositivo sin subirlo.

## ¿Qué formatos puedo pegar?

Se aceptan valores hexadecimales MD5, SHA-1, SHA-256, SHA-384 y SHA-512, en mayúsculas o minúsculas. También puedes pegar una línea como `SHA256 (release.zip) = …` o el resumen y nombre de archivo de `sha256sum`. Si pegas una lista como `SHA256SUMS`, se busca la entrada para el nombre del archivo elegido. Si cambiaste el nombre de la descarga, pega su línea original por separado.

## ¿Qué significa que coincidan las sumas?

La coincidencia confirma que el archivo produce el mismo resumen que la referencia introducida. Para verificar descargas, obtén la referencia del editor y prefiere SHA-256 o superior cuando esté disponible. MD5 y SHA-1 sirven para comprobar archivos antiguos con registros existentes. Si el editor firma las sumas, verifica la firma para confirmar el origen de la referencia. La [guía de verificación de Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) explica cómo se complementan ambas comprobaciones.

## ¿Por qué no coinciden las sumas?

Comprueba que la referencia corresponda a la misma versión, sistema operativo y arquitectura. Compara el archivo tal como se descargó, antes de extraerlo o modificarlo. Si la referencia es correcta, descarga de nuevo el archivo del editor y repite la comprobación. Si sigue sin coincidir, los bytes descargados siguen siendo distintos de la referencia.
