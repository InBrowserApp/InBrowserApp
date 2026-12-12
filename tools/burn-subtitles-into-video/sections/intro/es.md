## Cómo incrustar un archivo SRT o WebVTT en un vídeo

Elige un vídeo MP4 o WebM y el archivo `.srt` o `.vtt` correspondiente. Selecciona **Ir al primer subtítulo** para comprobar el texto y después reproduce la vista previa o desplázate por ella para verificar la sincronización. Ajusta **Tamaño del texto** y **Posición**. Selecciona **Incrustar subtítulos en el vídeo**, espera a que termine la exportación y descarga el nuevo archivo. Los archivos originales no se modifican.

Por ejemplo, un subtítulo que empieza en `00:00:02,000` y termina en `00:00:05,000` aparece a los dos segundos y desaparece a los cinco. Si el nombre de la persona que habla ya aparece en la parte inferior de la imagen, elige **Arriba** para que siga visible.

## ¿Subtítulos incrustados o una pista independiente?

Los subtítulos incrustados pasan a formar parte de la imagen. Siguen visibles si una plataforma social elimina las pistas de subtítulos o si alguien ve el vídeo sin sonido. Quienes lo vean no podrán desactivarlos, cambiar de idioma ni ajustar su tamaño. Conserva el vídeo y el archivo de subtítulos originales por si necesitas otra versión más adelante.

Si aún necesitas transcribir lo que se dice o quieres subtítulos que se puedan activar y desactivar, usa el [Generador de subtítulos para vídeos](../video-subtitle-generator/). Para otros formatos, usa el [Conversor de subtítulos](../subtitle-converter/). Si los subtítulos se desincronizan gradualmente, corrígelos con [Sincronizar subtítulos](../subtitle-drift-fixer/) antes de exportar.

## Representación del texto, sonido y calidad de vídeo

La vista previa y la exportación usan el mismo texto blanco sobre fondo oscuro. Las líneas largas se ajustan y los subtítulos superpuestos aparecen juntos. La herramienta usa el texto y los tiempos del archivo de subtítulos. Se omiten las fuentes, los colores, las animaciones y las instrucciones de posición personalizados. Los caracteres disponibles dependen de las fuentes de tu dispositivo.

La exportación vuelve a codificar la imagen y conserva el audio en el mismo formato contenedor, MP4 o WebM. El tamaño del archivo y la calidad de imagen pueden cambiar. El procesamiento se realiza localmente y depende de los códecs compatibles con el navegador y de la memoria disponible. Mantén esta pestaña abierta hasta que la descarga esté lista.
