## Cifrar un archivo en formato age

Abre **Cifrar** y elige un archivo. Selecciona **Frase de contraseña** para protegerlo con una frase que puedas recordar, o usa **Claves públicas de destinatarios** para cifrarlo para alguien con una clave age. Introduce un destinatario por línea o elige un archivo de destinatarios. Cada destinatario indicado puede descifrar el archivo `.age` resultante con su propia clave privada. Después, elige **Descargar archivo**.

## Descifrar un archivo age en el navegador

Abre **Descifrar** y elige un archivo age binario o con armadura ASCII. Introduce la frase original o selecciona **Clave privada** e introduce la clave o elige su archivo de identidad. El navegador comprueba el archivo cifrado antes de ofrecer el resultado. Como age guarda el contenido del archivo, se sugiere un nombre descifrado basado en el archivo elegido.

## Usar los mismos archivos con la línea de comandos de age

La herramienta admite claves públicas nativas `age1` e híbridas `age1pq1` y sus claves privadas correspondientes. Por ejemplo, `age -p -o report.pdf.age report.pdf` crea un archivo cifrado con frase de contraseña y `age -d -i key.txt -o report.pdf report.pdf.age` abre un archivo cifrado para destinatarios. Los archivos con factor de trabajo de frase de contraseña superior a 18 requieren la línea de comandos de age. El navegador procesa el archivo y las credenciales localmente.
