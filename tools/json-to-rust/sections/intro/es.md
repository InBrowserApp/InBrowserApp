## Generar structs Rust desde JSON

Pega una respuesta de API o abre un archivo JSON UTF-8. Elige un nombre de tipo raíz y copia el código Rust o descarga un archivo `.rs`. El generador funciona localmente. Los valores de ejemplo no aparecen en el código, pero se incluyen las claves originales.

Para `{"userId":42,"active":true}`, el struct tiene campos `user_id: i64` y `active: bool`. El atributo `#[serde(rename = "userId")]` conserva la clave JSON. Los objetos anidados reciben sus propios structs.

## Deserializar una respuesta con Serde

En tu proyecto Cargo, ejecuta `cargo add serde --features derive` y `cargo add serde_json`. Con el nombre raíz predeterminado, usa `serde_json::from_str::<Response>(text)` para analizar una cadena JSON. Gestiona el `Result` devuelto en tu aplicación.

Para una matriz de nivel superior, `Response` es un alias de tipo para `Vec`. En `[{"id":1,"name":"Ada"},{"id":2}]`, el segundo elemento omite el nombre. El campo pasa a ser `Option<String>`. Los valores ausentes y null se deserializan como `None`, que se serializa como `null` por defecto.

## Revisar los tipos inferidos

Los enteros usan `i64` o `u64` cuando es posible. Los valores de punto flotante usan `f64`, que puede redondear decimales. Los tipos mixtos, matrices vacías y campos vistos solo como null pueden necesitar `serde_json::Value`. Los números muy grandes pueden perder precisión o superar el rango del analizador. Comprueba más muestras antes de confiar en los tipos generados. Si el JSON no se analiza, examínalo con el [formateador JSON](../json-formatter/).
