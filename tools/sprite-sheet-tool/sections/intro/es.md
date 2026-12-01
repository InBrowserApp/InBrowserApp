## Empaqueta sprites PNG en un atlas de texturas

Abre **Empaquetar sprites** y añade imágenes PNG estáticas por separado. Los sprites pueden tener tamaños distintos. La herramienta los coloca juntos a su escala original en píxeles y conserva la transparencia y la orientación. Ajusta **Separación entre sprites (px)** para dejar espacio entre los sprites vecinos y comprueba la vista previa y las dimensiones del atlas.

## Divide una hoja de sprites mediante cuadrícula o coordenadas

Abre **Dividir hoja** y elige un atlas PNG. Si todas las celdas tienen el mismo tamaño, usa **Cuadrícula** e indica el número de filas y columnas. Incluye la separación entre celdas o el margen exterior que ya tenga la imagen. Comprueba los contornos marcados antes de guardar. Para diseños irregulares, cambia a **JSON del atlas** y añade las coordenadas correspondientes, como las de un archivo generado por esta herramienta. El formato JSON Hash admitido describe sprites sin rotar ni recortar.

## Guarda el atlas o los PNG extraídos

Usa **Descargar atlas en ZIP** para obtener el atlas PNG y su JSON juntos. El JSON indica las coordenadas y dimensiones en píxeles para que un motor de juego compatible pueda localizar cada sprite por su nombre. **Descargar sprites en ZIP** guarda un PNG por marco, nombrado según el JSON o el orden de lectura de la cuadrícula. Estas herramientas trabajan con hojas de sprites estáticas y procesan los archivos en tu navegador.
