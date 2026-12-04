## Exportar un NetLog de Chrome

Abre `chrome://net-export` en Chrome, elige **Start Logging to Disk** y reproduce el problema de red. Detén el registro para completar el archivo JSON. Abre aquí ese archivo o prueba el ejemplo para ver un error DNS, una conexión rechazada y un error HTTP. El visor lee la exportación en tu navegador.

## Encontrar fallos de DNS, conexión y solicitudes

Chrome asigna los eventos relacionados a una misma fuente. Filtra las **Fuentes** por **Solicitudes**, **DNS** o **Conexiones**, y busca una URL, un host o un nombre de error. Activa **Solo fallos** para encontrar fuentes con errores de red de Chrome o respuestas HTTP con estado 4xx o 5xx. Los nombres de error de Chrome proceden de la exportación cuando están disponibles.

## Seguir los eventos de una fuente

Abre una fuente para leer sus eventos en orden de captura. Los tiempos se muestran en milisegundos desde el inicio del registro. Despliega **Parámetros** para examinar los campos registrados o sigue una fuente relacionada cuando Chrome haya registrado un enlace. El visor acepta exportaciones JSON completas de NetLog de hasta 100 MiB. El modo de registro predeterminado de Chrome basta para la mayoría de las comprobaciones de DNS y conexión.
