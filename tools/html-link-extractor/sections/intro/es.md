## Cómo extraer enlaces de HTML

Pega el código de un artículo, menú de navegación o plantilla de correo, o abre un archivo HTML UTF-8 de hasta 2 MiB. El extractor enumera los enlaces en orden, incluidos duplicados. Lee el marcado localmente sin cargar imágenes, ejecutar scripts ni abrir enlaces.

Usa **Copiar URL** para obtener un destino por línea. Elige **Descargar CSV** para revisar destinos, textos y valores `rel` en una hoja de cálculo. Los enlaces repetidos permiten comparar las etiquetas de un mismo destino.

## Convertir enlaces relativos en URL completas

Por ejemplo, pega este enlace e introduce `https://example.org/docs/start` como URL de la página original.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

El destino es `https://example.org/prices`, el texto del enlace es `Pricing` y la relación es `nofollow`. Si el primer `<base href>` del HTML es válido, tiene prioridad. Sin una dirección base, los enlaces relativos siguen siendo relativos.

## ¿Qué enlaces se incluyen?

El extractor lee valores `href` no vacíos de `<a>` y `<area>`. Incluye enlaces web, fragmentos, correo y teléfono. Omite otros esquemas como `javascript:` y `data:`. Los enlaces de imagen pueden usar texto alternativo. Las etiquetas proceden del código y pueden diferir de la página renderizada.

Los enlaces creados solo por scripts no aparecen en el HTML estático. Para texto plano o Markdown, usa [Extraer URL de un texto](/es/tools/url-extractor/). Para leer los párrafos que rodean los enlaces, usa [Conversor de HTML a texto](/es/tools/html-to-text-converter/).
