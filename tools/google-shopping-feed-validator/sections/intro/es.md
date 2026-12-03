## Comprueba tu feed de Google Shopping antes de subirlo

Abre un archivo de productos de Google Merchant Center o pega su contenido. La herramienta lee texto separado por tabulaciones y XML RSS o Atom de Google. También puedes comprobar datos CSV antes de guardarlos como archivo separado por tabulaciones para Merchant Center. Selecciona **Probar ejemplo** para ver cómo aparecen los atributos ausentes y los enlaces incorrectos. El archivo se procesa en tu navegador.

## Corrige campos, precios, disponibilidad y enlaces

Cada producto necesita su propio `id` y atributos básicos, como título, descripción, enlace de producto, enlace de imagen, precio y disponibilidad. Usa los nombres de atributos en inglés y guiones bajos en nombres como `image_link`. El informe identifica la fila de la hoja de cálculo o el artículo XML y muestra el ID de producto cuando está presente.

Escribe los precios como `19.99 USD`, con un punto decimal y un código de moneda de tres letras. Para la disponibilidad, usa `in_stock`, `out_of_stock`, `preorder` o `backorder`. Añade `availability_date` a los artículos en preventa o pendientes de reposición. Usa enlaces HTTP o HTTPS completos y codifica los espacios de las URL como `%20`.

## Vuelve a comprobar el feed corregido

Edita el archivo original, vuelve a abrirlo o pega los datos actualizados y selecciona **Comprobar feed**. En archivos de texto, la fila 1 es el encabezado. Los artículos XML se numeran según el orden de los productos en el archivo.

Estas comprobaciones revisan el contenido del feed y la sintaxis de los enlaces. Merchant Center también compara el feed con las páginas de producto y aplica reglas para tu mercado, categoría y cuenta. Consulta la [especificación de datos de producto de Google](https://support.google.com/merchants/answer/7052112?hl=en) para conocer esos requisitos y otros atributos.
