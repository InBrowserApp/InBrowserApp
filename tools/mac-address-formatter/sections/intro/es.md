## Convertir direcciones MAC entre formatos

Pega una dirección MAC de 48 bits por línea. Puedes mezclar formatos entre líneas. Elige un formato de salida y cambia a minúsculas si lo necesitas. Copia la columna formateada en una hoja de cálculo o descarga un archivo de texto. La lista permanece en tu navegador.

Por ejemplo, una exportación de inventario de Windows puede mostrar `00-00-5E-00-53-AB`, mientras que un switch Cisco muestra la misma dirección como `0000.5e00.53ab`. Para comparar las dos listas, aplica el mismo formato a ambas y usa el [comparador de listas](../list-comparer/).

## Cuatro formas de escribir la misma dirección

- Los **dos puntos** separan seis bytes, como en `00:00:5E:00:53:AB`.
- Los **guiones** también separan bytes, como en `00-00-5E-00-53-AB`.
- Los **puntos Cisco** separan tres grupos de cuatro caracteres, como en `0000.5E00.53AB`.
- El **hexadecimal sin separadores** usa los 12 caracteres, como en `00005E0053AB`.

Cambiar los separadores o las mayúsculas y minúsculas conserva los 48 bits. Se conservan los ceros iniciales, los duplicados y el orden de las filas no vacías. Formatea las celdas de la hoja de cálculo como texto antes de pegar para evitar la conversión automática a números.

## ¿Por qué no es válida una línea?

Usa los dígitos `0–9` y las letras `A–F` o `a–f`. Comprueba si faltan ceros, hay separadores mezclados o columnas adicionales. Un prefijo de fabricante o un identificador de 64 bits no es una dirección completa de 48 bits. Selecciona la primera línea no válida para corregirla antes de exportar. Cada lote admite hasta 5.000 direcciones y 100.000 caracteres.

El formateador solo comprueba la sintaxis. No verifica la propiedad del dispositivo ni cambia la configuración de red. Para comprobar un prefijo registrado, usa la [consulta de direcciones MAC](../mac-address-lookup/).
