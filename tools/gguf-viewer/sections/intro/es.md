## Cómo abrir un archivo GGUF en línea

Selecciona un archivo local `.gguf`, suéltalo en el visor o prueba el ejemplo. El visor lee las cabeceras de GGUF v2 y v3 y muestra la arquitectura declarada, el tipo de archivo y el número de elementos de los tensores. El navegador lee pequeñas partes del archivo, por lo que puedes inspeccionar el modelo sin cargar sus pesos en memoria.

## Comprobar la cuantización y las dimensiones de los tensores

Busca por nombre en la pestaña **Tensores**. Cada fila muestra las dimensiones en el orden de GGUF y el tipo GGML del tensor, como `F16`, `Q4_K` o `Q8_0`. El tipo de archivo indica la combinación de cuantizaciones declarada para el modelo. Cada tensor puede tener un tipo distinto. Si un modelo está dividido en varios archivos, cada uno muestra los tensores y el número de elementos de su fragmento.

## Explorar los metadatos de GGUF

Usa la pestaña **Metadatos** para encontrar claves como `general.architecture`, la longitud de contexto o la configuración del tokenizador. Las listas grandes de metadatos, incluidos los vocabularios, muestran el número de elementos y una breve vista previa. Usa las tablas de tensores y metadatos para comprobar un modelo antes de abrirlo en un entorno de ejecución como llama.cpp u Ollama.

[Especificación del formato GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Guía de GGUF de Hugging Face](https://huggingface.co/docs/hub/gguf)
