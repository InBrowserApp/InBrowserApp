## Probar expresiones XPath con XML

Pega el XML o abre un archivo UTF-8, introduce una expresión XPath y selecciona **Evaluar XPath**. El motor XPath 1.0 del navegador te permite probar un selector antes de incorporarlo a una integración, una prueba o un script. Tanto los datos de entrada como los resultados se quedan en tu navegador.

## Leer y usar el resultado

XPath puede seleccionar nodos o devolver una cadena de texto, un número o un valor booleano. Los elementos coincidentes se muestran como XML. De los atributos y nodos de texto se muestra solo su valor. Carga el ejemplo y usa `//ns:book/@id` para obtener los identificadores de los libros o `count(//ns:book)` para contarlos. Puedes copiar el resultado para utilizarlo en otro sitio.

## Consultar XML con espacios de nombres

Usa los prefijos declarados en el elemento raíz del XML o añade los tuyos en **Prefijos de espacios de nombres**. Por ejemplo, con `b=urn:books` puedes usar la consulta `//b:book`. Si la raíz declara un espacio de nombres predeterminado, la herramienta le asigna un prefijo libre como `ns` y lo muestra junto al resultado. Usa ese prefijo en los nombres de los elementos de tu expresión, aunque esos elementos no tengan prefijo en el XML original.
