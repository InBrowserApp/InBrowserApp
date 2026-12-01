## Cómo comprobar un Dockerfile

Pega el Dockerfile o selecciona **Abrir archivo**. Luego elige **Comprobar Dockerfile**. Selecciona un resultado para ir a su línea y columna. La opción **Cargar ejemplo** abre un Dockerfile con un error y una advertencia para que puedas probar la herramienta. La comprobación se ejecuta en tu navegador.

## Interpreta los errores y las advertencias

Los errores señalan problemas como la falta de una instrucción `FROM`, una instrucción no reconocida o argumentos no válidos. Por ejemplo, `COPY` necesita un origen y un destino. Las advertencias incluyen instrucciones obsoletas, como `MAINTAINER`, e instrucciones repetidas, como `CMD`. Conserva el `CMD` adecuado para cada etapa y usa `LABEL` para los metadatos de la imagen. Si hay una advertencia sobre una opción, comprueba en qué versión de la sintaxis de Dockerfile se admite. Los resultados muestran el diagnóstico original del analizador junto con la explicación en tu idioma.

## Comprueba un Dockerfile con varias etapas

Cada `FROM` inicia una etapa de compilación. Si usas `AS`, asigna un nombre único a cada etapa para que una referencia como `COPY --from=build` identifique la etapa correcta. El verificador analiza las instrucciones y sus argumentos en el texto proporcionado. Docker también puede resolver los contextos de compilación con nombre, las imágenes base y los archivos a los que se refieren las instrucciones. [Referencia de Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Comprueba el proyecto con Docker

Desde el directorio del proyecto, ejecuta `docker build --check .` para que BuildKit compruebe el Dockerfile con el contexto de compilación y la versión de sintaxis del proyecto. Si tu Dockerfile tiene otro nombre, usa `docker build --check -f Dockerfile.dev .`. Estas comprobaciones pueden detectar problemas que dependen del contexto, como un archivo de origen excluido por `.dockerignore`. [Comprobaciones de compilación de Docker](https://docs.docker.com/build/checks/)
