## 如何在線上開啟 GGUF 檔案

選擇或拖放本機 `.gguf` 檔案，或試用範例。檢視器讀取 GGUF v2 和 v3 標頭，並顯示宣告的架構、檔案類型和張量元素數。它會在瀏覽器中讀取檔案的一小部分，因此無須將模型權重載入記憶體即可檢查模型。

## 檢查量化和張量形狀

在「張量」分頁依名稱搜尋。每一列會以 GGUF 順序顯示維度及張量的 GGML 類型，例如 `F16`、`Q4_K` 或 `Q8_0`。檔案類型說明模型宣告的量化組合，個別張量可能使用不同類型。對於分片模型，每個檔案顯示該分片的張量和元素數。

## 瀏覽 GGUF 中繼資料

使用「中繼資料」分頁尋找 `general.architecture`、上下文長度或分詞器設定等鍵。大型中繼資料陣列（包括詞彙表）會顯示元素數和簡短預覽。在 llama.cpp 或 Ollama 等執行環境中開啟模型之前，可透過張量和中繼資料表格檢查模型。

[GGUF 格式規格](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Hugging Face GGUF 指南](https://huggingface.co/docs/hub/gguf)
