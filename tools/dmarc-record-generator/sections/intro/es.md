## Genera un registro TXT de DMARC

Introduce el dominio que aparece en las direcciones del campo From de tus correos, elige una política y añade los buzones que recibirán los informes agregados. El generador construye el registro DNS a medida que editas los campos. Copia el nombre y el valor por separado en un registro TXT de tu proveedor de DNS. Para `example.com`, el nombre completo es `_dmarc.example.com`. Si tu proveedor añade el nombre de la zona, omite ese sufijo. Por ejemplo, el nombre relativo de `_dmarc.news.example.com` en la zona `example.com` es `_dmarc.news`. Si ya hay un registro DMARC publicado, actualízalo.

## Elige una política de DMARC

Empieza con `p=none` si necesitas identificar qué remitentes superan DMARC. Al indicar una dirección para informes agregados, se añade la etiqueta `rua`. Este registro solicita informes sin pedir que se ponga el correo en cuarentena ni se rechace.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Revisa los informes y comprueba que los remitentes legítimos superen DMARC con SPF o DKIM alineados. `p=quarantine` pide a los receptores que traten como sospechoso el correo que no lo supera. `p=reject` solicita que lo rechacen y suele ser adecuado para dominios con un control estricto del envío. Usa esta política solo cuando el correo legítimo lleve firmas DKIM alineadas. Los receptores aplican sus propias políticas de entrega. Usa la configuración avanzada para definir otra política para los subdominios o exigir una coincidencia exacta de dominio en la alineación de DKIM o SPF.

## Publica y verifica el registro

Guarda el registro TXT en tu proveedor de DNS y consulta el nombre completo cuando se haya propagado el cambio. Si tu proveedor impone un límite de 255 bytes por cadena, divide los valores más largos en varias cadenas entre comillas dentro del mismo registro TXT. Si una dirección para informes agregados pertenece al dominio de otra organización, es posible que ese dominio tenga que autorizar la recepción de informes. El generador crea el registro en tu navegador. La publicación, la verificación de DNS y la recepción de informes se gestionan con tus proveedores de DNS y correo. Consulta el [RFC 9989 sobre la política DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) y el [RFC 9990 sobre informes agregados](https://www.rfc-editor.org/rfc/rfc9990.html).
