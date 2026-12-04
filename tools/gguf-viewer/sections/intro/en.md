## How to open a GGUF file online

Choose or drop a local `.gguf` file, or try the example. The viewer reads GGUF v2 and v3 headers and shows the declared architecture, file type, and tensor elements. It reads small portions of the file in your browser, so a model can be inspected without loading its weights into memory.

## Check quantization and tensor shapes

Search the Tensors tab by name. Each row shows the dimensions in GGUF order and the tensor’s GGML type, such as `F16`, `Q4_K`, or `Q8_0`. The file type describes the model’s declared quantization mix. Individual tensors may use different types. For split models, each file shows the tensors and element count for that shard.

## Browse GGUF metadata

Use the Metadata tab to find keys such as `general.architecture`, context length, or tokenizer settings. Large metadata arrays, including vocabularies, show their element count and a short preview. Use the tensor and metadata tables to check a model before opening it in a runtime such as llama.cpp or Ollama.

[GGUF format specification](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Hugging Face GGUF guide](https://huggingface.co/docs/hub/gguf)
