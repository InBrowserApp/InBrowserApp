## Inspecionar um arquivo de modelo Safetensors

Abra ou arraste um arquivo local `.safetensors` para ver quais tensores ele contém. Você pode inspecionar um checkpoint, um adaptador LoRA ou um fragmento de um modelo dividido em vários arquivos. Use o arquivo de exemplo para experimentar o visualizador. O navegador lê o prefixo de comprimento e o cabeçalho JSON, o que permite inspecionar arquivos de vários gigabytes sem colocar os pesos do modelo na memória nem enviá-los.

## Encontrar nomes, dimensões e tipos de dados dos tensores

Busque pelo nome de uma camada ou de um parâmetro, como `encoder` ou `weight`. Cada linha mostra as dimensões declaradas, o tipo de dados e o número de bytes que o tensor ocupa. Por exemplo, `[768, 768]` descreve uma matriz, `F16` indica ponto flutuante de 16 bits e `BF16` indica o formato bfloat16. Use esses dados para comparar camadas ou conferir se um checkpoint contém os nomes e dimensões de tensores que você esperava.

## Ler metadados de checkpoints e adaptadores LoRA

Safetensors pode armazenar campos de texto personalizados no cabeçalho. Dependendo da ferramenta de exportação, esses campos podem registrar as configurações de treinamento, a biblioteca que gravou o arquivo ou o formato dos pesos. Copie os metadados em JSON para salvá-los junto às suas anotações. Abra cada fragmento separadamente para ver os tensores e campos que ele contém.
