## Cómo añadir una fecha a las fotos

Elige una o varias fotos estáticas JPEG, PNG o WebP. La vista previa usa la fecha original de captura de cada foto cuando está disponible. Elige una esquina, tamaño y color del texto, y decide si incluir la hora. Cambia entre fotos para comprobar que la marca deje visibles los rostros y detalles importantes.

Descarga la foto seleccionada o todo el lote en ZIP. Por ejemplo, si un viaje dura tres días, conserva la fecha de cámara de cada foto y aplica el mismo estilo a todas. Para escaneos de un mismo evento, introduce una fecha y aplícala al lote.

## ¿De dónde viene la fecha?

La herramienta lee el campo EXIF `DateTimeOriginal`. Una lectura de cámara `2024:06:15 18:30:12` puede mostrarse como **2024-06-15 18:30**. La hora permanece en el reloj de la cámara, aunque el navegador esté en otra zona horaria. Si el reloj de la cámara era incorrecto, edita la fecha o la hora antes de exportar.

Las aplicaciones de mensajería y las capturas de pantalla suelen omitir la fecha de captura. La fecha de modificación puede ser simplemente el día de copia, por lo que la herramienta deja vacías las fechas ausentes. Usa el [visor EXIF](/es/tools/exif-viewer/) para examinar los metadatos originales.

## ¿Qué cambia en la copia descargada?

La marca pasa a formar parte de los píxeles. El original no cambia. La copia conserva las dimensiones y orientación mostradas. Las fotos JPEG se recodifican como JPEG, lo que puede reducir ligeramente la calidad. Las entradas PNG y WebP producen copias PNG que conservan la transparencia. Los metadatos originales no se copian. Para un nombre, aviso de derechos o logotipo, usa la [herramienta de marca de agua](/es/tools/image-watermark/).
