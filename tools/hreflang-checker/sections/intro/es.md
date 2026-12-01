## Comprueba HTML o un mapa del sitio XML

Pega el elemento head de HTML de la página o abre un archivo HTML local para revisar sus enlaces alternativos. Introduce la URL publicada de la página si el HTML no contiene una URL canónica absoluta. Elige **Mapa del sitio XML** para comprobar las anotaciones `xhtml:link` en un mapa del sitio. El verificador procesa en tu navegador el código que proporcionas.

## Revisa los códigos de idioma y las URLs alternativas

Usa un idioma admitido, como `en`, junto con un código opcional de sistema de escritura o región, como en `zh-Hans` o `en-GB`. Usa `x-default` si quieres indicar una página alternativa predeterminada. Cada enlace alternativo necesita una URL absoluta. Si se repite un código de idioma en la misma página, puede quedar ambiguo qué versión debe usarse.

## Verifica los enlaces a la propia página y los enlaces de retorno

Una página con hreflang debe incluir un enlace a sí misma. Si el mapa del sitio contiene una página alternativa, el verificador puede comprobar si esta enlaza de vuelta a la página de origen. **Enlace de retorno sin verificar** indica que el código proporcionado no basta para comprobar ese enlace. Incluye ambas páginas en un mismo mapa del sitio para compararlas en una sola comprobación.

## Revisa los resultados antes de publicar

Empieza por las páginas que tienen problemas. Corrige el código HTML o el mapa del sitio y vuelve a comprobar el marcado actualizado. Verifica que cada enlace alternativo apunte a la versión publicada en el idioma previsto. [Guía del Centro de la Búsqueda de Google sobre versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions)
