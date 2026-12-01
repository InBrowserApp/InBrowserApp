## Compara dos especificaciones OpenAPI

Pega o abre la versión anterior en **Especificación base** y la más reciente en **Nueva especificación**. Después, selecciona **Comparar especificaciones**. Puedes combinar documentos OpenAPI en YAML y JSON. Si los pusiste en orden inverso, elige **Intercambiar versiones**. Los dos documentos se procesan en tu navegador.

## Revisa cada cambio en su contexto

Selecciona **Usar par de ejemplos** y compara los documentos. El ejemplo añade `POST /books` y modifica el esquema reutilizable `Book`. Filtra los cambios por **Añadidos**, **Eliminados** o **Modificados**, o busca el nombre de un endpoint o componente. Abre un resultado para comparar los valores uno al lado del otro.

## Interpreta las diferencias estructurales

La comparación ignora los espacios en blanco y el orden de las claves de los objetos. El orden de las listas sí se tiene en cuenta. Los cambios en descripciones o ejemplos se muestran junto a los cambios en el contrato de la API. Si se modifica un esquema compartido, el cambio aparece en **Componentes**. Revisa las operaciones que lo usan para evaluar el impacto en los clientes de la API.
