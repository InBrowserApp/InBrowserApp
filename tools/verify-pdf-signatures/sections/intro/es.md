## Cómo verificar las firmas digitales de un PDF

Elige un PDF que hayas recibido, como un contrato, una factura o un informe. La comprobación comienza automáticamente y muestra un resultado por cada firma digital o marca de tiempo del documento. El PDF se queda en tu navegador. Usa **Probar con un PDF firmado** para ver cómo aparece en los resultados una firma basada en un certificado.

## Cómo interpretar el resultado de integridad

**Contenido firmado íntegro** significa que la firma criptográfica coincide con el PDF actual. El resultado **Cambios posteriores a la firma** indica que la firma coincide con una versión firmada anterior y que el archivo contiene datos añadidos después. Otra firma, una modificación de un formulario o datos de validación adicionales pueden dar lugar a una versión posterior. Si el documento se ha firmado varias veces, revisa el resultado de cada firma.

**La firma no coincide** significa que los bytes firmados o los datos de la firma no superaron la comprobación de integridad. Hay resultados específicos para las firmas incompatibles y para aquellas que no se pueden comprobar por falta de datos. Si ves **No se encontraron firmas digitales**, el PDF aún puede contener una imagen de una firma o un campo de firma vacío.

## Cómo consultar el certificado y su huella

Abre **Detalles de la firma** para consultar el titular del certificado, su emisor, las fechas de validez y la huella SHA-256 cuando estén disponibles. Estos datos proceden del certificado incluido en el archivo firmado. Puedes comparar la huella con la de un certificado obtenido de una fuente de confianza. Para confirmar la identidad del titular y el estado de revocación, sigue el procedimiento de verificación de certificados de tu organización. La hora de firma registrada en el PDF puede proceder del reloj del firmante.

## Qué formatos de firma PDF se pueden comprobar

La herramienta comprueba firmas CMS o PKCS#7 con contenido separado, firmas PAdES con `ETSI.CAdES.detached` y marcas de tiempo del documento según RFC 3161. Una marca de tiempo vincula una versión del PDF con la hora registrada por un servicio de sellado de tiempo. La confianza y el estado de revocación del certificado requieren una verificación aparte.
