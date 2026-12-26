## Cómo quitar acentos de letras latinas

Pega una lista o un párrafo y copia el resultado. Por ejemplo, `Crème brûlée, São Paulo, Hà Nội` se convierte en `Creme brulee, Sao Paulo, Ha Noi`. Se conservan las mayúsculas, minúsculas, la puntuación y los saltos de línea. La conversión se realiza en tu navegador.

Esto puede ayudarte a cotejar nombres en hojas de cálculo o preparar términos de búsqueda para un sistema que ignora los acentos. Conserva la escritura original para mostrarla. Palabras distintas como `año` y `ano` pueden quedar idénticas, así que comprueba las coincidencias antes de fusionar registros.

## ¿Por qué algunas letras no cambian?

En Unicode, letras como `ø` y `ł` no se descomponen en una letra base y un acento. Activa las sustituciones adicionales para convertir `Łódź` en `Lodz` y `Straße` en `Strasse`. Esta opción usa las siguientes aproximaciones, incluidas sus formas mayúsculas cuando corresponde.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Estas sustituciones no garantizan una salida ASCII. Los demás sistemas de escritura y los emojis permanecen intactos. Para obtener un componente de URL en minúsculas con separadores, usa el [generador de slugs](../slug-generator/).

## Por qué dos acentos idénticos pueden almacenarse de forma diferente

La letra `é` puede ser un solo carácter o una `e` seguida de un acento agudo combinante. La herramienta usa la descomposición canónica de Unicode para separar los acentos de las letras latinas y eliminar las marcas en ambas representaciones. Para comparar los puntos de código sin perder los acentos, prueba el [normalizador Unicode](../unicode-normalizer/).
