## ¿Cómo creo un diagrama de Sankey a partir de una hoja de cálculo?

Copia tres columnas sin encabezados de Excel o de Hojas de cálculo de Google y pégalas directamente. La primera columna indica el origen, la segunda el destino y la tercera la cantidad. Usa la misma unidad en todos los flujos, por ejemplo, euros al mes o kilovatios hora al año.

También puedes escribir `Sueldo [3200] Presupuesto` para asignar 3200 de «Sueldo» a «Presupuesto». Para unir varios flujos en un mismo nodo, escribe su nombre siempre igual, respetando las mayúsculas y minúsculas. Los flujos con el mismo origen y destino se suman.

## ¿Qué indica el ancho de un flujo?

Cuanto más ancha es la banda, mayor es la cantidad. En el ejemplo, «Sueldo» y «Empleo extra» aportan **4000** en total. A «Vivienda» se destinan 1600 y a «Ahorro» 800, por lo que la banda de «Vivienda» tiene el doble de ancho. Los otros 1600 se reparten entre «Día a día» y «Viajes».

La tabla resta las salidas de las entradas. Una diferencia positiva en un nodo intermedio indica que parte de lo que entra aún no tiene destino. Por ejemplo, si eliminas la fila de «Viajes», quedan **500** sin asignar en «Presupuesto». Comprueba si falta una fila o añade un destino para esa cantidad. Es normal que un origen solo tenga salidas y un destino final solo tenga entradas.

## ¿Por qué aparece un aviso de ciclo?

El diagrama muestra los flujos de izquierda a derecha. Si una ruta vuelve a un nodo anterior, se forma un ciclo. Si la misma cuenta aparece en distintos momentos, usa un nombre diferente para cada etapa, como «Saldo de enero» y «Saldo de febrero».

Comprueba las cantidades antes de exportar. Descarga un PNG para diapositivas o un SVG para imprimir el diagrama a distintos tamaños en un informe. Ambos archivos incluyen el diagrama completo, independientemente del zoom de la vista previa.
