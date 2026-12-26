## Corregir rutas después de mover la biblioteca

Una lista M3U contiene ubicaciones de archivos. Al copiar la lista y los medios a otro dispositivo, puede que apunte a una unidad o carpeta que ya no existe. Abre la lista aquí, elige el separador del nuevo reproductor y revisa las rutas modificadas antes de guardar el archivo `.m3u8` en UTF-8. Conserva el original hasta probar la nueva copia.

Por ejemplo, una lista de Windows contiene `D:\Audio\Field\Rain.flac`. Indica `D:\Audio` como carpeta original, `/mnt/audio` como carpeta nueva y `/` como separador. La nueva entrada es `/mnt/audio/Field/Rain.flac`. Una entrada en `D:\AudioBooks` no cambia porque el nombre de la carpeta debe coincidir por completo.

## Hacer portátil una lista M3U

Para guardar la lista en la carpeta principal de la biblioteca, introduce solo la carpeta original. Con barras inclinadas, el ejemplo pasa a ser `./Field/Rain.flac`. Guarda la lista junto a la carpeta `Field`. Ahora puedes mover todo el árbol de carpetas junto si el reproductor resuelve las rutas relativas desde la ubicación de la lista.

Si ambos campos de carpeta están vacíos, el conversor cambia los separadores de todas las rutas locales. Cambiar las barras no asigna por sí solo una letra de unidad de Windows a un punto de montaje de Linux. La comparación de carpetas distingue mayúsculas y minúsculas y considera ambos tipos de barra como separadores. No resuelve `..` ni comprueba si los archivos existen.

## ¿Qué se conserva en el archivo?

El conversor conserva comentarios, información de pista `#EXTINF`, líneas vacías, duplicados y orden de las entradas. Las URL, incluidas las direcciones `file://`, no cambian. Se excluyen los manifiestos de transmisión HLS. No se copian, reproducen ni obtienen pistas.

Si un archivo M3U antiguo usa un juego de caracteres heredado, guárdalo primero en UTF-8 con el [conversor de codificación de texto](/es/tools/text-encoding-converter/). Para comprobar la nueva estructura, compara el resultado con las rutas relativas del [generador de listas de archivos](/es/tools/file-list-generator/).
