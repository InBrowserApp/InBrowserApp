## Comprueba una cadena de certificados PEM

Abre un archivo con certificados PEM, como `fullchain.pem`, o pega los bloques de certificados. Coloca primero el certificado final, seguido de los certificados de las CA intermedias en orden de emisión. Si tienes el certificado raíz, puedes incluirlo al final. Elige **Comprobar cadena** para ver el emisor, las fechas de validez en UTC y el resultado de la verificación de firma de cada certificado.

## Detecta un emisor ausente o incorrecto

Cada certificado se comprueba con el siguiente del conjunto. Si el nombre del emisor no coincide, revisa el orden y comprueba si falta un certificado intermedio. Si los nombres coinciden y la firma no se verifica, es posible que tengas un emisor con el mismo nombre y con otra clave. El analizador también comprueba las restricciones básicas de CA del emisor, el uso de la clave para firmar certificados cuando está indicado y el límite de longitud de la ruta de certificación.

Los servidores TLS suelen enviar el certificado final y los intermedios. Si el emisor del último certificado no está en el conjunto, comprueba si se trata de un certificado intermedio que el servidor debería enviar o de una raíz en la que tus clientes ya confían. Una autofirma válida se verifica con la clave pública del propio certificado. La confianza en ese certificado depende de las anclas de confianza configuradas en el cliente.

## Interpreta la validez y la confianza

El período de validez se compara con la hora actual de tu dispositivo. Estas comprobaciones ayudan a diagnosticar el contenido del conjunto PEM. El almacén de confianza del cliente, el nombre de host, la finalidad del certificado, la información de revocación y las políticas adicionales de la ruta influyen en si una aplicación acepta la cadena. Los certificados permanecen en tu navegador. Consulta el [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) para conocer los perfiles de certificados y [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) para hacer comprobaciones con un almacén de confianza explícito.
