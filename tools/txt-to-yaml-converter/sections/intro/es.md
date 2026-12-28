## Convertir una columna de texto en una lista YAML

Pega una columna de nombres, códigos de producto o datos de prueba, o abre un archivo TXT UTF-8. El modo predeterminado crea una secuencia YAML con una cadena por cada línea no vacía. Conserva el orden, los duplicados y los espacios de cada línea, incluidos los de ambos extremos.

Por ejemplo, pega estas tres líneas.

```text
001
true
North: blue
```

Un lector YAML verá tres cadenas, equivalentes a `["001", "true", "North: blue"]`. El convertidor añade comillas cuando hace falta para conservar los ceros iniciales, mantener `true` como texto y evitar que los dos puntos creen una clave. Puedes copiar el resultado en un archivo de configuración o descargarlo como `.yaml`.

## Mantener unido un mensaje o una plantilla

Elige la opción de una sola cadena para una plantilla de correo, notas de versión o un párrafo. Toda la entrada se convierte en un valor YAML. Las líneas vacías y el salto de línea final son significativos. En ambos modos, los finales de línea de Windows y de los Mac antiguos se normalizan a LF.

## ¿Qué ocurre si mi texto ya tiene claves?

Esta herramienta trata cada línea como datos. No deduce una estructura de configuración a partir de la puntuación. Para conservar las claves y los valores existentes, usa el [convertidor de JSON a YAML](/es/tools/json-to-yaml-converter/), el [convertidor de TOML a YAML](/es/tools/toml-to-yaml-converter/) o el [convertidor de .env](/es/tools/env-converter/).
