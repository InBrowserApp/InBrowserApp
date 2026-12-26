## Convertir JSON en un array asociativo PHP

Pega un objeto o array JSON, o abre un archivo JSON UTF-8. La conversión se ejecuta en tu navegador. **Copiar array** proporciona una expresión para pegar tras una asignación como `$data =`. Añade un punto y coma para terminar la sentencia. El código generado contiene los valores reales; comprueba si hay datos privados antes de compartirlo.

Por ejemplo, `{"id":"007","roles":["editor"],"active":true}` genera este array PHP.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Cargar un archivo de configuración o datos de prueba

Elige **Descargar .php** para guardar `data.php`. El archivo comienza con `<?php` y devuelve el array. Revísalo, colócalo junto a tu script y cárgalo con `$data = require __DIR__ . '/data.php';`. Para una respuesta de API en directo, decodifica el JSON en tiempo de ejecución con `json_decode($json, true)`.

## Cómo maneja PHP las claves y los números

Los objetos JSON se convierten en arrays asociativos y las listas usan índices desde cero. Tanto `{}` como `[]` se convierten en `[]`. PHP convierte una clave como `"8"` en el entero `8`, pero conserva `"08"` como cadena. Al volver a codificar el resultado en JSON, un objeto con claves enteras consecutivas puede convertirse en una lista.

La salida está dirigida a PHP 7 o posterior de 64 bits. Los identificadores entre comillas conservan los ceros iniciales. Los valores decimales y exponenciales usan coma flotante y pueden redondearse. Los signos de dólar, comillas y barras invertidas se escapan dentro de las cadenas. Inspecciona la entrada con el [formateador JSON](../json-formatter/) o [convierte JSON en sentencias SQL INSERT](../json-to-sql-insert-converter/) para datos de prueba.
