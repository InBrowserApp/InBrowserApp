## Extrae adjuntos de correos guardados

Abre un correo EML, EMLX o MSG para ver sus archivos incrustados. Descarga un adjunto individual o selecciona varios archivos y crea un ZIP. Todo permanece en tu navegador; no se sube nada ni se carga contenido remoto.

## Elige los archivos que necesitas

Los adjuntos normales, los recursos insertados en el mensaje y los correos adjuntos tienen etiquetas distintas. Los recursos insertados inicialmente no están seleccionados, pero puedes incluirlos. Los adjuntos vacíos se conservan como archivos vacíos válidos. Los nombres de descarga ajustados evitan nombres no seguros y coincidencias, mientras que los nombres originales siguen visibles.

Los correos RFC 822 adjuntos se descargan como archivos EML. Los mensajes de Outlook adjuntos se guardan como archivos MSG independientes. Los adjuntos se descargan como archivos; esta herramienta no previsualiza ni ejecuta su contenido.

## Exporta adjuntos de un archivo MBOX

Abre un archivo `.mbox` de Gmail (Google Takeout), Thunderbird o Apple Mail. Si la descarga es un ZIP, extrae primero el MBOX. La herramienta lee todo el buzón y guarda los adjuntos de cada mensaje en su propia carpeta dentro del ZIP. El nombre de la carpeta incluye la posición y el asunto del mensaje para distinguir los archivos con el mismo nombre en mensajes distintos.

El ZIP incluye los adjuntos normales y los correos adjuntos. Los recursos insertados, como las imágenes de las firmas, se quedan en el mensaje original. El resultado indica cuántos correos se omitieron porque no se pudieron leer por completo. Si quieres revisar mensajes concretos antes de exportar, abre el archivo en el [Visor MBOX](../mbox-viewer/).

## Correos compatibles y límites

Usa un correo completo y sin cifrar con sus adjuntos incrustados. No se pueden extraer recursos separados de Apple Mail, archivos vinculados externamente, mensajes incompletos ni adjuntos ilegibles. Un cuerpo de correo ilegible no impide la extracción si sus adjuntos se pueden leer. No se verifican la identidad del remitente, la entrega ni las firmas digitales.

La memoria del navegador y los formatos compatibles determinan qué se puede procesar; no hay un límite fijo de tamaño de archivo ni de cantidad de adjuntos. Para leer el mensaje, usa el [Visor de correo electrónico](/tools/email-viewer/). Para guardar el cuerpo del mensaje, usa el [Convertidor de correo electrónico a HTML / texto](/tools/email-content-export/).
