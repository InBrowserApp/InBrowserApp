## Como abrir um arquivo GGUF online

Selecione um arquivo local `.gguf`, solte-o no visualizador ou teste o exemplo. O visualizador lê cabeçalhos GGUF v2 e v3 e mostra a arquitetura declarada, o tipo de arquivo e o número de elementos dos tensores. O navegador lê pequenas partes do arquivo, o que permite inspecionar o modelo sem carregar seus pesos na memória.

## Confira a quantização e as dimensões dos tensores

Pesquise pelo nome na aba **Tensores**. Cada linha mostra as dimensões na ordem GGUF e o tipo GGML do tensor, como `F16`, `Q4_K` ou `Q8_0`. O tipo de arquivo indica a combinação de quantizações declarada para o modelo. Cada tensor pode ter um tipo diferente. Se o modelo estiver dividido em vários arquivos, cada um exibe os tensores e a contagem de elementos daquele fragmento.

## Explore os metadados do GGUF

Use a aba **Metadados** para encontrar chaves como `general.architecture`, o comprimento do contexto ou as configurações do tokenizador. Arrays grandes de metadados, incluindo vocabulários, mostram a contagem de elementos e uma prévia breve. Use as tabelas de tensores e metadados para conferir um modelo antes de abri-lo em um ambiente de execução como llama.cpp ou Ollama.

[Especificação do formato GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Guia de GGUF do Hugging Face](https://huggingface.co/docs/hub/gguf)
