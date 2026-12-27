## Convertir JSON en un dict o una lista de Python

Pega un objeto o array JSON, o abre un archivo JSON UTF-8. El conversor se ejecuta localmente en tu navegador. Copia la expresión en un notebook, un conjunto de datos de prueba o un script. La descarga crea `data.py` con el mismo valor asignado a la variable `data`. Revisa el contenido antes de compartir el archivo, ya que contiene los datos originales.

Por ejemplo, `{"id":"007","active":true,"tags":[null,"false"]}` se convierte en este diccionario de Python.

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

Los objetos JSON se convierten en diccionarios y los arrays en listas. El conversor conserva el orden de las claves, los objetos vacíos y las listas vacías. Cambia `true`, `false` y `null` por `True`, `False` y `None` solo cuando son valores fuera de cadenas. Una clave como `"12"` sigue siendo una cadena.

## Cuándo usar json.loads en su lugar

Para una respuesta de API que cambia durante la ejecución, usa `json.loads(text)` después de `import json`. Para un archivo abierto, usa `json.load(file)`. Un literal de Python es útil para un ejemplo fijo que puedes editar sin analizar JSON cada vez. Para modelos tipados y validación, usa [JSON a Pydantic](../json-to-pydantic/).

## Números grandes y entradas no válidas

Los dígitos de los enteros se copian directamente. Un ID como `9007199254740993` conserva su valor exacto. El conversor limita los literales enteros a 4.300 dígitos, según el límite predeterminado de conversión decimal de Python. Los números con punto decimal o exponente se convierten en float de Python y pueden redondearse. Escribe entre comillas los identificadores con ceros iniciales.

Se rechazan las claves duplicadas de objetos para evitar perder valores. Elimina comentarios y comas finales, y usa comillas dobles alrededor de las claves. Puedes examinar entradas mal formadas con [JSON Repair](../json-repair/). El conversor acepta hasta 256 KiB, 32 contenedores anidados y 20.000 miembros de objetos y elementos de arrays en total.
