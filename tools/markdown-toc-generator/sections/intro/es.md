## Cómo generar una tabla de contenido Markdown

Pega un README o abre un archivo Markdown local. La lista con enlaces se actualiza a medida que editas el documento. Copia la tabla de contenido y pégala cerca del principio del Markdown. Los encabezados H1 se omiten de forma predeterminada para dejar fuera el título del documento. Elige H3 como nivel máximo para obtener una lista más breve en documentos largos. Tu Markdown se queda en el navegador.

```markdown
- [Getting started](#getting-started)
  - [Install](#install)
  - [Configure](#configure)
- [FAQ](#faq)
```

## Cómo funcionan los enlaces a encabezados de GitHub

Las entradas usan el texto de los encabezados escritos con # o subrayados con signos de igual o guiones. Se omiten los encabezados que aparecen dentro de bloques de código delimitados. Los enlaces al estilo de GitHub conservan las letras no latinas y añaden sufijos numéricos a las anclas que se repiten. Si cambias los niveles incluidos, los enlaces siguen apuntando a las mismas secciones. Vuelve a generar la lista cuando cambies el nombre o el orden de los encabezados.
