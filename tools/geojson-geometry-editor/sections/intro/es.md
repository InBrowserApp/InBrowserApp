## Cómo editar GeoJSON en el mapa

Abre un archivo GeoJSON o JSON y selecciona una entidad. Para mover un vértice, arrastra su marcador en el mapa o introduce su longitud y latitud. Selecciona una parte o un anillo para editar una geometría multiparte o un hueco de un polígono. Puedes insertar un vértice entre dos vértices vecinos o eliminarlo si la geometría conserva suficientes vértices para seguir siendo válida. Puedes deshacer y rehacer las ediciones que ya hayas aplicado.

## Cómo dibujar un punto, una línea o un polígono

Empieza con un mapa vacío o añade una entidad al archivo actual. Elige la forma y haz clic en el mapa para colocar sus vértices. Una línea necesita al menos dos vértices y un polígono, al menos tres. Pulsa «Terminar dibujo» para guardar la forma. El anillo del polígono se cierra automáticamente.

## Qué conserva el GeoJSON exportado

Pulsa «Descargar GeoJSON» para guardar una FeatureCollection. Cada entidad conserva su identificador y sus atributos junto a la geometría. Al mover un vértice se conservan otros valores de coordenadas, como la elevación. Las coordenadas WGS 84 se guardan en el orden longitud y latitud. Abre el resultado en un SIG o una aplicación de mapas. El archivo, el mapa y la edición se quedan en tu navegador.
