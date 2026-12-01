## Convertir GeoPackage a GeoJSON

Abre un archivo `.gpkg` y elige una capa vectorial o una tabla de atributos. La herramienta muestra las entidades espaciales en un mapa y prepara los datos seleccionados como una FeatureCollection de GeoJSON. Transforma las coordenadas compatibles de la capa a longitud y latitud en WGS 84. Los registros de las tablas de atributos se exportan como entidades con geometría nula.

## Convertir GeoJSON a GeoPackage

Abre un archivo `.geojson` o `.json` en WGS 84. Puedes usar una FeatureCollection, una sola Feature o una geometría independiente. La herramienta crea un GeoPackage con una capa vectorial que puedes abrir en un SIG de escritorio. El archivo incluye las geometrías, los atributos y la definición del sistema de coordenadas WGS 84.

## Cómo se guardan las coordenadas y los atributos

La conversión conserva la elevación cuando la geometría tiene una coordenada Z. La exportación a GeoJSON representa las coordenadas con longitud, latitud y, si está disponible, elevación. Los objetos y las matrices de los atributos de GeoJSON se guardan como texto JSON en el GeoPackage. Si un campo de GeoPackage contiene datos binarios, el GeoJSON los guarda como texto Base64. Los nombres de atributos reservados o en conflicto se ajustan para usarlos como nombres de columna en GeoPackage. Los identificadores originales de las entidades de GeoJSON se guardan en una columna aparte. En capas grandes, la vista previa puede mostrar solo una muestra. La descarga incluye toda la capa seleccionada.

## Convertir archivos sin subirlos

Las dos conversiones se ejecutan en el navegador. Prueba el ejemplo para explorar un GeoPackage con más de una capa o abre tu propio archivo y descarga el resultado.
