## 將 JSON 轉換為 Python dict 或 list

貼上 JSON 物件或陣列，或開啟 UTF-8 編碼的 JSON 檔案。轉換器在瀏覽器本機執行。將運算式複製到 notebook、測試資料或指令碼。下載會建立 `data.py`，並將相同的值指定給變數 `data`。檔案包含原始資料，分享前請檢查內容。

例如，`{"id":"007","active":true,"tags":[null,"false"]}` 會轉換為以下 Python 字典。

```python
{
    "id": "007",
    "active": True,
    "tags": [
        None,
        "false",
    ],
}
```

JSON 物件轉換為字典，陣列轉換為串列。轉換器保留鍵的順序、空物件與空串列。只有字串之外的值才會將 `true`、`false` 和 `null` 轉換為 `True`、`False` 和 `None`。`"12"` 這類鍵仍是字串。

## 何時使用 json.loads

對於執行時會變動的 API 回應，先執行 `import json`，再使用 `json.loads(text)`。對於已開啟的檔案，使用 `json.load(file)`。Python 字面值適合固定範例，可直接編輯而無須每次剖析 JSON。如需型別模型與驗證，請使用 [JSON 轉 Pydantic](../json-to-pydantic/)。

## 大型數字與無效輸入

整數的數字會直接複製。`9007199254740993` 這類 ID 會保留精確值。為符合 Python 預設的十進位轉換限制，轉換器將整數字面值限制為 4,300 位。含小數點或指數的數字會轉換為 Python 浮點數，可能產生捨入。具有前導零的識別碼請加上引號。

轉換器會拒絕重複的物件鍵，避免遺失值。請移除註解和結尾逗號，並以雙引號括住鍵。可使用 [JSON 修復](../json-repair/) 檢查格式錯誤的輸入。轉換器最多接受 256 KiB、32 層巢狀容器，以及合計 20,000 個物件成員和陣列元素。
