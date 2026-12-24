## Combina archivos JSON en orden

Elige dos o más archivos JSON UTF-8. Cada archivo debe contener un valor JSON completo. Muévelos hacia arriba o abajo para fijar el orden, o clasifícalos por nombre para situar `part2.json` antes de `part10.json`. Revisa la vista previa y copia el resultado o descarga `merged.json`. El procesamiento permanece en el navegador.

## Combina matrices y objetos anidados

Para páginas separadas de una respuesta de API, combinar `[1, 2]` y `[2, 3]` da `[1, 2, 2, 3]`. Se conservan el orden y los duplicados. Las matrices dentro de objetos siguen la misma regla.

En archivos de configuración, los objetos se combinan clave por clave. Al combinar `{"ui":{"theme":"light","size":12}}` con `{"ui":{"theme":"dark"}}` se mantiene `size` en 12 y se cambia `theme` a `"dark"`. Si los valores coincidentes no son dos matrices ni dos objetos, prevalece el posterior. Esto incluye `null`, que sustituye el valor anterior en lugar de eliminar la clave. Comprueba el número de sustituciones antes de descargar.

## Mantén cada documento separado

Elige **un elemento de matriz por archivo** para conservar cada valor raíz intacto, incluidas cadenas, números y tipos mixtos. Por ejemplo, `[1, 2]` y `[3]` se convierten en `[[1, 2], [3]]`. Los identificadores numéricos grandes conservan sus dígitos.

Para un archivo con un valor JSON por línea, usa primero el [conversor JSON y JSONL](/es/tools/json-jsonl-converter/). Para revisar cambios entre dos versiones, usa la [herramienta de comparación JSON](/es/tools/json-diff-path/).
