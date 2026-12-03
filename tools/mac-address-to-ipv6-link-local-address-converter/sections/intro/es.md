## ¿Qué es una dirección IPv6 de enlace local?

Los dispositivos de un mismo enlace de red usan direcciones IPv6 de enlace local para tareas como el descubrimiento de vecinos. Estas direcciones pertenecen al bloque `fe80::/10` y el tráfico queda dentro de ese enlace. Este convertidor obtiene una posible dirección de enlace local a partir de una MAC de 48 bits mediante el método EUI-64 modificado descrito en [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Cuándo usarlo

Elige **Una dirección** para consultar una correspondencia o **Por lotes** para convertir un inventario de dispositivos y llevar los resultados a una hoja de cálculo. Consulta los ajustes de red del dispositivo para conocer la dirección que usa. Puede tener una dirección asignada manualmente o usar otro identificador de interfaz, como los descritos en [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Cómo se forma la dirección con EUI-64

1. Normaliza la dirección MAC a 48 bits.
2. Invierte el bit `U/L` del primer byte.
3. Inserta `ff:fe` en el centro para crear un identificador de interfaz de 64 bits.
4. Coloca el identificador de interfaz después de `fe80::` para formar la dirección de enlace local.

### Formatos de entrada admitidos

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Conversión por lotes y exportación a CSV

Selecciona **Por lotes** y pega una dirección MAC por línea. Por ejemplo, `00:11:22:33:44:55` se convierte en `fe80::211:22ff:fe33:4455` y `AA-BB-CC-DD-EE-FF` se convierte en `fe80::a8bb:ccff:fedd:eeff`. Puedes combinar los formatos admitidos en la misma lista.

Cada resultado conserva el número de línea y la dirección MAC de origen, incluso si hay direcciones repetidas. Se omiten las líneas vacías y se marcan las que tienen errores para que puedas corregirlas. **Descargar CSV** exporta en orden las filas convertidas con los campos `line`, `mac_address` e `ipv6_link_local`. La conversión y la exportación se realizan en el navegador.

### Sufijo de interfaz opcional

Introduce una interfaz como `eth0` o `en0` cuando un comando local necesite un identificador de zona para elegir el enlace de red. El convertidor añade `%` y el nombre de la interfaz al resultado individual o a todos los del lote. Deja el campo vacío para obtener las direcciones IPv6 sin sufijo.
