## Abrir un archivo HAR en Excel o Google Sheets

Abre el panel de red en las herramientas para desarrolladores del navegador. Recarga la página o repite la acción que quieras medir y exporta la grabación como archivo HAR. Usa la exportación sin datos sensibles si está disponible. Suelta aquí el archivo, revisa la vista previa y descarga el CSV en UTF-8. Al importarlo en una hoja de cálculo, elige la coma como separador.

Un HAR (HTTP Archive) almacena solicitudes de red como JSON anidado. Cada elemento de `log.entries` se convierte en una fila CSV en su orden original. Las solicitudes repetidas y las redirecciones permanecen separadas. Los límites son 20 MiB y 20000 solicitudes.

## Encontrar solicitudes lentas o grandes

Ordena `duration_ms` de mayor a menor para encontrar las solicitudes más lentas. Para comparar el tráfico, suma los valores disponibles de `transfer_bytes` por cada `host`. Por ejemplo, si una solicitud tardó 850 ms y `wait_ms` fue 700, la mayor parte del tiempo se dedicó a esperar el inicio de la respuesta.

- **Tiempos**. Las columnas de fases usan milisegundos. El tiempo TLS de `ssl_ms` está incluido en `connect_ms`. Sumarlos lo cuenta dos veces. Las solicitudes pueden solaparse, por lo que sumar sus duraciones puede sobreestimar el tiempo de carga.
- **Tamaño**. `body_bytes` mide el cuerpo de respuesta registrado y `content_bytes` su tamaño decodificado. `transfer_bytes` está disponible cuando el navegador registró `_transferSize`. Las mediciones ausentes y los valores negativos de marcador quedan vacíos. El cero permanece como cero.
- **Estado**. Un estado 0 indica que no se registró un estado de respuesta HTTP. Usa el [Analizador de red HAR](../har-analyzer/) para examinar una solicitud en la cascada.

## Qué omite el CSV

La exportación omite encabezados, cookies, cuerpos de solicitud y respuesta, credenciales de URL, cadenas de consulta y fragmentos. El host y la ruta solo se rellenan para URL HTTP y HTTPS válidas. Las rutas aún pueden contener nombres o identificadores de cuenta. Revisa el CSV antes de compartirlo. Un apóstrofo inicial protege el texto que una hoja de cálculo podría interpretar como fórmula.

Para compartir una grabación en formato HAR, usa el [Limpiador de archivos HAR](../har-sanitizer/). Para comparar dos cargas de página, usa [Comparar archivos HAR](../har-compare/).
