## Cómo verificar la firma PGP o GPG de un archivo

Elige el archivo descargado y después su **Firma separada**. Los archivos de firma suelen terminar en `.asc`, `.sig` o `.gpg`. En **Clave pública**, selecciona el archivo de clave pública del editor o pega su texto con armadura ASCII. Elige **Verificar firma**. El navegador procesa las tres entradas localmente.

## Encontrar la firma correspondiente al archivo

Una firma separada es un archivo OpenPGP independiente, como `release.tar.gz.asc` junto a `release.tar.gz`. Selecciona la misma versión y plataforma para ambos archivos. El comando GnuPG correspondiente es `gpg --verify release.tar.gz.asc release.tar.gz`. Las firmas en modo texto normalizan los saltos de línea durante la verificación. Usa la descarga original tal como se proporcionó.

## Comprobar el firmante y la huella de la clave pública

Una firma válida coincide con el archivo y una clave pública proporcionada. Compara la huella de la clave pública con la publicada en una fuente de confianza. Si no hay una clave pública coincidente, consigue la clave utilizada para firmar esa versión. Si la firma falla con la clave esperada, comprueba que el archivo descargado y la firma separada se correspondan.
