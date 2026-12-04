## 如何在线打开 GGUF 文件

选择或拖入本地 `.gguf` 文件，也可以试用示例。查看器读取 GGUF v2 和 v3 文件头，显示声明的架构、文件类型和张量元素。它在浏览器中仅读取文件的一小部分，无需将模型权重加载到内存中即可检查模型。

## 检查量化和张量形状

在“张量”标签页按名称搜索。每行按 GGUF 顺序显示维度以及张量的 GGML 类型，例如 `F16`、`Q4_K` 或 `Q8_0`。文件类型描述模型声明的量化组合，各张量可能使用不同类型。对于分片模型，每个文件显示该分片的张量及元素数量。

## 浏览 GGUF 元数据

使用“元数据”标签页查找 `general.architecture`、上下文长度或分词器设置等键。包括词表在内的大型元数据数组会显示元素数量和简短预览。使用张量和元数据表，在通过 llama.cpp 或 Ollama 等运行时打开模型前进行检查。

[GGUF 格式规范](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Hugging Face GGUF 指南](https://huggingface.co/docs/hub/gguf)
