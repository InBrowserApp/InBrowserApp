## Aplanar JSON en rutas de claves

Pega una respuesta de API o abre un archivo UTF-8. **Aplanar** convierte los campos anidados en un solo objeto JSON. Por ejemplo, `{"user":{"name":"Maya"},"tags":["web","app"]}` se convierte en `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Esto facilita comparar campos entre respuestas o editar claves de traducción. Para colocar registros en columnas de una hoja de cálculo, usa el [conversor de JSON a CSV](/es/tools/json-to-csv-converter/).

## Reconstruir objetos y matrices

Elige **Reconstruir** para crear JSON anidado a partir de un objeto plano, o usa el resultado como entrada para invertir la conversión. Un punto separa las claves de objeto. Los índices de matriz empiezan en cero y van entre corchetes. Una matriz raíz usa rutas como `[0].name`. La ruta `items.0` indica una clave de objeto llamada `0`, mientras que `items[0]` indica un elemento de matriz.

Usa una clave entre comillas dentro de corchetes para un punto o corchete literal o un nombre vacío. Por ejemplo, la ruta `["a.b"]` representa una sola clave. En JSON hay que escapar las comillas, como en `{"[\"a.b\"]":1}`. La herramienta conserva números grandes, valores null, objetos vacíos y matrices vacías. Una matriz raíz vacía permanece `[]`.

## ¿Por qué puede fallar una conversión?

Cada valor plano debe ser escalar, un objeto vacío o una matriz vacía. Se rechazan claves duplicadas, índices ausentes y conflictos como `a` junto con `a.b` para evitar pérdida de datos. Usa el [formateador JSON](/es/tools/json-formatter/) para revisar la entrada. Todo el procesamiento permanece en el navegador. La entrada y la salida están limitadas a 1 MiB cada una, con hasta 64 niveles y 50.000 nodos.
